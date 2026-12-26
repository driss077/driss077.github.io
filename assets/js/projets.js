/* Vitrine des projets et page de chaque projet (#projet-…). Les interfaces viennent de produits.js, les couleurs de projets.css. */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lignes = (t, l) => `<table class="e-t"><thead><tr>${t.map((x) => `<th>${x}</th>`).join('')}</tr></thead><tbody>${l.map((r) => `<tr>${r.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const barres = (l) => `<div class="e-b">${l.map(([n, v, t]) => `<div><span>${n}</span><i><b style="width:${v}%"></b></i><em>${t}</em></div>`).join('')}</div>`;

  // espaces insécables : guillemets, ponctuation double, milliers et unités
  const typo = (t) => t.replace(/« /g, '«\u00a0').replace(/ (?=[»?!:;%])/g, '\u00a0').replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0').replace(/(\d) (?=FCFA|jours|h\b)/g, '$1\u00a0');

  const PROJETS = [
    { id: 'sandaga', nom: 'Sandaga', type: 'Plateforme de données', pitch: 'Les ventes de 14 régions, réunies sur un seul écran.', cadre: 'Pilotage des ventes',
      faits: [['Domaine', 'Commerce, décisionnel'], ['Mon rôle', 'Modélisation, chargement, interface'], ['Pile visée', 'SQL Server, SSIS, Python, SSRS']],
      titre: 'Un seul total, partagé par tout le monde',
      pb: 'Chaque région tient ses ventes à sa façon : un export de caisse ici, un tableur là, une API pour la boutique en ligne. Pour connaître le chiffre du mois, quelqu’un recopie tout à la main. Deux personnes obtiennent deux totaux, et la réunion sert à comprendre lequel est bon.',
      rep: 'Sandaga rassemble ces sources chaque nuit dans un entrepôt unique. Le chargement contrôle chaque ligne, le modèle en étoile les range, et le tableau de bord répond aux trois questions d’une direction commerciale : où, quand et quoi.',
      essai: 'Touchez une région, changez de catégorie, puis ouvrez « Chargement » et « Modèle » pour voir ce qui se passe derrière.',
      ecrans: [
        ['Une ligne écartée est toujours expliquée', 'Le contrôle ne supprime rien. Il met de côté et dit pourquoi, pour que la région corrige à la source.', `<strong>214 lignes mises de côté</strong>${lignes(['Source', 'Montant', 'Motif'], [['Thiès, ligne 1 204', '-12 500', 'Montant négatif'], ['Dakar, ligne 40 118', '8 200', 'Déjà chargée'], ['Kaolack, ligne 877', '3 900', 'Date 31/02/2026'], ['Boutique, n° 5521', '0', 'Montant nul']])}`],
        ['La fiche d’une région', 'Un responsable régional voit sa région face à la moyenne nationale, sans chercher ses chiffres dans un tableau.', `<strong>Thiès face à la moyenne</strong>${barres([['Alimentation', 88, '+24 %'], ['Téléphonie', 71, '+9 %'], ['Textile', 52, '-3 %'], ['Hygiène', 40, '-11 %']])}<p>À regarder : l’hygiène recule depuis trois mois.</p>`],
        ['Le résumé du lundi', 'Trois phrases envoyées avant la réunion. Le tableau de bord reste là pour creuser.', `<div class="e-mail"><small>Lundi, 7 h 30</small><strong>Vos ventes de la semaine</strong><p>Les ventes montent de <b>6 %</b>, portées par Dakar et Thiès.</p><p>Kolda n’a rien envoyé depuis jeudi.</p><p>Le stock de riz couvre <b>9 jours</b>.</p></div>`]],
      flux: [['Collecte', 'Fichiers de caisse, tableurs, API', 'Python'], ['Contrôle', 'Doublons, dates, montants', 'pandas'], ['Zone tampon', 'Copie exacte de la nuit', 'SQL Server'], ['Entrepôt', 'Un fait, quatre dimensions', 'Schéma en étoile'], ['Lecture', 'Tableau de bord et rapport', 'SSRS']],
      code: ['Charger sans jamais compter deux fois', 'SQL', `MERGE fait_ventes AS cible
USING stg_ventes  AS source
   ON cible.no_ticket = source.no_ticket
  AND cible.id_produit = source.id_produit
WHEN MATCHED AND cible.montant <> source.montant
  THEN UPDATE SET montant = source.montant
WHEN NOT MATCHED
  THEN INSERT (no_ticket, id_temps, id_region, id_produit, montant)
       VALUES (source.no_ticket, source.id_temps,
               source.id_region, source.id_produit, source.montant);`],
      choix: [['Une ligne par article vendu', 'Stocker un total par jour prendrait moins de place, mais interdirait de demander quel produit porte la hausse. Le détail reste disponible, les totaux se calculent.'], ['Une carte en cases', 'Sur une vraie carte, Dakar est un point et Tambacounda occupe un quart du pays. Des cases égales rendent les régions comparables.'], ['Relancer sans risque', 'Si la nuit échoue, on relance. Le même fichier chargé deux fois donne le même résultat.']],
      suite: ['Brancher un vrai jeu de caisse et mesurer le temps de chargement.', 'Ajouter des droits par région.', 'Alerter quand une source n’a rien envoyé.'],
      coul: [['Mangue', '#FFB21A'], ['Feuille', '#08403E'], ['Grenade', '#D6243F'], ['Papier', '#FFFFFF']], police: 'Dela Gothic One', marque: 'Le nom vient du marché Sandaga, à Dakar. Le motif reprend les cercles et les pointes du tissu wax.' },

    { id: 'vigie', nom: 'Vigie', type: 'Détection de fraude', pitch: 'Repérer le transfert anormal, et pouvoir dire pourquoi.', cadre: 'Console de surveillance',
      faits: [['Domaine', 'Paiement mobile, risque'], ['Mon rôle', 'Modèle, interface, scénarios'], ['Pile visée', 'Python, pandas, scikit-learn, FastAPI']],
      titre: 'Une alerte sans raison ne sert à personne',
      pb: 'Un service de paiement mobile voit passer des milliers de transferts. Les règles simples, du type « bloquer au-dessus d’un montant », gênent les bons clients et laissent passer les petits envois répétés la nuit. Et quand un modèle signale un transfert, l’analyste doit pouvoir l’expliquer au client.',
      rep: 'Vigie donne à chaque transfert une note tirée de trois signaux : le montant, l’heure et la fréquence. L’écran place la journée sur un cadran. Les envois ordinaires forment un nuage au centre, les anomalies s’en détachent.',
      essai: 'Réglez la sensibilité, touchez un point rose et lisez les trois raisons. Bloquez ou validez, la décision est notée.',
      ecrans: [
        ['Le cas complet, sur une page', 'L’historique du compte tient à côté de l’alerte. L’analyste décide sans ouvrir cinq écrans.', `<strong>Compte ouvert il y a 9 jours</strong>${lignes(['Heure', 'Montant', 'Vers'], [['2 h 14', '180 000', 'Nouveau numéro'], ['2 h 19', '195 000', 'Même numéro'], ['2 h 26', '210 000', 'Même numéro']])}<p>Trois envois en 12 minutes, montants croissants.</p>`],
        ['Régler, c’est arbitrer', 'Plus sensible, le système attrape davantage et dérange davantage. L’écran montre le prix de chaque réglage.', `<strong>Charge de travail selon le réglage</strong>${barres([['Sensible', 92, '37 alertes'], ['Équilibré', 45, '18 alertes'], ['Discret', 40, '16 alertes']])}<p>Hypothèse : une personne traite 20 alertes par jour.</p>`],
        ['Le message au client', 'Un blocage est une mauvaise nouvelle. Le texte dit ce qui se passe et quoi faire.', `<div class="e-sms"><p>Votre envoi de 180 000 FCFA est en attente. Il a été demandé à 2 h 14 depuis un nouvel appareil.</p><p>C’est bien vous ? Répondez OUI.<br>Sinon, répondez NON : rien ne sera débité.</p></div>`]],
      flux: [['Transfert', 'Montant, heure, numéro', 'API'], ['Signaux', 'Écart aux habitudes', 'pandas'], ['Note', 'Trois écarts combinés', 'Modèle statistique'], ['Alerte', 'Au-dessus du seuil choisi', 'FastAPI'], ['Décision', 'Bloquer ou valider', 'Analyste']],
      code: ['Une note que l’on peut lire à voix haute', 'Python', `def noter(t, profil):
    montant   = max(0, (log(t.montant) - profil.moyenne) / profil.ecart)
    nuit      = 2.2 if t.heure < 6 else 0
    frequence = max(0, (t.envois_jour - profil.envois) / profil.ecart_envois)

    note = sqrt(montant**2 + nuit**2 + frequence**2)
    raisons = {"montant": montant, "heure": nuit, "fréquence": frequence}
    return note, sorted(raisons, key=raisons.get, reverse=True)`],
      choix: [['Une note simple avant un modèle complexe', 'Trois signaux que tout le monde comprend. Un modèle plus fin devra faire mieux que cette base pour mériter sa place.'], ['Un cadran plutôt qu’un tableau', 'La fraude a des heures. En rond, minuit touche une heure du matin et le secteur de nuit saute aux yeux.'], ['La décision reste humaine', 'Vigie propose, l’analyste tranche. Chaque décision enregistrée servira à corriger les prochaines alertes.']],
      suite: ['Comparer la note à un Isolation Forest sur les mêmes données.', 'Apprendre les habitudes de chaque client.', 'Mesurer les fausses alertes sur des décisions réelles.'],
      coul: [['Prune', '#2B0B3F'], ['Signal', '#FF5C9E'], ['Brume', '#F1E4FF'], ['Violet', '#7A3FB0']], police: 'Chakra Petch', marque: 'Une vigie observe et prévient. Le cadran de 24 heures est à la fois le logo, le graphique et l’outil de travail.' },

    { id: 'xaalis', nom: 'Xaalis', type: 'Application mobile', pitch: 'Savoir chaque matin ce qu’il reste jusqu’à la fin du mois.', cadre: 'Budget étudiant',
      faits: [['Domaine', 'Budget personnel'], ['Mon rôle', 'Parcours, interface, logique'], ['Pile visée', 'Flutter, Dart, SQLite, Firebase']],
      titre: 'La bourse arrive le 5, les questions le 20',
      pb: 'Un budget étudiant se joue sur de petites sommes : un trajet, un repas, un forfait. Les applications de banque montrent le passé, avec des catégories pensées pour un salaire. Elles ne répondent pas à la seule question utile : combien puis-je dépenser aujourd’hui ?',
      rep: 'Xaalis, « argent » en wolof, affiche d’abord ce qu’il reste, puis le divise par le nombre de jours. Ajouter une dépense prend deux gestes : la catégorie, le montant.',
      essai: 'Choisissez une catégorie, puis touchez un montant. Le reste par jour se recalcule aussitôt.',
      ecrans: [
        ['Première ouverture : trois réponses', 'Pas de compte à créer. L’application est utile dès la troisième réponse.', `<strong>On commence ?</strong><div class="e-q"><span>Combien as-tu ce mois-ci ?</span><b>60 000 FCFA</b></div><div class="e-q"><span>Quand arrive la prochaine rentrée ?</span><b>Le 5 du mois</b></div><div class="e-q"><span>Tu mets de côté ?</span><b>5 000 FCFA</b></div>`],
        ['L’alerte arrive avant le problème', 'Le message part quand le rythme dépasse le budget, tant qu’il est encore temps d’agir.', `<div class="e-notif"><b>Xaalis</b><p>À ce rythme, ton budget s’arrête le 24. Avec 1 200 FCFA par jour, tu tiens jusqu’au 31.</p></div><div class="e-notif"><b>Xaalis</b><p>Ton forfait se renouvelle demain : 5 000 FCFA sont déjà comptés.</p></div>`],
        ['Sans réseau, rien ne s’arrête', 'Tout s’écrit d’abord sur le téléphone. La sauvegarde attend une connexion.', `<strong>Hors connexion</strong>${lignes(['Dépense', 'Montant', 'État'], [['Repas', '1 500', 'Sur le téléphone'], ['Transport', '500', 'Sur le téléphone'], ['Internet', '5 000', 'Sauvegardé']])}<p>2 dépenses partiront à la prochaine connexion.</p>`]],
      flux: [['Saisie', 'Catégorie puis montant', 'Flutter'], ['Téléphone', 'Enregistré tout de suite', 'SQLite'], ['Calcul', 'Reste, rythme, alerte', 'Dart'], ['Sauvegarde', 'Quand le réseau revient', 'Firebase'], ['Conseil', 'Une phrase par semaine', 'Règles simples']],
      code: ['Le calcul au cœur de l’application', 'Dart', `class Mois {
  final int budget, depense, joursRestants;
  const Mois(this.budget, this.depense, this.joursRestants);

  int get reste => budget - depense;
  int get parJour => reste <= 0 ? 0 : reste ~/ joursRestants;

  /// Jour où le budget sera vide si le rythme actuel continue.
  int? jourDeRupture(int aujourdhui) {
    final rythme = depense / aujourdhui;
    final jour = (budget / rythme).floor();
    return jour < aujourdhui + joursRestants ? jour : null;
  }
}`],
      choix: [['Le reste avant les dépenses', 'Un camembert explique le mois passé. Le reste par jour aide à décider ce midi.'], ['Quatre catégories, pas vingt', 'Hésiter entre « courses » et « alimentation » fait abandonner la saisie au bout d’une semaine.'], ['Tutoyer, sans gronder', 'Le ton est celui de quelqu’un qui aide. Une dépense n’est jamais appelée une erreur.']],
      suite: ['Faire tester l’application à une dizaine d’étudiants pendant un mois.', 'Lire les confirmations de paiement mobile, avec accord.', 'Partager une cagnotte entre colocataires.'],
      coul: [['Citron vert', '#C8F169'], ['Sapin', '#12240F'], ['Violet', '#6B3DF5'], ['Orange', '#FF7A3D']], police: 'Unbounded', marque: 'Des couleurs de tableau d’école et des chiffres très gros. L’argent est un sujet lourd, l’application reste légère.' },

    { id: 'marche', nom: 'Marché+', type: 'Caisse mobile et API', pitch: 'La caisse d’une boutique de quartier, dans un téléphone.', cadre: 'Point de vente',
      faits: [['Domaine', 'Commerce de proximité'], ['Mon rôle', 'Application, API, base de données'], ['Pile visée', 'Flutter, Laravel, MySQL, API REST']],
      titre: 'Le cahier de crédit ne sait pas compter le stock',
      pb: 'Dans une boutique de quartier, les ventes se notent dans un cahier, quand il y a le temps. Le soir, on sait ce qu’il y a en caisse, pas ce qui s’est vendu. On découvre qu’il manque du riz quand un client en demande.',
      rep: 'Marché+ remplace le cahier sans changer les gestes. On touche les articles, on encaisse, le ticket s’affiche. Le stock descend tout seul et chaque vente devient une donnée propre, prête pour l’analyse.',
      essai: 'Touchez des articles, choisissez un paiement, encaissez. Vous voyez alors la vente partir vers l’entrepôt.',
      ecrans: [
        ['Le stock parle en jours', '« 14 sacs » ne dit rien. « 3 jours » dit qu’il faut commander.', `<strong>À commander</strong>${barres([['Riz 5 kg', 18, '3 jours'], ['Lait', 34, '5 jours'], ['Huile 1 L', 58, '9 jours'], ['Savon', 90, '16 jours']])}`],
        ['Le crédit, noté et daté', 'Beaucoup de clients paient plus tard. L’application le prévoit au lieu de faire comme si cela n’existait pas.', `<strong>Ardoise</strong>${lignes(['Client', 'Doit', 'Depuis'], [['Awa, immeuble 12', '4 500', '3 jours'], ['Moussa, atelier', '12 000', '11 jours'], ['Fatou, école', '1 750', 'Hier']])}<p>Total à recevoir : <b>18 250 FCFA</b></p>`],
        ['La journée en une minute', 'Le soir, trois chiffres et une idée pour le lendemain.', `<strong>Fermeture, 21 h 40</strong><div class="e-g"><div><b>86 400</b><span>FCFA vendus</span></div><div><b>47</b><span>tickets</span></div><div><b>18 h</b><span>heure la plus forte</span></div></div><p>Le thé s’est arrêté à 19 h, faute de stock.</p>`]],
      flux: [['Vente', 'Articles et paiement', 'Flutter'], ['Contrôle', 'Prix et stock vérifiés', 'Laravel'], ['Base', 'Ticket et lignes', 'MySQL'], ['Tampon', 'Copie pour l’analyse', 'stg_ventes'], ['Entrepôt', 'Rejoint Sandaga', 'SQL Server']],
      code: ['Une vente est enregistrée en entier, ou pas du tout', 'PHP', `public function store(VenteRequest $request)
{
    $vente = DB::transaction(function () use ($request) {
        $vente = Vente::create($request->only('ticket', 'paiement'));

        foreach ($request->lignes as $ligne) {
            $produit = Produit::lockForUpdate()->findOrFail($ligne['produit_id']);
            abort_if($produit->stock < $ligne['quantite'], 422, 'Stock insuffisant');

            $produit->decrement('stock', $ligne['quantite']);
            $vente->lignes()->create($ligne + ['prix' => $produit->prix]);
        }
        return $vente;
    });
    return new VenteResource($vente->load('lignes'));
}`],
      choix: [['Des dessins avant les mots', 'On reconnaît un sac de riz plus vite qu’on ne lit une ligne, surtout avec la file qui attend.'], ['Le prix est figé dans le ticket', 'Si le prix change demain, le ticket d’hier garde le sien. Les totaux restent justes.'], ['La donnée est propre dès la saisie', 'Pas de texte libre pour un produit ou un paiement. C’est autant de nettoyage évité ensuite.']],
      suite: ['Passer une journée derrière un comptoir pour vérifier les gestes.', 'Imprimer le ticket en Bluetooth.', 'Gérer deux vendeurs sur la même boutique.'],
      coul: [['Ciel', '#A9DBF7'], ['Nuit', '#0E2C4A'], ['Tomate', '#F2542D'], ['Blanc', '#FFFFFF']], police: 'Baloo 2', marque: 'Le store rayé de la boutique du coin, repris en tête de l’application et sur chaque ticket.' },

    { id: 'guichet', nom: 'Guichet', type: 'IA, langage naturel', pitch: 'Chaque message client, dirigé vers la bonne personne.', cadre: 'Tri des messages',
      faits: [['Domaine', 'Relation client'], ['Mon rôle', 'Données, modèle, interface'], ['Pile visée', 'Python, scikit-learn, FastAPI']],
      titre: 'Une boîte de réception n’est pas une file d’attente',
      pb: 'Une boutique en ligne reçoit tout au même endroit : un colis en retard, un double débit, une question d’horaire. Quelqu’un lit chaque message pour le transférer. Le plus urgent attend derrière le plus récent.',
      rep: 'Guichet lit le message, reconnaît le sujet et imprime un ticket pour la bonne équipe. Les mots qui ont compté sont surlignés. Si le modèle ne reconnaît rien, il le dit et passe la main à une personne.',
      essai: 'Écrivez votre propre message, ou prenez un exemple. Le modèle est entraîné dans votre navigateur, rien n’est envoyé.',
      ecrans: [
        ['Le doute a sa propre file', 'En dessous de 60 %, le message n’est pas classé d’office. Mieux vaut une question qu’un mauvais guichet.', `<strong>À lire par une personne</strong>${lignes(['Message', 'Hésite entre'], [['« Payé mais rien reçu »', 'Paiement, livraison'], ['« C’est quoi ce travail »', 'Réclamation, rien d’autre'], ['« Bonsoir »', 'Aucun mot connu']])}`],
        ['La réponse est préparée', 'L’équipe part d’un brouillon qui reprend la demande. Elle relit, ajuste et envoie.', `<div class="e-mail"><small>Paiement, brouillon</small><p>Bonjour, vous indiquez avoir été débité deux fois. Pouvez-vous nous envoyer le numéro de la transaction ?</p><p>Nous vérifions et revenons vers vous dans la journée.</p></div>`],
        ['Ce que le modèle confond', 'Le tableau montre où il se trompe, pas seulement son score global. C’est là qu’il faut ajouter des exemples.', `<strong>Où vont les messages de paiement</strong>${barres([['Paiement', 86, '86 %'], ['Livraison', 9, '9 %'], ['Réclamation', 4, '4 %'], ['Information', 1, '1 %']])}<p>Exemple de lecture, valeurs fictives.</p>`]],
      flux: [['Message', 'Texte libre en français', 'Formulaire, courriel'], ['Nettoyage', 'Accents, mots vides', 'Python'], ['Comptage', 'Chaque mot a un poids', 'Sac de mots'], ['Classement', 'Quatre probabilités', 'Bayes naïf'], ['Guichet', 'Équipe ou personne', 'FastAPI']],
      code: ['Le modèle complet, en quelques lignes', 'Python', `modele = make_pipeline(
    CountVectorizer(strip_accents="unicode", stop_words=MOTS_VIDES),
    MultinomialNB(alpha=1.0),
)
modele.fit(messages, guichets)

def orienter(texte, seuil=0.60):
    probas = modele.predict_proba([texte])[0]
    if probas.max() < seuil:
        return "à lire par une personne"
    return modele.classes_[probas.argmax()]`],
      choix: [['Un petit modèle qui s’explique', 'Avec une cinquantaine d’exemples, un grand modèle apprendrait par cœur. Celui-ci montre quels mots ont pesé.'], ['Dire « je ne sais pas »', 'Un message inconnu part vers une personne. Le modèle n’invente pas de catégorie.'], ['Des tickets numérotés', 'Tout le monde connaît le guichet et son numéro. L’équipe comprend l’outil sans formation.']],
      suite: ['Entraîner sur de vrais messages, rendus anonymes.', 'Reconnaître le wolof écrit et le français mélangés.', 'Classer aussi par urgence.'],
      coul: [['Pervenche', '#4B4DED'], ['Lilas', '#DADAFF'], ['Corail', '#FF6A4D'], ['Encre', '#15153F']], police: 'Barlow Condensed', marque: 'Un ticket de file d’attente, avec son bord perforé et son grand numéro.' },

    { id: 'hivernage', nom: 'Hivernage', type: 'Prévision des ventes', pitch: 'Commander le bon stock avant la saison, pas pendant.', cadre: 'Outil de prévision',
      faits: [['Domaine', 'Stock, séries temporelles'], ['Mon rôle', 'Analyse, modèle, visualisation'], ['Pile visée', 'Python, statsmodels, SQL, Power BI']],
      titre: 'Prévoir, c’est aussi dire à quel point on peut se tromper',
      pb: 'Une boutique commande un mois à l’avance. Trop, et l’argent dort sur l’étagère. Pas assez, et le client va ailleurs au moment de la Tabaski ou des fêtes. L’habitude suffit souvent, sauf les mois qui comptent.',
      rep: 'Hivernage sépare deux choses dans les ventes passées : la pente de fond et les saisons qui reviennent. Il prolonge les deux et affiche une fourchette, jamais un chiffre seul. Un bouton montre ses erreurs passées.',
      essai: 'Allongez la prévision et regardez la fourchette s’ouvrir. Puis appuyez sur « Vérifier le modèle ».',
      ecrans: [
        ['La prévision devient une commande', 'Le résultat s’exprime en sacs et en cartons. C’est ce que le fournisseur attend.', `<strong>À commander avant le 12</strong>${lignes(['Produit', 'Prévu', 'Commande'], [['Riz 5 kg', '140 à 168', '160 sacs'], ['Huile 1 L', '88 à 104', '96 bouteilles'], ['Sucre 1 kg', '70 à 92', '80 paquets']])}`],
        ['Chaque mois a sa saison', 'Avril et décembre dépassent la moyenne, février reste en dessous. Le modèle l’apprend une fois pour toute l’année.', `<strong>Écart à la moyenne</strong>${barres([['Avril', 91, '+22 %'], ['Décembre', 100, '+34 %'], ['Juillet', 50, 'stable'], ['Février', 18, '-18 %']])}`],
        ['Et si le prix monte ?', 'On déplace une hypothèse et la commande suit. La décision reste dans les mains de la personne qui connaît sa boutique.', `<strong>Hypothèse</strong><div class="e-q"><span>Prix du riz</span><b>+8 %</b></div><div class="e-q"><span>Ventes attendues</span><b>-5 %</b></div><div class="e-q"><span>Commande conseillée</span><b>152 sacs</b></div>`]],
      flux: [['Historique', '30 mois de ventes', 'SQL'], ['Saison', 'Un coefficient par mois', 'pandas'], ['Tendance', 'Une droite ajustée', 'statsmodels'], ['Vérification', '6 mois cachés', 'Python'], ['Commande', 'Une fourchette lisible', 'Power BI']],
      code: ['Cacher six mois au modèle, puis comparer', 'Python', `def verifier(ventes, mois_caches=6):
    passe, reel = ventes[:-mois_caches], ventes[-mois_caches:]
    modele = ajuster(passe)               # tendance et saison
    prevu  = modele.prevoir(mois_caches)

    ecart = (reel - prevu).abs() / reel
    return ecart.mean()                   # l'erreur affichée à l'écran

erreur = verifier(ventes)
bas, haut = prevu * (1 - erreur), prevu * (1 + erreur)`],
      choix: [['Une fourchette, toujours', 'Un chiffre seul donne une fausse assurance. La fourchette dit quand il vaut mieux commander en deux fois.'], ['Une méthode que l’on peut refaire au tableur', 'La tendance et les saisons s’expliquent en cinq minutes. La confiance vient de là.'], ['Montrer ses erreurs', 'Le bouton de vérification est à l’écran, pas dans une annexe. Un outil de prévision se juge sur son passé.']],
      suite: ['Tenir compte de la Tabaski, qui avance chaque année.', 'Relier la météo aux ventes de certains produits.', 'Tester sur les ventes d’une vraie boutique.'],
      coul: [['Orage', '#0F5C6E'], ['Pluie', '#D8F0EE'], ['Mil', '#F0B955'], ['Profond', '#062C36']], police: 'Gloock', marque: 'L’hivernage est la saison des pluies au Sénégal. Les ventes passées tombent comme la pluie, la prévision pousse comme le mil.' },

    { id: 'alinea', nom: 'Alinéa', type: 'IA, recherche documentaire', pitch: 'Une réponse, et la phrase exacte qui la prouve.', cadre: 'Assistant de lecture',
      faits: [['Domaine', 'Université, administration'], ['Mon rôle', 'Recherche, interface, évaluation'], ['Pile visée', 'Python, TF-IDF, embeddings, LLM']],
      titre: 'Personne ne lit le règlement avant d’en avoir besoin',
      pb: 'Un règlement répond à presque toutes les questions d’un étudiant, à la page que personne ne trouve. Un assistant conversationnel répond vite, mais peut inventer un délai ou un article. Ici, une erreur peut coûter une année.',
      rep: 'Alinéa cherche avant de répondre. Il découpe le document, mesure la proximité de chaque passage avec la question, puis surligne la phrase d’origine. Si rien ne correspond, il le dit.',
      essai: 'Posez une question : le document se place au bon endroit et la phrase se surligne. Essayez aussi une question dont la réponse n’existe pas.',
      ecrans: [
        ['La réponse cite toujours sa source', 'Le numéro d’article accompagne la réponse. On peut vérifier, copier et montrer.', `<div class="e-mail"><small>Réponse</small><p>« Le stage de Master 1 dure au minimum huit semaines. »</p><p><b>Article 10, stage</b></p></div>`],
        ['Le document est découpé à ses articles', 'Couper tous les 500 caractères séparerait une règle de son exception. Le découpage suit la structure du texte.', `<strong>7 passages indexés</strong>${lignes(['Passage', 'Mots utiles'], [['Article 4, assiduité', 'absence, semestre, examen'], ['Article 7, examens', 'contrôle, note, module'], ['Article 10, stage', 'semaines, convention, jury']])}`],
        ['Un jeu de questions pour l’évaluer', 'Des questions dont on connaît la bonne page, y compris des questions sans réponse.', `<strong>Avant chaque changement</strong>${lignes(['Question', 'Attendu', 'Trouvé'], [['Durée du stage', 'Art. 10', 'Art. 10'], ['Dépôt du mémoire', 'Art. 14', 'Art. 14'], ['Menu de la cantine', 'Aucun', 'Aucun']])}`]],
      flux: [['Document', 'Découpé par article', 'Python'], ['Index', 'Un poids par mot', 'TF-IDF'], ['Question', 'Même traitement', 'Python'], ['Passages', 'Les plus proches', 'Similarité cosinus'], ['Réponse', 'Citation, ou aucune', 'LLM en option']],
      code: ['Le garde-fou tient en une ligne', 'Python', `index = TfidfVectorizer(strip_accents="unicode", ngram_range=(1, 2))
passages = index.fit_transform(articles)

def repondre(question, seuil=0.06):
    scores = cosine_similarity(index.transform([question]), passages)[0]
    meilleur = scores.argmax()

    if scores[meilleur] < seuil:
        return "Le document ne répond pas à cette question."
    return citer(articles[meilleur], question)`],
      choix: [['Citer plutôt que reformuler', 'La phrase d’origine fait foi. Une reformulation peut perdre un « sauf » ou un « au moins ».'], ['Un refus clair', 'Le seuil est réglé pour préférer un « je ne trouve pas » à une réponse plausible et fausse.'], ['Le document reste visible', 'La réponse n’efface pas le texte. On voit la phrase dans son article, avec ce qui la précède.']],
      suite: ['Ajouter des embeddings pour comprendre les synonymes.', 'Comparer les deux recherches sur le même jeu de questions.', 'Accepter un vrai règlement en PDF.'],
      coul: [['Page', '#FFFFFF'], ['Surligneur', '#FFE94A'], ['Stylo', '#1D3FBB'], ['Encre', '#101010']], police: 'Newsreader', marque: 'Une page blanche, un surligneur, un stylo bleu. Rien d’autre, comme une révision réussie.' },
  ];
  const ETUDES = window.ETUDES || [], groupe = (p) => (ETUDES.includes(p) ? ETUDES : PROJETS), parId = Object.fromEntries([...PROJETS, ...ETUDES].map((p) => [p.id, p])); // les études : etudes.js

  /* ---------- polices des produits : chargées à l'approche de la vitrine ---------- */
  let polices = false;
  const chargePolices = () => { if (polices) return; polices = true; const l = document.createElement('link'); l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?' + ['Dela+Gothic+One', 'Chakra+Petch:wght@500;600;700', 'Unbounded:wght@500;700', 'Onest:wght@400;500;600;700', 'Baloo+2:wght@500;600;700;800', 'Barlow+Condensed:wght@500;600;700', 'Gloock', 'Newsreader:opsz,wght@6..72,400;6..72,500;6..72,600', 'Young+Serif', 'Bricolage+Grotesque:wght@500;700;800', 'Big+Shoulders+Display:wght@700;800', 'Syne:wght@600;700;800', 'Anton', 'Righteous'].map((f) => 'family=' + f).join('&') + '&display=swap'; document.head.append(l); };

  window.chargePolices = chargePolices; window.typo = typo;

  /* ---------- vitrine : chaque carte montre le vrai produit, qui se manipule seul ---------- */
  const vit = $('#vitrine');
  if (vit) {
    vit.innerHTML = typo(PROJETS.map((p) => `<a class="vc p-${p.id}" href="#projet-${p.id}"><span class="vc__motif" aria-hidden="true"></span><span class="vc__txt"><span class="vc__type">${p.type}</span><strong class="vc__nom">${p.nom}</strong><span class="vc__pitch">${p.pitch}</span><span class="vc__voir">Découvrir le projet</span></span><span class="vc__vue" aria-hidden="true"><span class="vc__ech"></span></span></a>`).join(''));
    const cartes = $$('.vc', vit), gestes = new Map(), ouvert = () => document.documentElement.classList.contains('cas-ouvert');
    const mesure = (c) => { const v = $('.vc__vue', c), e = $('.vc__ech', c), base = parseFloat(getComputedStyle(c).getPropertyValue('--base')) || 1000; e.style.width = base + 'px'; e.style.transform = `scale(${v.clientWidth / base})`; };
    const monte = (c) => { if (gestes.has(c)) return; const id = c.getAttribute('href').slice(8), e = $('.vc__ech', c); mesure(c); e.inert = true; const d = document.createElement('div'); d.className = 'prod'; e.append(d); gestes.set(c, { fn: PRODUITS[id](d, { auto: true }), vu: false }); };
    new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { chargePolices(); o.disconnect(); } }, { rootMargin: '1600px' }).observe(vit);
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) monte(e.target); const g = gestes.get(e.target); if (g) g.vu = e.intersectionRatio > .3; }), { rootMargin: '300px', threshold: [0, .35] });
    cartes.forEach((c) => io.observe(c)); new ResizeObserver(() => cartes.forEach(mesure)).observe(vit);
    // téléphone : la vitrine devient un carrousel ; repères et compteur sous les cartes
    const nav = document.createElement('div'); nav.className = 'vit-nav'; nav.setAttribute('aria-hidden', 'true');
    nav.innerHTML = `<span class="vit-nav__n"><b>01</b> / ${String(cartes.length).padStart(2, '0')}</span><span class="vit-nav__pts">${cartes.map(() => '<i></i>').join('')}</span><span class="vit-nav__aide">Glissez</span>`;
    vit.after(nav); const pts = $$('i', nav), num = $('b', nav);
    const actif = () => { const x = vit.scrollLeft, w = cartes[0].offsetWidth + (parseFloat(getComputedStyle(vit).columnGap) || 0); const i = Math.max(0, Math.min(cartes.length - 1, Math.round(x / (w || 1)))); pts.forEach((p, j) => p.classList.toggle('on', j === i)); num.textContent = String(i + 1).padStart(2, '0'); if (x > 8) nav.classList.add('vu'); };
    vit.addEventListener('scroll', actif, { passive: true }); actif();
    pts.forEach((p, j) => p.addEventListener('click', () => vit.scrollTo({ left: cartes[j].offsetLeft - cartes[0].offsetLeft, behavior: 'smooth' })));
    // un seul produit bouge à la fois, à tour de rôle
    let k = 0; if (!calme) setInterval(() => { if (document.hidden || ouvert()) return; const vus = cartes.map((c) => gestes.get(c)).filter((g) => g && g.vu); if (vus.length) vus[k++ % vus.length].fn(); }, 1500);
  }

  /* ---------- page d'un projet ---------- */
  const cas = document.createElement('div'); cas.className = 'cas'; cas.id = 'cas'; cas.hidden = true; cas.setAttribute('role', 'dialog'); cas.setAttribute('aria-modal', 'true'); cas.setAttribute('data-lenis-prevent', ''); cas.tabIndex = -1; document.body.append(cas);
  let retour = null, courant = null;
  const page = (p) => { const G = groupe(p), s = G[(G.indexOf(p) + 1) % G.length];
    return `<div class="cas__barre"><b>${p.nom}</b><button type="button" data-fermer>Fermer</button></div>
    <header class="cas__tete"><span class="cas__motif" aria-hidden="true"></span><p class="cas__type">${p.type}</p><h2 class="cas__nom" id="cas-t">${p.nom}</h2><p class="cas__pitch">${p.pitch}</p></header>
    <section class="cas__demo" aria-label="Démonstration"><p class="cas__essai">${p.essai}</p><div class="cas__cadre"><div class="prod"></div></div><p class="cas__note">${p.note || 'Projet personnel, prototype. Les données sont fictives et tout fonctionne dans votre navigateur.'}</p></section>
    <section class="cas__contexte"><h3>${p.titre}</h3><div class="cas__cols"><div><h4>Le problème</h4><p>${p.pb}</p></div><div><h4>La réponse</h4><p>${p.rep}</p></div></div><dl>${p.faits.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>${p.lien ? `<a class="cas__lien" href="${p.lien[0]}" target="_blank" rel="noopener">${p.lien[1]}</a>` : ''}</section>${p.res ? `<section class="cas__res" aria-label="Résultats">${p.res.map(([a, b]) => `<p><b>${a}</b><span>${b}</span></p>`).join('')}</section>` : ''}
    <section class="cas__ecrans"><h3>Dans le détail</h3>${p.ecrans.map(([t, d, h]) => `<div class="cas__ec"><div class="cas__ectxt"><h4>${t}</h4><p>${d}</p></div><div class="cas__scene"><div class="ec">${h}</div></div></div>`).join('')}</section>
    <section class="cas__tech"><h3>Comment ça marche</h3><ol class="cas__flux">${p.flux.map(([a, b, c]) => `<li><b>${a}</b><span>${b}</span><em>${c}</em></li>`).join('')}</ol><figure><figcaption><b>${p.code[0]}</b><span>${p.code[1]}</span></figcaption><pre tabindex="0"><code></code></pre></figure></section>
    <section class="cas__choix"><h3>Les choix, et leurs raisons</h3><div>${p.choix.map(([a, b]) => `<article><h4>${a}</h4><p>${b}</p></article>`).join('')}</div></section>
    ${p.coul ? `<section class="cas__id"><div class="cas__spec"><h3>L’identité</h3><p>${p.marque}</p><p class="cas__pol"><span>${p.police}</span>Aa Éé Çç 0123456789</p></div><div class="cas__nu">${p.coul.map(([n, h]) => `<div style="background:${h};color:${clair(h) ? '#101010' : '#fff'}"><b>${n}</b><span>${h}</span></div>`).join('')}</div></section>` : ''}
    <section class="cas__suite"><h3>La suite</h3><ul>${p.suite.map((x) => `<li>${x}</li>`).join('')}</ul></section>
    <a class="cas__suiv p-${s.id}" href="#projet-${s.id}"><span>${p.res ? 'Étude suivante' : 'Projet suivant'}</span><strong>${s.nom}</strong><em>${s.pitch}</em></a>`; };
  function clair(h) { const n = parseInt(h.slice(1), 16); return ((n >> 16) * 299 + (n >> 8 & 255) * 587 + (n & 255) * 114) / 1000 > 120; }
  function ouvre(id) {
    const p = parId[id], neuf = cas.hidden; if (courant === id) return; courant = id; chargePolices();
    if (neuf) retour = document.activeElement;
    cas.className = 'cas p-' + id; cas.setAttribute('aria-labelledby', 'cas-t'); cas.innerHTML = typo(page(p)); $('pre code', cas).textContent = p.code[2]; cas.hidden = false; cas.scrollTop = 0;
    document.documentElement.classList.add('cas-ouvert'); if (window.LENIS) LENIS.stop();
    PRODUITS[id]($('.cas__cadre .prod', cas)); cas.focus({ preventScroll: true });
    if (!calme) { cas.animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0)' }], { duration: 700, easing: 'cubic-bezier(.77,0,.18,1)' }); }
  }
  function ferme() { if (cas.hidden) return; const fin = () => { cas.hidden = true; cas.innerHTML = ''; }; const id = courant; courant = null; document.documentElement.classList.remove('cas-ouvert'); if (window.LENIS) LENIS.start();
    const c = $(`:is(.vc, .et a, .eta a)[href="#projet-${id}"]`); (retour && retour !== document.body && document.contains(retour) ? retour : c).focus({ preventScroll: true }); if (c && Math.abs(c.getBoundingClientRect().top) > innerHeight) c.scrollIntoView({ block: 'center', behavior: 'instant' });
    if (calme) fin(); else cas.animate([{ clipPath: 'inset(0)' }, { clipPath: 'inset(0 0 100% 0)' }], { duration: 500, easing: 'cubic-bezier(.77,0,.18,1)' }).onfinish = () => { if (courant === null) fin(); }; }
  const route = () => { const id = location.hash.startsWith('#projet-') ? location.hash.slice(8) : ''; if (parId[id]) ouvre(id); else ferme(); };
  const sortir = () => { history.pushState(null, '', ETUDES.includes(parId[courant]) ? '#etudes' : '#projets'); ferme(); };
  addEventListener('hashchange', route); addEventListener('popstate', route);
  cas.addEventListener('click', (e) => { if (e.target.closest('[data-fermer]')) sortir(); });
  addEventListener('keydown', (e) => { if (cas.hidden || courant === null) return; if (e.key === 'Escape') sortir();
    if (e.key === 'Tab') { const f = $$('a[href], button:not([disabled]), input, textarea, summary, [tabindex="0"]', cas).filter((x) => x.offsetParent); if (!f.length) return; const a = f[0], z = f[f.length - 1]; if (e.shiftKey && (document.activeElement === a || document.activeElement === cas)) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } } });
  route();
})();
