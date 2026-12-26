"""Une ligne de tableau par seconde de jeu, avec la réponse : y a-t-il un tir dans les 10 secondes ?
Puis un contrôle : ma mesure de la hauteur contre celle publiée par SkillCorner."""
from concurrent.futures import ProcessPoolExecutor

import numpy as np
import pandas as pd

from ligne import DONNEES, HORIZON, charge, evenements, matchs, mesure, sens


def un_match(match):
    m, (ev, phases, infos) = charge(match), evenements(match)
    dom = infos["home_team"]["id"]
    poss = ev[ev.event_type == "player_possession"]
    tirs = poss[poss.end_type == "shot"]
    fin = {e: np.sort(tirs[(tirs.team_id != dom) == bool(e)].frame_end.values) for e in (0, 1)}
    lignes = []
    for i in range(0, len(m["image"]), 10):
        e = int(m["possession"][i])
        if e < 0 or (r := mesure(m, i, e)) is None:
            continue
        r.pop("joueurs")
        im = m["image"][i]
        q = np.searchsorted(fin[e], im)
        r.update(match=match, image=im, equipe=e, tir=int(q < len(fin[e]) and fin[e][q] - im <= HORIZON))
        j = np.searchsorted(phases.frame_start.values, im, side="right") - 1
        r["phase"] = phases.team_in_possession_phase_type.values[max(j, 0)]
        lignes.append(r)
    controle = []
    ou = {im: i for i, im in enumerate(m["image"])}
    for r in poss[["frame_start", "team_id", "last_defensive_line_height_start"]].dropna().itertuples():
        i = ou.get(r.frame_start)
        if i is None:
            continue
        e = int(r.team_id != dom)
        d = ~np.isnan(m["xy"][i, :, 0]) & (m["equipe"] != e) & ~m["gardien"]
        if d.sum() >= 8:
            x = m["xy"][i, d, 0] * sens(m, i, e)
            controle.append((m["longueur"] / 2 - x.max(), r.last_defensive_line_height_start))
    return pd.DataFrame(lignes), pd.DataFrame(controle, columns=["moi", "skillcorner"]), len(m["image"]), len(tirs), infos["home_team_score"] + infos["away_team_score"]


if __name__ == "__main__":
    with ProcessPoolExecutor(4) as ex:
        t, c, n, tirs, buts = zip(*ex.map(un_match, matchs()))
    t, c = pd.concat(t, ignore_index=True), pd.concat(c, ignore_index=True)
    t.to_pickle(DONNEES / "secondes.pkl")
    ecart = (c.moi - c.skillcorner).abs()
    resume = dict(matchs=len(n), images=sum(n), tirs=sum(tirs), buts=sum(buts), secondes=len(t),
                  controle_n=len(c), controle_ecart_median=ecart.median(), controle_sous_50cm=(ecart < .5).mean(),
                  controle_correlation=c.corr().iloc[0, 1])
    pd.Series(resume).to_json(DONNEES / "resume.json")
    print(pd.Series(resume))
