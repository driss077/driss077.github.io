"""La mesure : où est la ligne défensive, et comment bouge-t-elle ?

Repère : l'équipe qui attaque va toujours vers les x positifs. Le but défendu est donc en x = longueur / 2.
"""
import json
from pathlib import Path

import numpy as np
import pandas as pd

DONNEES = Path(__file__).parent / "donnees"
HORIZON = 100          # 10 secondes, à 10 images par seconde
MESURES = ["recul", "espace_max", "largeur", "hauteur", "alignement"]


def ligne(x):
    """Indices des défenseurs de la ligne : les 4 joueurs de champ les plus proches de leur but,
    à condition d'être à moins de 14 m du dernier (sinon un milieu qui traîne fausserait tout)."""
    ordre = np.argsort(-x)[:4]
    return ordre[x[ordre] >= x[ordre[0]] - 14]


def angle_but(dx, y):
    """Angle sous lequel le ballon voit le but (7,32 m)."""
    return abs(np.arctan2(7.32 * dx, dx**2 + y**2 - 3.66**2))


def sens(m, i, attaque):
    """+1 si l'équipe qui attaque va déjà vers les x positifs à l'image i, sinon -1."""
    return 1 if m["dom_vers_droite"][m["periode"][i] - 1] == (attaque == 0) else -1


def mesure(m, i, attaque):
    """Toutes les mesures à l'image i, ou None si l'image n'est pas exploitable."""
    if np.isnan(m["ballon"][i, 0]) or i < 10 or m["image"][i] - m["image"][i - 10] != 10:
        return None
    but, s = float(m["longueur"]) / 2, sens(m, i, attaque)
    present = ~np.isnan(m["xy"][i, :, 0]) & ~m["gardien"]
    qui = np.flatnonzero(present & (m["equipe"] != attaque))
    if len(qui) < 8:
        return None
    x, y = m["xy"][i, qui, 0] * s, m["xy"][i, qui, 1] * s
    k = ligne(x)
    avant = m["xy"][i - 10, qui, 0] * s
    bx, by, bz = m["ballon"][i] * (s, s, 1)
    bx0 = m["ballon"][i - 10, 0] * s
    if np.isnan(bx0) or np.isnan(avant[k]).all():
        return None
    ecarts = np.diff(np.sort(y[k])) if len(k) > 1 else np.array([0.0])
    return dict(
        # le ballon
        distance=np.hypot(but - bx, by), cote=abs(by), avance=bx, angle=angle_but(but - bx, by),
        vitesse_ballon=bx - bx0, z_ballon=bz,
        # la ligne
        recul=np.nanmean(x[k] - avant[k]),              # m/s, positif = elle court vers son but
        espace_max=ecarts.max(), largeur=np.ptp(y[k]),
        hauteur=but - x.max(), alignement=np.ptp(x[k]),
        # pour trier les images
        n=len(k), vus=int(m["vu"][i, qui[k]].sum()), devant_ballon=x[k].mean() - bx,
        joueurs=qui[k],
    )


def charge(match):
    return dict(np.load(DONNEES / f"{match}.npz"))


def evenements(match):
    d = DONNEES / "brut" / f"{match}"
    return (pd.read_csv(f"{d}_dynamic_events.csv", low_memory=False),
            pd.read_csv(f"{d}_phases_of_play.csv"),
            json.loads(Path(f"{d}_match.json").read_text()))


def matchs():
    return sorted(p.stem for p in DONNEES.glob("*.npz"))
