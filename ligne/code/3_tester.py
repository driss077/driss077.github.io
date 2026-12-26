"""Qu'est-ce qui annonce un tir ? Deux réponses : les taux à distance égale, puis un modèle avec et sans la ligne."""
import json
import warnings

import numpy as np
import pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import average_precision_score, roc_auc_score
from sklearn.model_selection import GroupKFold, cross_val_predict
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import SplineTransformer, StandardScaler

from ligne import DONNEES, MESURES

BALLON = ["distance", "cote", "avance", "angle", "vitesse_ballon", "z_ballon"]
ZONES = [0, 20, 30, 40, 70]
rng = np.random.default_rng(7)


def selection():
    """Moitié de terrain adverse, ligne encore entre le ballon et le but, au moins 3 de ses joueurs vus par la caméra."""
    t = pd.read_pickle(DONNEES / "secondes.pkl")
    t = t[(t.avance > 0) & (t.devant_ballon > 0) & (t.n >= 3) & (t.vus >= 3)].dropna().reset_index(drop=True)
    t["zone"] = pd.cut(t.distance, ZONES, labels=False)
    return t


def modele():
    return make_pipeline(SplineTransformer(n_knots=4, degree=2), StandardScaler(), LogisticRegression(C=.1, max_iter=1000))


def hors_match(t, colonnes):
    """Chaque match est prédit par un modèle qui ne l'a jamais vu."""
    return cross_val_predict(modele(), t[colonnes], t.tir, groups=t.match, cv=GroupKFold(20), method="predict_proba", n_jobs=4)[:, 1]


def tirages(t, n=1000):
    """On retire au sort des matchs entiers : les secondes d'un même match se ressemblent trop."""
    par_match = [np.flatnonzero(t.match.values == m) for m in t.match.unique()]
    for _ in range(n):
        yield np.concatenate([par_match[k] for k in rng.integers(0, len(par_match), len(par_match))])


def ic(v):
    return [round(float(x), 4) for x in np.percentile(v, [2.5, 97.5])]


def taux(tir, zone, groupe, poids, k):
    """Taux de tir de chaque groupe si tous avaient la même répartition de distances. Tableau (k,)."""
    c = zone * k + groupe
    nb = np.bincount(c, minlength=len(poids) * k).reshape(-1, k)
    ti = np.bincount(c, weights=tir, minlength=len(poids) * k).reshape(-1, k)
    with np.errstate(invalid="ignore", divide="ignore"):
        r = ti / nb
    return np.nansum(r * poids[:, None], 0) / np.nansum(~np.isnan(r) * poids[:, None], 0)


if __name__ == "__main__":
    warnings.filterwarnings("ignore")
    t = selection()
    y, z = t.tir.values, t.zone.values
    poids = np.bincount(z) / len(z)
    tir = list(tirages(t))
    R = dict(n=len(t), taux=float(y.mean()), zones=ZONES, mesures={})
    for c in MESURES:
        out = {}
        for nom, k in (("cinq", 5), ("trois", 3)):
            g, bornes = pd.qcut(t[c].rank(method="first"), k, labels=False).values, np.quantile(t[c], np.linspace(0, 1, k + 1))
            r = taux(y, z, g, poids, k)
            b = np.array([taux(y[i], z[i], g[i], poids, k) for i in tir])
            out[nom] = dict(bornes=bornes.round(2).tolist(), taux=r.round(4).tolist(), ic=[ic(b[:, j]) for j in range(k)],
                            rapport=round(r[-1] / r[0], 3), rapport_ic=ic(b[:, -1] / b[:, 0]))
            if k == 3:
                par = {m: taux(y[s], z[s], g[s], poids, 3) for m in t.match.unique() if (s := (t.match == m).values).any()}
                out["par_match"] = [[round(float(v[0]), 4), round(float(v[2]), 4)] for v in par.values()]
                pl = t.phase.isin(["build_up", "create", "finish"]).values
                w = taux(y[pl], z[pl], g[pl], poids, 3)
                bb = [taux(y[i][pl[i]], z[i][pl[i]], g[i][pl[i]], poids, 3) for i in tir]
                out["attaque_placee"] = dict(n=int(pl.sum()), taux=w.round(4).tolist(), rapport=round(w[2] / w[0], 3), rapport_ic=ic([u[2] / u[0] for u in bb]))
        R["mesures"][c] = out
    p0, p1 = hors_match(t, BALLON), hors_match(t, BALLON + MESURES)
    auc = lambda p, i=slice(None): roc_auc_score(y[i], p[i])
    R["modele"] = dict(ballon=auc(p0), complet=auc(p1), gain_ic=ic([auc(p1, i) - auc(p0, i) for i in tir[:400]]),
                       precision_ballon=average_precision_score(y, p0), precision_complet=average_precision_score(y, p1), ajout={})
    for c in MESURES:
        q = hors_match(t, BALLON + [c])
        R["modele"]["ajout"][c] = dict(gain=auc(q) - auc(p0), ic=ic([auc(q, i) - auc(p0, i) for i in tir[:400]]))
    d = pd.qcut(p1, 10, labels=False)
    R["calibration"] = [[float(p1[d == k].mean()), float(y[d == k].mean())] for k in range(10)]
    (DONNEES / "resultats.json").write_text(json.dumps(R, indent=1))
    print(json.dumps(R, indent=1))
