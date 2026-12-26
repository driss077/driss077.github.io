"""Prépare l'application : chaque match entier (2 positions par seconde), ses moments à revoir, les équipes et le modèle.

Fichier d'un match (matchs/<id>.bin, compressé en gzip) : des colonnes l'une après l'autre, chacune en différences
successives sur 16 bits. 46 colonnes de positions en décimètres (11 joueurs à domicile, 11 à l'extérieur, le ballon ; x puis y),
puis image, attaque, vus (2), ligne (4), recul, espace, hauteur, risque, joueurs (22).
Le repère est fixe : l'équipe à domicile attaque toujours vers les x positifs.
"""
import gzip
import importlib
import json
import warnings
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import numpy as np
import pandas as pd

from ligne import DONNEES, MESURES, charge, evenements, matchs, mesure

t3 = importlib.import_module("3_tester")
APP = Path(__file__).parent.parent
PAS = 5             # une image sur cinq
VITE = 2.6          # m/s : seuil du dernier cinquième dans l'étude
RIEN = -1


def moments(tab, tirs):
    """Un moment à revoir : la ligne recule à plus de 2,6 m/s pendant au moins 1,5 seconde, ballon dans la moitié
    adverse et encore devant elle au départ. On note s'il est suivi d'un tir dans les 10 secondes."""
    out, i, n = [], 0, len(tab)
    im, att, rec, ris, av = (tab[c].values for c in ("image", "att", "recul", "risque", "avance"))
    while i < n:
        if not (rec[i] >= VITE and ris[i] >= 0):
            i += 1
            continue
        j = i
        while j + 1 < n and im[j + 1] - im[j] == PAS and att[j + 1] == att[i] and rec[j + 1] >= VITE:
            j += 1
        if j - i >= 3:
            suivant = [k for k, t in enumerate(tirs) if t["e"] == att[i] and im[i] < t["im"] <= im[j] + 100]
            out.append(dict(i=int(i), j=int(j), e=int(att[i]), recul=round(float(rec[i:j + 1].max()), 1),
                            cede=round(float(rec[i:j + 1].sum() * PAS / 10), 1), risque=round(float(ris[i:j + 1].max()), 3),
                            tir=suivant[0] if suivant else None))
        i = j + 1
    return out


