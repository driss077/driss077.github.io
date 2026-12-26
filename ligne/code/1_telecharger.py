"""Télécharge les 20 matchs ouverts de SkillCorner (environ 1,9 Go) et les range en tableaux compacts."""
import json
import urllib.request
from concurrent.futures import ProcessPoolExecutor

import numpy as np

from ligne import DONNEES

DEPOT = "SkillCorner/opendata/master/data"
BRUT, LFS = f"https://raw.githubusercontent.com/{DEPOT}", f"https://media.githubusercontent.com/media/{DEPOT}"


def prend(url, fichier):
    if not fichier.exists():
        tmp = fichier.with_suffix(".partiel")
        urllib.request.urlretrieve(url, tmp)
        tmp.rename(fichier)
    return fichier


def range_match(match):
    b = DONNEES / "brut"
    for nom in ("match.json", "dynamic_events.csv", "phases_of_play.csv"):
        prend(f"{BRUT}/matches/{match}/{match}_{nom}", b / f"{match}_{nom}")
    suivi = prend(f"{LFS}/matches/{match}/{match}_tracking_extrapolated.jsonl", b / f"{match}_suivi.jsonl")
    m = json.loads((b / f"{match}_match.json").read_text())
    dom = m["home_team"]["id"]
    joueurs = sorted(m["players"], key=lambda p: (p["team_id"] != dom, p["id"]))
    rang = {p["id"]: i for i, p in enumerate(joueurs)}
    image, periode, ballon, possession, xy, vu = [], [], [], [], [], []
    with open(suivi) as f:
        for texte in f:
            r = json.loads(texte)
            if r["period"] is None or not r["player_data"]:
                continue
            a, d = np.full((len(joueurs), 2), np.nan, "f4"), np.zeros(len(joueurs), bool)
            for q in r["player_data"]:
                if q["player_id"] in rang:
                    a[rang[q["player_id"]]] = q["x"], q["y"]
                    d[rang[q["player_id"]]] = q["is_detected"]
            image.append(r["frame"]); periode.append(r["period"]); xy.append(a); vu.append(d)
            ballon.append([np.nan if r["ball_data"][c] is None else r["ball_data"][c] for c in "xyz"])
            possession.append({"home team": 0, "away team": 1}.get(r["possession"]["group"], -1))
    np.savez_compressed(
        DONNEES / f"{match}.npz", image=np.array(image), periode=np.array(periode), ballon=np.array(ballon, "f4"),
        possession=np.array(possession, "i1"), xy=np.array(xy), vu=np.array(vu),
        equipe=np.array([int(p["team_id"] != dom) for p in joueurs]), numero=np.array([p["number"] for p in joueurs]),
        nom=np.array([p["short_name"] for p in joueurs]),
        gardien=np.array([p["player_role"]["acronym"] == "GK" for p in joueurs]),
        dom_vers_droite=np.array([c == "left_to_right" for c in m["home_team_side"]]),
        longueur=m["pitch_length"], largeur_terrain=m["pitch_width"])
    return match, len(image)


if __name__ == "__main__":
    (DONNEES / "brut").mkdir(parents=True, exist_ok=True)
    liste = json.loads(prend(f"{BRUT}/matches.json", DONNEES / "brut" / "matches.json").read_text())
    with ProcessPoolExecutor(4) as ex:
        for match, n in ex.map(range_match, [x["id"] for x in liste]):
            print(match, n, "images")
