# La ligne

Ce qui annonce un tir au football : l'espace entre les défenseurs, ou la vitesse à laquelle ils reculent ?

Application : https://idrissa-diasse.vercel.app/ligne/

## Relancer l'étude

Python 3.11 ou plus, environ 2 Go d'espace libre.

```bash
pip install -r requirements.txt
python 1_telecharger.py   # 20 matchs, 878 863 images
python 2_mesurer.py       # la ligne, seconde par seconde, et le contrôle contre SkillCorner
python 3_tester.py        # taux à distance égale, modèle avec et sans la ligne (environ 30 s)
python 4_exporter.py      # écrit ../donnees.js, lu par l'aperçu de la page d'accueil
python 5_app.py           # écrit ../matchs/ et ../app-donnees.json, lus par l'application (environ 30 s)
```

`ligne.py` contient la mesure, partagée par tous les scripts.

## L'application

Dans `../` : `index.html`, `app.css` et un module par écran dans `js/`. Aucune étape de construction, aucune dépendance. Pour l'essayer : `python -m http.server` à la racine du dépôt, puis `http://localhost:8000/ligne/`.

Chaque match pèse environ 300 Ko : deux images par seconde, en entiers de 16 bits, par différences, compressés. Le simulateur refait en JavaScript le calcul du modèle Python (écart maximal constaté : 2e-16).

## Résultats

| | |
|---|---|
| Taux de tir quand la ligne recule le moins (1er cinquième) | 8,1 % (6,6 à 9,6) |
| Taux de tir quand elle recule le plus (dernier cinquième) | 18,0 % (16,0 à 20,2) |
| Même sens dans | 20 matchs sur 20 (par tiers) |
| AUC, ballon seul puis ballon + ligne | 0,768 puis 0,784 (gain : 0,010 à 0,022) |
| Écart médian avec la hauteur de ligne de SkillCorner | 8 cm sur 18 655 possessions |

Intervalles à 95 % par tirage de matchs entiers. Taux calculés à distance égale du but. Chaque match est prédit par un modèle entraîné sur les 19 autres.

## Limites

Le recul est un signal, pas une cause. Un seul championnat, 20 matchs. Les joueurs hors caméra sont estimés : je ne garde que les secondes où au moins trois joueurs de la ligne sont vus.

## Sources

Données : [SkillCorner Open Data](https://github.com/SkillCorner/opendata) (avec PySport, licence MIT). Définition de la ligne reprise du [projet football de Dylan Tombs](https://github.com/DylanTombs/data-science-projects/tree/main/football) (licence MIT).
