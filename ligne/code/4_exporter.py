"""Prépare ce que la page affiche : les résultats et quatre séquences rejouées image par image.
Le risque affiché sur une séquence vient d'un modèle entraîné sur les 19 autres matchs."""
import importlib
import json
import warnings
from pathlib import Path

import numpy as np
import pandas as pd

from ligne import DONNEES, MESURES, charge, evenements, mesure, sens

t3 = importlib.import_module("3_tester")
# (match, image de fin, secondes, titre, ce qu'il faut regarder)
SEQUENCES = [
    ("1925299", 33065, 11, "L’alerte", "La ligne se met à reculer alors que le ballon est encore loin. Le risque suit, puis le tir arrive."),
    ("2006363", 24163, 11, "La passe dans le dos", "Le risque reste à 4 % ou moins. Une seule passe franchit la ligne, et c’est but. Ce danger-là, je ne le vois pas venir."),
    ("1927964", 57232, 11, "La ligne tient", "Elle monte même un peu, et le but arrive quand même. Le recul ne disait rien ; seule la position du ballon prévenait."),
    ("FAUSSE", 0, 12, "La fausse alerte", "La ligne recule fort, le risque grimpe, puis la défense se rétablit. La plupart des alertes finissent comme celle-ci."),
]


def cherche_fausse_alerte(t):
    """La séquence sans tir, bien filmée, où la ligne a reculé le plus vite puis s'est rétablie."""
    mieux = None
    for (match, e), d in t.groupby(["match", "equipe"]):
        d = d.sort_values("image")
        im, rec, tir = d.image.values, d.recul.values, d.tir.values
        for a in range(len(d) - 11):
            s = slice(a, a + 12)
            if im[a + 11] - im[a] != 110 or tir[s].any() or (d.vus.values[s] < 4).any():
                continue
            note = rec[s][2:8].max() - rec[s][:2].mean() - 2 * max(rec[s][-2:].mean(), 0)
            if mieux is None or note > mieux[0]:
                mieux = (note, match, int(im[a + 11]) + 10)
    return mieux[1:]


def sequence(match, fin, secondes, titre, texte, t):
    m = charge(match)
    ev, _, infos = evenements(match)
    i1 = int(np.flatnonzero(m["image"] == fin)[0])
    im = range(i1 - secondes * 10, i1 + 1)
    pos = m["possession"][list(im)]
    e = int(np.bincount(pos[pos >= 0]).argmax())
    s = sens(m, i1, e)
    app = t[t.match != match]
    mod = t3.modele().fit(app[t3.BALLON + MESURES], app.tir)
    la = np.flatnonzero(~np.isnan(m["xy"][list(im), :, 0]).all(0))
    rang = {int(q): k for k, q in enumerate(la)}
    images = []
    for i in im:
        r = mesure(m, i, e)
        a = dict(p=[None if np.isnan(v[0]) else [round(float(v[0] * s), 1), round(float(v[1] * s), 1)] for v in m["xy"][i, la]],
                 b=None if np.isnan(m["ballon"][i, 0]) else [round(float(c), 1) for c in m["ballon"][i] * (s, s, 1)],
                 v="".join("1" if q else "0" for q in m["vu"][i, la]))
        if r:
            j = r["joueurs"]
            a["l"] = [rang[int(q)] for q in j[np.argsort(m["xy"][i, j, 1] * s)]]
            a["m"] = [round(float(r[c]), 1) for c in MESURES]
            if r["avance"] > 0 and r["devant_ballon"] > 0:
                a["r"] = round(float(mod.predict_proba(pd.DataFrame([r])[t3.BALLON + MESURES])[0, 1]), 3)
        images.append(a)
    tir = ev[(ev.event_type == "player_possession") & (ev.end_type == "shot") & (ev.frame_end == fin)]
    noms = [infos["home_team"]["short_name"], infos["away_team"]["short_name"]]
    minute = int(ev[ev.frame_start <= fin].iloc[-1].time_start.split(":")[0]) + 1
    return dict(titre=titre, texte=texte, attaque=noms[e], defense=noms[1 - e], date=infos["date_time"][:10], minute=minute,
                tireur=tir.player_name.iloc[0] if len(tir) else None, but=bool(len(tir) and tir.lead_to_goal.iloc[0]),
                longueur=float(m["longueur"]), largeur=float(m["largeur_terrain"]), attaquant=[int(m["equipe"][q] == e) for q in la],
                gardien=[int(m["gardien"][q]) for q in la], numero=[int(m["numero"][q]) for q in la], images=images)


if __name__ == "__main__":
    warnings.filterwarnings("ignore")
    t = t3.selection()
    fausse = cherche_fausse_alerte(t)
    seq = [sequence(*(fausse if s[0] == "FAUSSE" else s[:2]), *s[2:], t) for s in SEQUENCES]
    out = dict(resume=json.loads((DONNEES / "resume.json").read_text()), resultats=json.loads((DONNEES / "resultats.json").read_text()), sequences=seq)
    f = Path(__file__).parent.parent / "donnees.js"
    f.write_text("window.LIGNE=" + json.dumps(out, ensure_ascii=False, separators=(",", ":")) + ";\n")
    print(f.stat().st_size // 1024, "Ko")
    for q in seq:
        print(q["titre"], q["attaque"], "contre", q["defense"], q["date"], q["minute"], q["tireur"], q["but"], [(a.get("m", [None])[0], a.get("r")) for a in q["images"]][::10])