def un_match(match):
    warnings.filterwarnings("ignore")
    m, (ev, _, infos) = charge(match), evenements(match)
    t = t3.selection()
    app = t[t.match != match]
    mod = t3.modele().fit(app[t3.BALLON + MESURES], app.tir)
    dom = infos["home_team"]["id"]
    ii = np.flatnonzero(m["image"] % PAS == 0)
    im = m["image"][ii]
    signe = np.array([1 if m["dom_vers_droite"][p - 1] else -1 for p in m["periode"]])
    # positions, une place fixe par joueur tant qu'il est sur le terrain
    place, joueurs, xy, vus = [-1] * 22, [], [], []
    for i in ii:
        la = set(np.flatnonzero(~np.isnan(m["xy"][i, :, 0])).tolist())
        for k in range(22):
            if place[k] not in la:
                place[k] = -1
        for q in sorted(la - set(place)):
            d = 11 * int(m["equipe"][q])
            place[place.index(-1, d, d + 11)] = q
        joueurs.append(list(place))
        xy.append(np.array([m["xy"][i, q] if q >= 0 else (np.nan, np.nan) for q in place]) * signe[i])
        vus.append([bool(q >= 0 and m["vu"][i, q]) for q in place])
    joueurs, xy, vus = np.array(joueurs), np.array(xy), np.array(vus)
    ballon = m["ballon"][ii][:, :2] * signe[ii][:, None]
    # mesures et risque
    r, garde = [], []
    for n, i in enumerate(ii):
        e = int(m["possession"][i])
        a = mesure(m, i, e) if e >= 0 else None
        base = dict(image=im[n], att=e, recul=np.nan, risque=-1.0, avance=np.nan, l=[RIEN] * 4, espace=np.nan, hauteur=np.nan)
        if a:
            j = a.pop("joueurs")
            j = j[np.argsort(m["xy"][i, j, 1])]
            rang = {q: k for k, q in enumerate(joueurs[n].tolist())}
            base.update(recul=a["recul"], avance=a["avance"], espace=a["espace_max"], hauteur=a["hauteur"], l=([rang[int(q)] for q in j] + [RIEN] * 4)[:4])
            if a["avance"] > 0 and a["devant_ballon"] > 0 and a["n"] >= 3 and a["vus"] >= 3:
                garde.append((n, a))
        r.append(base)
    p = mod.predict_proba(pd.DataFrame([a for _, a in garde])[t3.BALLON + MESURES])[:, 1]
    for (n, _), v in zip(garde, p):
        r[n]["risque"] = float(v)
    tab = pd.DataFrame(r)
    # tirs, score et buts
    poss = ev[ev.event_type == "player_possession"].sort_values("frame_start")
    s = poss[poss.end_type == "shot"]
    tirs = [dict(im=int(q.frame_end), e=int(q.team_id != dom), nom=q.player_name, but=False) for q in s.itertuples()]
    score, buts = [0, 0], []
    for q in poss.itertuples():
        e = int(q.team_id != dom)
        nv = [q.team_score, q.opponent_team_score] if e == 0 else [q.opponent_team_score, q.team_score]
        for k in (0, 1):
            while nv[k] > score[k]:
                score[k] += 1
                av = [t_ for t_ in tirs if t_["e"] == k and q.frame_start - 1800 < t_["im"] <= q.frame_start and not t_["but"]]
                if av:
                    av[-1]["but"] = True
                buts.append(dict(im=av[-1]["im"] if av else int(q.frame_start), e=k, nom=av[-1]["nom"] if av else None))
    final = [infos["home_team_score"], infos["away_team_score"]]
    for k in (0, 1):                                       # but marqué sur la dernière action : aucun événement après
        while score[k] < final[k]:
            score[k] += 1
            av = [t_ for t_ in tirs if t_["e"] == k and not t_["but"]]
            av[-1]["but"] = True
            buts.append(dict(im=av[-1]["im"], e=k, nom=av[-1]["nom"]))
    buts.sort(key=lambda b: b["im"])
    # écriture
    e16 = lambda v, f=1, vide=-9999: np.where(np.isnan(np.asarray(v, float)), vide, np.round(np.nan_to_num(np.asarray(v, float)) * f)).astype("<i2")
    bits = lambda v: (v * (1 << np.arange(11))).sum(1).astype("<i2")
    cols = [e16(xy[:, k, c], 10) for k in range(22) for c in (0, 1)] + [e16(ballon[:, c], 10) for c in (0, 1)]
    cols += [(im // PAS).astype("<i2"), tab.att.values.astype("<i2"), bits(vus[:, :11]), bits(vus[:, 11:])]
    cols += [np.array([v[k] for v in tab.l]).astype("<i2") for k in range(4)]
    cols += [e16(tab.recul, 10), e16(tab.espace, 10), e16(tab.hauteur, 10), np.where(tab.risque < 0, -1, np.round(tab.risque * 1000)).astype("<i2")]
    cols += [joueurs[:, k].astype("<i2") for k in range(22)]
    brut = b"".join(np.diff(c, prepend=np.int16(0)).astype("<i2").tobytes() for c in cols)
    (APP / "matchs").mkdir(exist_ok=True)
    (APP / "matchs" / f"{match}.bin").write_bytes(gzip.compress(brut, 9, mtime=0))
    mo = moments(tab, tirs)
    mi = [[int(q["start_frame"]), int(q["end_frame"])] for q in infos["match_periods"]]
    # résumé : risque le plus haut de chaque tranche de 2 minutes, pour la vignette de la liste
    minute = np.where(m["periode"][ii] == 1, (im - mi[0][0]) / 600, 45 + (im - mi[1][0]) / 600)
    tr = np.clip((minute / 2).astype(int), 0, 49)
    vign = [[round(float(max([0.0, *tab.risque.values[(tr == k) & (tab.att.values == e)]])), 2) for k in range(50)] for e in (0, 1)]
    eq = [dict(id=infos[c]["id"], nom=infos[c]["short_name"], code=infos[c]["acronym"]) for c in ("home_team", "away_team")]
    tete = dict(id=match, date=infos["date_time"][:10], ville=infos["stadium"]["city"], equipes=eq, score=final, n=len(ii),
                longueur=float(m["longueur"]), largeur=float(m["largeur_terrain"]), periodes=mi, tirs=[sum(x["e"] == k for x in tirs) for k in (0, 1)],
                moments=[sum(x["e"] == k for x in mo) for k in (0, 1)], vignette=vign)
    detail = dict(joueurs=[[int(a), str(b), int(c), int(g)] for a, b, c, g in zip(m["numero"], m["nom"], m["equipe"], m["gardien"])], tirs=tirs, buts=buts, moments=mo)
    (APP / "matchs" / f"{match}.json").write_text(json.dumps(detail, ensure_ascii=False, separators=(",", ":")))
    assert [sum(b["e"] == k for b in buts) for k in (0, 1)] == final
    return tete, [dict(x, match=match) for x in mo], sum(minute[-1:]).item()


def equipes(tetes, mo):
    """Portrait de chaque défense. Les hauteurs sont comparées ballon à 40-60 m du but, pour ne pas mesurer la domination."""
    s = pd.read_pickle(DONNEES / "secondes.pkl")
    noms = {(h["id"], e): h["equipes"][1 - e] for h in tetes for e in (0, 1)}       # l'équipe qui DÉFEND quand e attaque
    s["def"] = [noms[(str(a), b)]["id"] for a, b in zip(s.match, s.equipe)]
    nom = {q["id"]: q for q in noms.values()}
    out = []
    for i, d in s.groupby("def"):
        jeux = [h for h in tetes if i in [q["id"] for q in h["equipes"]]]
        subis = [h["tirs"][1 - [q["id"] for q in h["equipes"]].index(i)] for h in jeux]
        m_ = [x for x in mo if noms[(x["match"], x["e"])]["id"] == i]
        z = d[(d.distance.between(40, 60)) & (d.vus >= 3) & (d.devant_ballon > 0)]
        out.append(dict(nom[i], matchs=[h["id"] for h in jeux], hauteur=round(float(z.hauteur.median()), 1), espace=round(float(z.espace_max.median()), 1),
                        largeur=round(float(z.largeur.median()), 1), recul=round(float((z.recul > 0).mean()), 3), secondes=len(z),
                        moments=round(len(m_) / len(jeux), 1), moments_tir=round(float(np.mean([x["tir"] is not None for x in m_])), 3), tirs=round(float(np.mean(subis)), 1)))
    return sorted(out, key=lambda q: -q["hauteur"])


def modele_js():
    """Les coefficients du modèle, entraîné sur les 20 matchs, pour le recalculer dans le navigateur."""
    t = t3.selection()
    c = t3.BALLON + MESURES
    mod = t3.modele().fit(t[c], t.tir)
    sp, ec, lr = mod[0], mod[1], mod[2]
    spl = [dict(t=b.t.tolist(), c=np.asarray(b.c).tolist()) for b in sp.bsplines_]
    essais = t[c].sample(40, random_state=1)
    return dict(variables=c, splines=spl, moyenne=ec.mean_.tolist(), echelle=ec.scale_.tolist(), coef=lr.coef_[0].tolist(), constante=float(lr.intercept_[0]),
                bornes=[[float(t[v].quantile(.01)), float(t[v].quantile(.99))] for v in c],
                controle=dict(x=essais.values.tolist(), p=mod.predict_proba(essais)[:, 1].tolist()))


if __name__ == "__main__":
    with ProcessPoolExecutor(4) as ex:
        tetes, mo, _ = zip(*ex.map(un_match, matchs()))
    tetes, mo = sorted(tetes, key=lambda h: h["date"]), [x for l in mo for x in l]
    resume = json.loads((DONNEES / "resume.json").read_text())
    out = dict(matchs=tetes, equipes=equipes(tetes, mo), modele=modele_js(), resume=resume, resultats=json.loads((DONNEES / "resultats.json").read_text()),
               moments=dict(n=len(mo), tir=sum(x["tir"] is not None for x in mo)))
    (APP / "app-donnees.json").write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")))
    print(len(mo), "moments,", out["moments"]["tir"], "suivis d'un tir")
    print(pd.DataFrame(out["equipes"]).drop(columns=["matchs"]).to_string())
    print(sum(f.stat().st_size for f in (APP / "matchs").iterdir()) / 1e6, "Mo")
