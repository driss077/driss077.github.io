/* Les sept produits du portfolio. Chaque fonction dessine l'interface du produit dans l'élément reçu.
   opt.auto : le produit se manipule seul (aperçus de la page d'accueil). Données fictives, toujours les mêmes d'une visite à l'autre.
   Chaque fonction renvoie un geste à répéter en mode automatique. */
(function () {
  'use strict';
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = (n) => Math.round(n).toLocaleString('fr-FR').replace(/\u202f/g, '\u00a0');
  const vir = (n, d = 1) => n.toFixed(d).replace('.', ',');
  const hasard = (g) => () => (g = (g * 16807) % 2147483647) / 2147483647;
  const moy = (a) => a.reduce((x, y) => x + y, 0) / a.length;
  const outils = (r) => ({ $: (s) => r.querySelector(s), $$: (s) => [...r.querySelectorAll(s)] });
  const choisir = (liste, actif) => liste.forEach((b) => b.setAttribute('aria-pressed', String(b === actif)));
  const MOIS = ['Janv', 'Févr', 'Mars', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sept', 'Oct', 'Nov', 'Déc'];
  const SAISON = [.86, .82, .95, 1.22, .9, .92, 1, 1.05, .96, 1.02, 1.08, 1.34];
  const P = {};

  /* ================= SANDAGA : ventes de 14 régions ================= */
  const REG = [['Dakar', 'DK', 0, 2, 3.1], ['Thiès', 'TH', 1, 2, 1.6], ['Diourbel', 'DB', 2, 2, 1.3], ['Kaffrine', 'KA', 3, 2, .5], ['Tambacounda', 'TC', 4, 2, .6], ['Saint-Louis', 'SL', 2, 0, 1], ['Louga', 'LG', 2, 1, .6], ['Matam', 'MT', 3, 1, .5], ['Fatick', 'FK', 1, 3, .5], ['Kaolack', 'KL', 2, 3, .95], ['Ziguinchor', 'ZG', 1, 4, .7], ['Sédhiou', 'SE', 2, 4, .35], ['Kolda', 'KD', 3, 4, .45], ['Kédougou', 'KG', 4, 4, .3]];
  const CAT = ['Alimentation', 'Téléphonie', 'Textile', 'Hygiène'], CP = [1.6, 1.2, .8, .6];
  const rv = hasard(7);
  const CUBE = REG.map((r) => CAT.map((_, c) => MOIS.map((_, m) => { const ca = 14 * r[4] * CP[c] * SAISON[m] * (.84 + rv() * .32); return { ca, tx: ca * 1e6 / (5200 + rv() * 2600 + c * 900) }; })));
  const TABLES = {
    fait_ventes: { x: 300, y: 180, f: 1, c: ['id_temps', 'id_produit', 'id_region', 'id_client', 'quantite', 'montant', 'remise'], r: 'Une ligne par article vendu. Quantité, montant et remise s’additionnent selon n’importe quel axe.' },
    dim_temps: { x: 300, y: 40, c: ['date', 'mois', 'trimestre', 'annee', 'est_ferie'], r: 'Compare les mois, les trimestres et les périodes de fête.' },
    dim_produit: { x: 88, y: 180, c: ['libelle', 'categorie', 'marque', 'prix_catalogue'], r: 'Regroupe les ventes par catégorie et par marque.' },
    dim_region: { x: 512, y: 180, c: ['nom_region', 'departement', 'type_zone'], r: 'Compare les 14 régions, puis descend au département.' },
    dim_client: { x: 300, y: 320, c: ['segment', 'canal', 'date_inscription'], r: 'Distingue la boutique du mobile, les nouveaux des fidèles.' },
  };
  P.sandaga = (root, opt = {}) => {
    root.innerHTML = `<div class="sd"><div class="sd__rail"><b class="sd__logo">Sandaga</b><div class="sd__tabs" role="group" aria-label="Écrans">${['Ventes', 'Chargement', 'Modèle'].map((t, i) => `<button type="button" aria-pressed="${!i}">${t}</button>`).join('')}</div><span class="sd__maj">Mis à jour à 6 h 04</span></div>
      <div class="sd__vue" data-v="0"><div class="sd__h"><div><strong class="sd__t"></strong><span>Exercice 2026, toutes enseignes</span></div><div class="sd__cats" role="group" aria-label="Catégorie">${['Toutes', ...CAT].map((c, i) => `<button type="button" aria-pressed="${!i}">${c}</button>`).join('')}</div></div>
        <div class="sd__k"></div><div class="sd__g"><div class="sd__map" role="group" aria-label="Régions"></div><div class="sd__d"><span class="sd__l">Ventes par mois, en millions de FCFA</span><div class="sd__bars"></div><span class="sd__l">Par catégorie</span><div class="sd__hb"></div></div></div>
        <details class="sd__sql"><summary>Voir la requête SQL</summary><pre></pre></details></div>
      <div class="sd__vue" data-v="1" hidden><div class="sd__h"><div><strong>Chargement de la nuit</strong><span class="sd__st" role="status">Prêt à démarrer</span></div><button class="sd__go" type="button">Lancer le chargement</button></div><div class="sd__etapes">${[['Lire', '3 sources'], ['Nettoyer', 'doublons, dates'], ['Déposer', 'zone tampon'], ['Charger', 'entrepôt'], ['Vérifier', 'totaux']].map(([a, b]) => `<div><b>${a}</b><span>${b}</span><i></i></div>`).join('')}</div><pre class="sd__log" tabindex="0"></pre></div>
      <div class="sd__vue" data-v="2" hidden><div class="sd__h"><div><strong>Modèle de données</strong><span>Touchez une table pour voir son rôle</span></div></div><div class="sd__mod"><svg viewBox="0 0 600 360" role="group" aria-label="Tables du modèle"></svg><div class="sd__inf"></div></div></div></div>`;
    const { $, $$ } = outils(root); let reg = -1, cat = -1;
    const tabs = $$('.sd__tabs button'), cats = $$('.sd__cats button');
    const vue = (i) => { choisir(tabs, tabs[i]); $$('.sd__vue').forEach((v) => { v.hidden = +v.dataset.v !== i; }); };
    tabs.forEach((b, i) => b.addEventListener('click', () => vue(i)));
    cats.forEach((b, i) => b.addEventListener('click', () => { cat = i - 1; choisir(cats, b); dessine(); }));
    const somme = (r) => CUBE[r].reduce((a, c, ci) => a + (cat < 0 || cat === ci ? c.reduce((x, v) => x + v.ca, 0) : 0), 0);
    $('.sd__map').innerHTML = REG.map((r, i) => `<button type="button" data-r="${i}" style="grid-area:${r[3] + 1}/${r[2] + 1}" aria-pressed="false"><b>${r[1]}</b><span></span></button>`).join('');
    const cases = $$('.sd__map button'); cases.forEach((b, i) => b.addEventListener('click', () => { reg = reg === i ? -1 : i; dessine(); }));
    function dessine() {
      const mois = MOIS.map(() => 0), parCat = CAT.map(() => 0); let ca = 0, tx = 0;
      CUBE.forEach((R, ri) => { if (reg >= 0 && reg !== ri) return; R.forEach((C, ci) => { if (cat >= 0 && cat !== ci) return; C.forEach((v, m) => { mois[m] += v.ca; parCat[ci] += v.ca; ca += v.ca; tx += v.tx; }); }); });
      const S = REG.map((_, i) => somme(i)), sm = Math.max(...S), mm = Math.max(...mois), haut = mois.indexOf(mm), cm = Math.max(...parCat);
      $('.sd__t').textContent = reg < 0 ? 'Tout le Sénégal' : REG[reg][0];
      $('.sd__k').innerHTML = [[fmt(ca) + '\u00a0M', 'FCFA de ventes'], [fmt(tx / 1000) + '\u00a0k', 'tickets'], [fmt(ca * 1e6 / tx), 'FCFA par ticket'], [MOIS[haut], 'meilleur mois']].map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join('');
      cases.forEach((b, i) => { const k = Math.sqrt(S[i] / sm); b.style.setProperty('--k', (k * 100).toFixed(0) + '%'); b.classList.toggle('fort', k > .74); b.setAttribute('aria-pressed', String(reg === i)); b.setAttribute('aria-label', `${REG[i][0]} : ${fmt(S[i])} millions de FCFA`); b.title = REG[i][0]; b.lastChild.textContent = fmt(S[i]); });
      $('.sd__bars').innerHTML = mois.map((v, m) => `<div title="${MOIS[m]} : ${fmt(v)} M FCFA"${m === haut ? ' class="haut"' : ''}><em>${m === haut ? fmt(v) : ''}</em><i style="height:${(v / mm * 100).toFixed(1)}%"></i><span>${MOIS[m][0]}</span></div>`).join('');
      $('.sd__hb').innerHTML = CAT.map((c, i) => [c, parCat[i]]).sort((a, b) => b[1] - a[1]).map(([c, v]) => `<div><span>${c}</span><i><b style="width:${(v / cm * 100).toFixed(1)}%"></b></i><em>${fmt(v)}</em></div>`).join('');
      const w = []; if (reg >= 0) w.push(`r.nom_region = '${REG[reg][0]}'`); if (cat >= 0) w.push(`p.categorie = '${CAT[cat]}'`);
      $('.sd__sql pre').textContent = `SELECT t.mois, SUM(f.montant) AS ventes, COUNT(*) AS tickets\nFROM fait_ventes f\nJOIN dim_temps   t ON t.id_temps = f.id_temps\nJOIN dim_region  r ON r.id_region = f.id_region\nJOIN dim_produit p ON p.id_produit = f.id_produit\nWHERE t.annee = 2026${w.map((x) => '\n  AND ' + x).join('')}\nGROUP BY t.mois ORDER BY t.mois;`;
    }
    dessine();
    // chargement
    const L = [[0, 'lire      caisse_dakar.csv           48 210 lignes'], [0, 'lire      ventes_thies.xlsx          12 904 lignes'], [0, 'lire      api boutique /ventes        9 377 lignes'], [1, 'nettoyer  doublons retirés            1 126'], [1, 'nettoyer  montants négatifs isolés      214 (rejets.csv)'], [2, 'déposer   stg_ventes                 69 151 lignes'], [3, 'charger   fait_ventes                69 151 lignes'], [3, 'charger   produits +38, clients +412'], [4, 'vérifier  total tampon = total faits   correct'], [4, 'vérifier  clés sans correspondance     0']];
    const log = $('.sd__log'), go = $('.sd__go'), et = $$('.sd__etapes div'); log.textContent = 'Le journal du chargement s’écrira ici.';
    go.addEventListener('click', async () => {
      go.disabled = true; $('.sd__st').textContent = 'Chargement en cours'; log.textContent = ''; et.forEach((e) => { e.className = ''; });
      for (const [i, l] of L) { et.forEach((e, k) => { e.className = k < i ? 'fait' : k === i ? 'ici' : ''; }); await new Promise((r) => setTimeout(r, calme ? 0 : 320)); log.textContent += l + '\n'; log.scrollTop = 9999; }
      et.forEach((e) => { e.className = 'fait'; }); $('.sd__st').textContent = 'Terminé : 69 151 lignes chargées, 214 mises de côté'; go.disabled = false; go.textContent = 'Relancer';
    });
    // modèle
    const svg = $('.sd__mod svg'), K = Object.keys(TABLES);
    svg.innerHTML = K.slice(1).map((k) => `<line data-k="${k}" x1="300" y1="180" x2="${TABLES[k].x}" y2="${TABLES[k].y}"/>`).join('') + K.map((k) => { const t = TABLES[k], w = t.f ? 156 : 136, h = t.f ? 66 : 48; return `<g data-k="${k}" class="${t.f ? 'f' : ''}" tabindex="0" role="button" aria-label="Table ${k}"><rect x="${t.x - w / 2}" y="${t.y - h / 2}" width="${w}" height="${h}" rx="8"/><text x="${t.x}" y="${t.y + 5}" text-anchor="middle">${k}</text></g>`; }).join('');
    const table = (k) => { $$('.sd__mod g').forEach((g) => g.classList.toggle('on', g.dataset.k === k)); $$('.sd__mod line').forEach((l) => l.classList.toggle('on', l.dataset.k === k || k === 'fait_ventes')); const t = TABLES[k]; $('.sd__inf').innerHTML = `<strong>${k}</strong><p>${t.r}</p><ul>${t.c.map((c) => `<li>${c}</li>`).join('')}</ul>`; };
    $$('.sd__mod g').forEach((g) => { g.addEventListener('click', () => table(g.dataset.k)); g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); table(g.dataset.k); } }); }); table('fait_ventes');
    let n = 0; const tour = [0, 1, 9, -1, 5, 10, 2]; return () => { reg = tour[n++ % tour.length]; dessine(); };
  };

  /* ================= VIGIE : transactions suspectes ================= */
  const rf = hasard(42), gauss = () => { let u = 0; for (let i = 0; i < 6; i++) u += rf(); return u - 3; };
  const TX = Array.from({ length: 400 }, (_, i) => { const o = i % 37 === 0 || i % 53 === 0, d = !o && i % 13 === 5; const h = o ? (rf() < .6 ? rf() * 5 : 8 + rf() * 14) : Math.min(23.5, Math.max(6, 13 + gauss() * 3.4)); return { id: 58210 + i, h, m: Math.round((o ? 60000 + rf() * 420000 : d ? 24000 + rf() * 60000 : Math.max(500, Math.exp(9.3 + gauss() * .75))) / 50) * 50, f: o ? 5 + Math.floor(rf() * 9) : d ? 3 + Math.floor(rf() * 4) : 1 + Math.floor(rf() * 4) }; });
  { const l = TX.map((t) => Math.log(t.m)), lm = moy(l), ls = Math.sqrt(moy(l.map((x) => (x - lm) ** 2))), fm = moy(TX.map((t) => t.f)), fs = Math.sqrt(moy(TX.map((t) => (t.f - fm) ** 2)));
    TX.forEach((t) => { t.a = Math.max(0, (Math.log(t.m) - lm) / ls); t.b = t.h < 6 ? 2.2 : 0; t.c = Math.max(0, (t.f - fm) / fs); t.s = Math.hypot(t.a, t.b, t.c); }); }
  const heure = (h) => `${Math.floor(h)}\u00a0h\u00a0${String(Math.floor(h % 1 * 60)).padStart(2, '0')}`;
  P.vigie = (root, opt = {}) => {
    root.innerHTML = `<div class="vg"><div class="vg__top"><b class="vg__logo">Vigie</b><span class="vg__etat">Surveillance active, 400 transferts aujourd’hui</span><label class="vg__s">Sensibilité<input type="range" min="1.6" max="3.6" step="0.1" value="2.6"><output></output></label></div>
      <div class="vg__g"><svg class="vg__rad" viewBox="-300 -300 600 600" role="img" aria-label="Transferts de la journée : l’angle donne l’heure, la distance au centre donne le montant"></svg>
      <div class="vg__c"><div class="vg__n"><b></b><span></span></div><div class="vg__liste" role="group" aria-label="Transferts signalés"></div><div class="vg__fiche"></div></div></div></div>`;
    const { $, $$ } = outils(root), curseur = $('input'), mx = Math.max(...TX.map((t) => t.m)), decisions = {}; let choix = null, sig = [];
    const R = (m) => 70 + Math.log(m / 400) / Math.log(mx / 400) * 200, xy = (h, r) => { const a = h / 24 * Math.PI * 2 - Math.PI / 2; return [Math.cos(a) * r, Math.sin(a) * r]; };
    const nuit = (() => { const a = xy(0, 280), b = xy(6, 280); return `<path class="nuit" d="M0 0L${a}A280 280 0 0 1 ${b}Z"/>`; })();
    const fond = nuit + [1000, 10000, 100000].map((m) => `<circle class="rg" r="${R(m)}"/><text class="mt" x="6" y="${(R(m) - 5).toFixed(0)}">${fmt(m / 1000)}k</text>`).join('') + Array.from({ length: 24 }, (_, h) => { const [a, b] = xy(h, 280), [c, d] = xy(h, h % 6 ? 274 : 266); return `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}"/>`; }).join('') + [0, 6, 12, 18].map((h) => { const [x, y] = xy(h, 291); return `<text x="${x}" y="${y + 5}" text-anchor="middle">${h}</text>`; }).join('');
    function dessine() {
      const s = +curseur.value; $('output').textContent = vir(s); sig = TX.filter((t) => t.s > s).sort((a, b) => b.s - a.s); if (!sig.includes(choix)) choix = sig[0] || null;
      $('.vg__rad').innerHTML = fond + TX.filter((t) => t.s <= s).map((t) => { const [x, y] = xy(t.h, R(t.m)); return `<circle class="ok" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3"/>`; }).join('') + sig.map((t) => { const [x, y] = xy(t.h, R(t.m)); return `<circle class="al${t === choix ? ' on' : ''}${decisions[t.id] ? ' vu' : ''}" data-id="${t.id}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${t === choix ? 11 : 7}"/>`; }).join('');
      $('.vg__n').innerHTML = `<b>${sig.length}</b><span>transferts à vérifier, soit ${vir(sig.length / TX.length * 100)}\u00a0% du volume</span>`;
      $('.vg__liste').innerHTML = sig.slice(0, 5).map((t) => `<button type="button" data-id="${t.id}" aria-pressed="${t === choix}"><span>n° ${t.id}</span><b>${fmt(t.m)} FCFA</b><span>${heure(t.h)}</span><em>${decisions[t.id] || vir(t.s)}</em></button>`).join('');
      if (choix) { const bar = (n, v, d) => `<div><span>${n}</span><i><b style="width:${Math.min(100, v / 5 * 100).toFixed(0)}%"></b></i><em>${d}</em></div>`;
        $('.vg__fiche').innerHTML = `<strong>Pourquoi le n° ${choix.id} ?</strong>${bar('Montant', choix.a, fmt(choix.m) + ' FCFA')}${bar('Heure', choix.b, heure(choix.h))}${bar('Fréquence', choix.c, choix.f + ' envois ce jour')}<div class="vg__act"><button type="button" data-d="Bloqué">Bloquer</button><button type="button" data-d="Validé">Valider</button><span role="status">${decisions[choix.id] ? decisions[choix.id] + ' par l’analyste' : ''}</span></div>`; }
      else $('.vg__fiche').innerHTML = '<strong>Rien à vérifier à ce niveau.</strong><p>Baissez la sensibilité pour voir plus de transferts.</p>';
    }
    curseur.addEventListener('input', dessine);
    root.addEventListener('click', (e) => { const i = e.target.closest('[data-id]'), d = e.target.closest('[data-d]'); if (i) { choix = TX.find((t) => t.id === +i.dataset.id); dessine(); } else if (d) { decisions[choix.id] = d.dataset.d; dessine(); } });
    dessine(); let n = 0; return () => { choix = sig[++n % Math.min(5, sig.length)]; dessine(); };
  };

  /* ================= XAALIS : budget étudiant ================= */
  const tel = (cls, dedans, heur = '9:41') => `<div class="tel ${cls}"><div class="tel__e"><div class="tel__b"><span>${heur}</span><i></i></div>${dedans}</div></div>`;
  const XC = [['Repas', '#6B3DF5'], ['Transport', '#12240F'], ['Internet', '#FF7A3D'], ['Sorties', '#1FA35B']];
  P.xaalis = (root, opt = {}) => {
    const BUD = 60000, dep = { Repas: 18000, Transport: 9500, Internet: 5000, Sorties: 4000 }, hist = [['Repas', 3500, 'Resto U'], ['Transport', 1500, 'Car rapide'], ['Internet', 5000, 'Forfait']];
    root.innerHTML = `<div class="xa">${tel('xa__p xa__g', `<div class="xa__s"><strong>Objectifs</strong><div class="xa__obj"><span>Ordinateur portable</span><b>86 000 FCFA</b><i><em style="width:43%"></em></i><small>sur 200 000, prêt en juin</small></div><div class="xa__obj v"><span>Tabaski en famille</span><b>21 000 FCFA</b><i><em style="width:70%"></em></i><small>sur 30 000, plus que 9 000</small></div><div class="xa__obj o"><span>Inscription</span><b>25 000 FCFA</b><i><em style="width:100%"></em></i><small>Objectif atteint</small></div></div>`)}
      ${tel('xa__p xa__m', `<div class="xa__s"><div class="xa__top"><span>Il te reste</span><b class="xa__r"></b><span class="xa__j"></span></div><svg viewBox="0 0 200 116" role="img" aria-label="Part du budget dépensée"></svg><div class="xa__cats" role="group" aria-label="Catégorie">${XC.map(([c, k], i) => `<button type="button" aria-pressed="${!i}" style="--k:${k}"><i></i><span>${c}</span><b></b></button>`).join('')}</div><div class="xa__plus" role="group" aria-label="Ajouter une dépense">${[500, 1000, 2500, 5000].map((m) => `<button type="button" data-m="${m}">+ ${fmt(m)}</button>`).join('')}</div><ul class="xa__h"></ul></div>`)}
      ${tel('xa__p xa__d', `<div class="xa__s xa__alerte"><strong>Bilan de la semaine</strong><p>Tu as dépensé <b>11 400 FCFA</b>, soit 2 100 de moins que la semaine dernière.</p><div class="xa__sem">${[['L', 40], ['M', 65], ['M', 30], ['J', 85], ['V', 100], ['S', 72], ['D', 22]].map(([j, v]) => `<div><i style="height:${v}%"></i><span>${j}</span></div>`).join('')}</div><p>Le vendredi reste ton jour le plus cher. Un repas préparé te ferait gagner 1 500 FCFA.</p></div>`)}</div>`;
    const { $, $$ } = outils(root), cs = $$('.xa__cats button'); let c = 0;
    cs.forEach((b, i) => b.addEventListener('click', () => { c = i; choisir(cs, b); }));
    const ajoute = (m) => { const n = XC[c][0]; dep[n] += m; hist.push([n, m, 'À l’instant']); dessine(); };
    $$('[data-m]').forEach((b) => b.addEventListener('click', () => ajoute(+b.dataset.m)));
    function dessine() {
      const tot = Object.values(dep).reduce((a, b) => a + b, 0), r = BUD - tot, arc = Math.PI * 84; let o = 0;
      $('.xa__r').textContent = fmt(Math.max(0, r)) + ' FCFA'; $('.xa__j').textContent = r > 0 ? `soit ${fmt(r / 12)} par jour jusqu’au 31` : `Budget dépassé de ${fmt(-r)} FCFA`;
      $('svg').innerHTML = '<path class="f" d="M16 104A84 84 0 0 1 184 104"/>' + XC.map(([n, k]) => { const l = Math.max(0, Math.min(arc - o, dep[n] / BUD * arc)), s = `<path d="M16 104A84 84 0 0 1 184 104" stroke="${k}" stroke-dasharray="${l.toFixed(1)} 999" stroke-dashoffset="${(-o).toFixed(1)}"/>`; o += l; return s; }).join('') + `<text x="100" y="92" text-anchor="middle">${Math.round(tot / BUD * 100)}\u00a0%</text><text class="p" x="100" y="110" text-anchor="middle">du budget</text>`;
      cs.forEach((b, i) => { b.lastChild.textContent = fmt(dep[XC[i][0]]); });
      $('.xa__h').innerHTML = hist.slice(-3).reverse().map(([n, m, q]) => `<li><span><b>${n}</b>${q}</span><em>-${fmt(m)}</em></li>`).join('');
    }
    dessine(); let n = 0; return () => { if (n > 5) { n = 0; Object.assign(dep, { Repas: 18000, Transport: 9500, Internet: 5000, Sorties: 4000 }); hist.length = 3; dessine(); return; } c = n % 4; choisir(cs, cs[c]); ajoute([1000, 500, 2500, 1000][n++ % 4]); };
  };

  /* ================= MARCHÉ+ : caisse mobile ================= */
  const dessinP = { riz: '<path d="M14 18c4-6 32-6 36 0l4 34c-8 6-36 6-44 0z" fill="#fff"/><path d="M14 18c8 5 28 5 36 0M22 34h20" stroke="#0E2C4A" stroke-width="3" fill="none"/>', huile: '<path d="M26 8h12v8l8 8v30H18V24l8-8z" fill="#FFC94A"/><path d="M18 34h28v12H18z" fill="#fff"/>', credit: '<rect x="18" y="6" width="28" height="52" rx="5" fill="#0E2C4A"/><rect x="22" y="13" width="20" height="34" fill="#A9DBF7"/>', savon: '<rect x="8" y="24" width="48" height="26" rx="9" fill="#F2542D"/><rect x="17" y="31" width="30" height="12" rx="6" fill="#fff"/>', lait: '<path d="M20 20l6-12h12l6 12v36H20z" fill="#fff"/><path d="M20 32h24v14H20z" fill="#2B7FC4"/>', the: '<rect x="12" y="16" width="40" height="38" rx="3" fill="#2E8F5A"/><circle cx="32" cy="35" r="10" fill="#fff"/>' };
  P.marche = (root, opt = {}) => {
    const A = [['riz', 'Riz 5 kg', 3500, 14], ['huile', 'Huile 1 L', 1600, 22], ['credit', 'Crédit', 1000, 99], ['savon', 'Savon', 350, 31], ['lait', 'Lait', 700, 18], ['the', 'Thé vert', 500, 40]].map(([k, n, p, s]) => ({ k, n, p, s, q: 0 })); let num = 10421, ca = 0, mode = 'Espèces';
    root.innerHTML = `<div class="mp">${tel('mp__p', `<div class="mp__store"><b>Marché+</b><span class="mp__ca"></span></div><div class="mp__a" role="group" aria-label="Articles"></div><div class="mp__pied"><div class="mp__mode" role="group" aria-label="Paiement">${['Espèces', 'Mobile'].map((m, i) => `<button type="button" aria-pressed="${!i}">${m}</button>`).join('')}</div><button type="button" class="mp__ok">Encaisser</button></div>`)}
      <div class="mp__ticket" role="status"><b>Marché+</b><span class="mp__no"></span><ul></ul><div class="mp__tot"><span>Total</span><b></b></div><p class="mp__msg"></p></div>
      <div class="mp__flux"><strong>Ce que la vente devient</strong><p>Chaque ticket encaissé part vers l’entrepôt, prêt pour l’analyse.</p><pre tabindex="0">En attente du premier ticket.</pre></div></div>`;
    const { $, $$ } = outils(root), ms = $$('.mp__mode button'); let paye = false;
    ms.forEach((b) => b.addEventListener('click', () => { mode = b.textContent; choisir(ms, b); }));
    function dessine() {
      const tot = A.reduce((a, x) => a + x.p * x.q, 0), pris = A.filter((x) => x.q);
      $('.mp__a').innerHTML = A.map((x, i) => `<button type="button" data-i="${i}"${x.s ? '' : ' disabled'}><svg viewBox="0 0 64 64" aria-hidden="true">${dessinP[x.k]}</svg><span>${x.n}</span><b>${fmt(x.p)}</b>${x.q ? `<em>${x.q}</em>` : ''}<small>${x.s} en stock</small></button>`).join('');
      $('.mp__ca').textContent = 'Aujourd’hui : ' + fmt(ca); $('.mp__no').textContent = 'Ticket ' + num;
      $('.mp__ticket ul').innerHTML = pris.length ? pris.map((x) => `<li><span>${x.q} × ${x.n}</span><b>${fmt(x.p * x.q)}</b></li>`).join('') : '<li class="vide">Touchez un article pour commencer.</li>';
      $('.mp__tot b').textContent = fmt(tot) + ' FCFA'; $('.mp__ok').textContent = tot ? `Encaisser ${fmt(tot)}` : 'Encaisser'; $('.mp__ok').disabled = !tot || paye;
      $('.mp__msg').textContent = paye ? `Payé, ${mode.toLowerCase()}. Merci !` : '';
    }
    const ajoute = (i) => { if (paye) nouveau(); const x = A[i]; if (!x.s) return; x.q++; x.s--; dessine(); };
    const nouveau = () => { paye = false; num++; A.forEach((x) => { x.q = 0; }); };
    const encaisse = () => { const tot = A.reduce((a, x) => a + x.p * x.q, 0); if (!tot || paye) return; ca += tot; paye = true; const pre = $('.mp__flux pre'); if (/attente/.test(pre.textContent)) pre.textContent = ''; pre.textContent += `POST /api/ventes\n{ ticket: ${num}, lignes: ${A.filter((x) => x.q).length},\n  total: ${tot}, paiement: "${mode}" }\n201 enregistré, ajouté à stg_ventes\n\n`; pre.scrollTop = 99999; dessine(); };
    $('.mp__a').addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (b) { const i = +b.dataset.i; ajoute(i); const s = $(`[data-i="${i}"]`); if (!opt.auto) s.focus({ preventScroll: true }); } });
    $('.mp__ok').addEventListener('click', encaisse); dessine();
    ajoute(0); ajoute(1); ajoute(1); let n = 0; return () => { const k = n++ % 5; if (k === 3) encaisse(); else if (k !== 4) { if (A[0].s < 3) A.forEach((x) => { x.s += 20; }); ajoute([2, 4, 0][k]); } };
  };

  /* ================= GUICHET : tri des messages ================= */
  const APP = {
    Livraison: ['ma commande n est pas arrivée', 'le livreur ne répond pas', 'quand est ce que je serai livré', 'colis en retard depuis trois jours', 'livraison à Pikine possible', 'je n ai pas reçu mon colis', 'adresse de livraison à changer', 'le livreur est passé mais j étais absent', 'délai de livraison à Thiès', 'suivi de mon colis svp'],
    Paiement: ['j ai payé par wave', 'paiement orange money refusé', 'on m a débité deux fois', 'je veux payer à la livraison', 'facture et reçu de paiement', 'remboursement de mon paiement', 'erreur de montant sur ma carte', 'comment payer en plusieurs fois', 'orange money m a débité sans confirmer', 'le paiement ne passe pas', 'code de paiement wave expiré'],
    Réclamation: ['produit cassé à la réception', 'je suis très mécontent du service', 'article différent de la photo', 'téléphone reçu avec l écran cassé', 'appareil arrivé cassé et rayé', 'écran abîmé je veux un échange', 'la taille ne correspond pas', 'je veux retourner le produit', 'mauvaise qualité inacceptable', 'personne ne répond à mes messages', 'produit abîmé et sale', 'je demande un échange', 'service client très lent'],
    Information: ['quels sont vos horaires', 'horaires d ouverture le samedi', 'avez vous ce modèle en noir', 'où se trouve votre boutique', 'vous livrez le dimanche', 'est ce que le produit est garanti', 'quel est le prix de ce téléphone', 'avez vous une promo', 'comment créer un compte', 'vous êtes ouverts pendant la tabaski', 'le produit est il disponible'],
  };
  const VIDE = new Set('je j ai a à au aux de des du la le les l un une et est sont en ce ma mon mes on m n pas ne que qui se sur pour par plus vous svp il elle d s y ou dans avec quand comment quel quelle quels combien faut peut chaque avant'.split(' '));
  const mots = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter((w) => w.length > 1 && !VIDE.has(w)).map((w) => w.replace(/(s|x)$/, ''));
  const CL = Object.keys(APP), NB = {}, NT = {}, VOC = new Set();
  CL.forEach((c) => { NB[c] = {}; NT[c] = 0; APP[c].forEach((m) => mots(m).forEach((w) => { NB[c][w] = (NB[c][w] || 0) + 1; NT[c]++; VOC.add(w); })); });
  const prob = (c, w) => ((NB[c][w] || 0) + 1) / (NT[c] + VOC.size);
  const classe = (t) => { const ws = mots(t), l = CL.map((c) => ws.reduce((a, w) => a + Math.log(prob(c, w)), 0)), m = Math.max(...l), e = l.map((v) => Math.exp(v - m)), z = e.reduce((a, b) => a + b, 0), p = e.map((v) => v / z), b = p.indexOf(Math.max(...p)); const connus = ws.some((w) => VOC.has(w)); return { p, b, connus, sur: connus && p[b] >= .6, cles: new Set(ws.filter((w) => VOC.has(w) && prob(CL[b], w) > 1.25 * moy(CL.map((c) => prob(c, w))))) }; };
  const GEX = ['Le livreur ne répond pas et ma commande est en retard', 'Orange Money m’a débité deux fois', 'Le téléphone est arrivé avec l’écran cassé', 'Quels sont vos horaires pendant la Tabaski ?'];
  P.guichet = (root, opt = {}) => {
    root.innerHTML = `<div class="gu"><div class="gu__e"><b class="gu__logo">Guichet</b><label>Un message arrive<textarea rows="4" maxlength="240"></textarea></label><div class="gu__ex">${GEX.map((e) => `<button type="button">${esc(e)}</button>`).join('')}</div></div>
      <div class="gu__t"><div class="gu__ticket"><span class="gu__no"></span><strong></strong><p class="gu__msg"></p><div class="gu__p"></div></div><button type="button" class="gu__go">Envoyer au bon guichet</button></div>
      <div class="gu__f">${CL.map((c, i) => `<div data-f="${i}"><b>${c}</b><span></span><ul></ul></div>`).join('')}</div></div>`;
    const { $, $$ } = outils(root), ta = $('textarea'), files = [[214, 211], [213], [212, 209, 207], [210]]; let no = 215, r;
    const filesHTML = () => $$('.gu__f > div').forEach((d, i) => { d.classList.toggle('on', i === r.b && r.sur); d.children[1].textContent = files[i].length + (files[i].length > 1 ? ' messages' : ' message'); d.children[2].innerHTML = files[i].slice(0, 3).map((n) => `<li>n° ${n}</li>`).join(''); });
    const lit = () => { const t = ta.value; r = classe(t); $('.gu__no').textContent = 'n° ' + no; $('.gu__ticket strong').textContent = r.sur ? CL[r.b] : 'À lire par une personne';
      $('.gu__msg').innerHTML = t.split(/(\s+|['’])/).map((w) => { const k = mots(w)[0]; return k && r.cles.has(k) ? `<mark>${esc(w)}</mark>` : esc(w); }).join('') || 'Écrivez un message.';
      $('.gu__p').innerHTML = CL.map((c, i) => `<div class="${i === r.b && r.connus ? 'on' : ''}"><span>${c}</span><i><b style="width:${r.connus ? (r.p[i] * 100).toFixed(0) : 0}%"></b></i><em>${r.connus ? Math.round(r.p[i] * 100) + '\u00a0%' : 'inconnu'}</em></div>`).join(''); $('.gu__go').disabled = !r.sur; $('.gu__go').textContent = r.sur || !t.trim() ? 'Envoyer au bon guichet' : 'Une personne prend le relais'; filesHTML(); };
    const envoie = () => { files[r.b].unshift(no++); lit(); const d = $(`[data-f="${r.b}"]`); if (!calme) d.animate([{ transform: 'translateX(-10px)' }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,1.6,.4,1)' }); };
    ta.addEventListener('input', lit); $$('.gu__ex button').forEach((b, i) => b.addEventListener('click', () => { ta.value = GEX[i]; lit(); })); $('.gu__go').addEventListener('click', envoie);
    ta.value = GEX[0]; lit(); let n = 0; return () => { if (n++ % 2 === 0) envoie(); else { ta.value = GEX[(n / 2) % 4]; lit(); } };
  };

  /* ================= HIVERNAGE : prévision ================= */
  const rh = hasard(11), NM = 30, YS = Array.from({ length: NM }, (_, i) => (120 + i * 2.4) * SAISON[i % 12] * (.94 + rh() * .12));
  const ajuste = (a) => { const xs = a.map((_, i) => i), mx = moy(xs), d = a.map((v, i) => v / SAISON[i % 12]), my = moy(d), b = xs.reduce((s, x, i) => s + (x - mx) * (d[i] - my), 0) / xs.reduce((s, x) => s + (x - mx) ** 2, 0); return (i) => (my + b * (i - mx)) * SAISON[i % 12]; };
  const PASSE = ajuste(YS.slice(0, NM - 6)), ERR = moy(YS.slice(NM - 6).map((v, k) => Math.abs(v - PASSE(NM - 6 + k)) / v)), MOD = ajuste(YS);
  P.hivernage = (root, opt = {}) => {
    root.innerHTML = `<div class="hv"><div class="hv__pluie" aria-hidden="true"></div><div class="hv__top"><div><b class="hv__logo">Hivernage</b><span>Boutique d’exemple, ventes mensuelles</span></div><label>Prévoir sur <output></output> mois<input type="range" min="1" max="12" value="6"></label><button type="button" class="hv__test" aria-pressed="false">Vérifier le modèle</button></div>
      <svg role="img" aria-label="Ventes passées et prévision"></svg><div class="hv__bas"><div class="hv__k"></div><div class="hv__m"></div></div></div>`;
    const { $ } = outils(root), cur = $('input'), bt = $('.hv__test'); let test = false;
    function dessine() {
      const h = +cur.value, T = NM + h, larg = opt.auto ? root.clientWidth || 1000 : $('svg').clientWidth || 1000, W = Math.max(300, larg), H = W < 560 ? 250 : 330, b = H - 34; $('output').textContent = h;
      const fut = Array.from({ length: h }, (_, k) => { const v = MOD(NM + k), e = ERR * (1 + k * .15); return { v, a: v * (1 - e), z: v * (1 + e) }; }), max = Math.max(...YS, ...fut.map((f) => f.z)) * 1.08;
      const X = (i) => 14 + (i + .5) * (W - 28) / T, Y = (v) => b - v / max * (b - 26), e = Math.max(3, (W - 28) / T * .34);
      let s = `<line class="sol" x1="0" x2="${W}" y1="${b}" y2="${b}"/>`;
      YS.forEach((v, i) => { const t = test && i >= NM - 6; s += `<line class="v${t ? ' t' : ''}" x1="${X(i)}" x2="${X(i)}" y1="${b}" y2="${Y(v)}" stroke-width="${e}"/>`; if (t) s += `<circle class="tp" cx="${X(i)}" cy="${Y(PASSE(i))}" r="${Math.max(4, e * .55)}"/>`; });
      fut.forEach((f, k) => { const x = X(NM + k); s += `<line class="fv" x1="${x}" x2="${x}" y1="${b}" y2="${Y(f.v)}" stroke-width="${e}"/><line class="iv" x1="${x}" x2="${x}" y1="${Y(f.a)}" y2="${Y(f.z)}" stroke-width="${Math.max(2, e * .3)}"/><circle class="fp" cx="${x}" cy="${Y(f.v)}" r="${Math.max(3.5, e * .5)}"/>`; });
      [0, 12, 24, 36].filter((i) => i < T).forEach((i) => { s += `<text x="${X(i)}" y="${H - 10}"${i ? ' text-anchor="middle"' : ''}>${W < 560 ? '' : 'Janv '}${2024 + i / 12}</text>`; });
      const sv = $('svg'); sv.setAttribute('viewBox', `0 0 ${W} ${H}`); sv.style.height = H + 'px'; sv.innerHTML = s;
      const tot = fut.reduce((a, f) => a + f.v, 0), fort = fut.reduce((a, f, k) => (f.v > fut[a].v ? k : a), 0);
      $('.hv__k').innerHTML = test ? `<div><b>${vir(ERR * 100)}\u00a0%</b><span>d’écart moyen sur les 6 derniers mois, cachés au modèle puis comparés</span></div>` : `<div><b>${fmt(tot)}\u00a0M</b><span>FCFA attendus sur ${h} mois</span></div><div><b>${MOIS[(NM + fort) % 12]}</b><span>mois le plus fort : prévoir le stock</span></div>`;
      $('.hv__m').innerHTML = fut.slice(0, 6).map((f, k) => `<div><span>${MOIS[(NM + k) % 12]}</span><b>${fmt(f.v)}</b><small>${fmt(f.a)} à ${fmt(f.z)}</small></div>`).join('');
    }
    cur.addEventListener('input', dessine); bt.addEventListener('click', () => { test = !test; bt.setAttribute('aria-pressed', String(test)); dessine(); });
    dessine(); new ResizeObserver(() => dessine()).observe(root); let n = 0; return () => { cur.value = [8, 10, 12, 9, 6][n++ % 5]; dessine(); };
  };

  /* ================= ALINÉA : réponses citées ================= */
  const DOC = [
    ['Article 4', 'Assiduité', 'La présence aux travaux dirigés est obligatoire. Au-delà de trois absences non justifiées par semestre, l’étudiant ne peut plus se présenter à l’examen final du module.'],
    ['Article 5', 'Justificatifs', 'Une absence est justifiée par un certificat médical ou une convocation officielle, remis au secrétariat dans un délai de sept jours.'],
    ['Article 7', 'Examens', 'Chaque module est évalué par un contrôle continu comptant pour 40 % et un examen final comptant pour 60 % de la note.'],
    ['Article 8', 'Rattrapage', 'Une session de rattrapage est organisée pour les modules dont la moyenne est inférieure à 10 sur 20. La note du rattrapage remplace celle de l’examen final.'],
    ['Article 10', 'Stage', 'Le stage de Master 1 dure au minimum huit semaines. Il fait l’objet d’une convention signée avant le début et d’un rapport soutenu devant un jury.'],
    ['Article 12', 'Inscription', 'L’inscription administrative est renouvelée chaque année avant le 31 octobre. Les frais d’inscription sont payables en deux fois.'],
    ['Article 14', 'Mémoire', 'Le mémoire de fin d’études est encadré par un enseignant. Il est déposé en version numérique au moins quinze jours avant la soutenance.'],
  ];
  const DM = DOC.map((d) => mots(d.join(' '))), DF = {}; DM.forEach((d) => new Set(d).forEach((w) => { DF[w] = (DF[w] || 0) + 1; }));
  const vec = (ws) => { const v = {}; ws.forEach((w) => { v[w] = (v[w] || 0) + 1; }); Object.keys(v).forEach((w) => { v[w] *= Math.log(1 + DOC.length / (DF[w] || .5)); }); return v; };
  const cosi = (a, b) => { let s = 0, x = 0, y = 0; for (const w in a) { x += a[w] ** 2; s += a[w] * (b[w] || 0); } for (const w in b) y += b[w] ** 2; return x && y ? s / Math.sqrt(x * y) : 0; };
  const DV = DM.map(vec), QEX = ['Combien d’absences avant de perdre l’examen ?', 'Quelle est la durée du stage ?', 'Combien de jours avant la soutenance déposer le mémoire ?', 'Où se trouve la cantine ?'];
  P.alinea = (root, opt = {}) => {
    const ph = (t) => t.split(/(?<=\.)\s+/);
    root.innerHTML = `<div class="al"><div class="al__doc" tabindex="0" aria-label="Règlement des études, document d’exemple"><div class="al__page"><strong>Règlement des études</strong><span>Document d’exemple</span>${DOC.map((d, i) => `<section data-a="${i}"><h4>${d[0]}. ${d[1]}</h4><p>${ph(d[2]).map((s) => `<span>${s}</span>`).join(' ')}</p></section>`).join('')}</div></div>
      <div class="al__q"><b class="al__logo">Alinéa</b><form><label>Posez votre question au document<input maxlength="140"></label><button type="submit">Demander</button></form><div class="al__ex">${QEX.map((q) => `<button type="button">${q}</button>`).join('')}</div><div class="al__r" role="status"></div></div></div>`;
    const { $, $$ } = outils(root), inp = $('input'), doc = $('.al__doc');
    const demande = (q) => { inp.value = q; const v = vec(mots(q)), S = DV.map((d, i) => [i, cosi(v, d)]).sort((a, b) => b[1] - a[1]), [i, s] = S[0]; $$('.al__page .lu').forEach((e) => e.classList.remove('lu'));
      if (s < .06) { $('.al__r').innerHTML = '<p class="al__non">Le document ne répond pas à cette question.</p><p>Alinéa ne devine pas. Reformulez, ou adressez-vous au secrétariat.</p>'; return; }
      const phr = ph(DOC[i][2]), k = phr.map((p, j) => [j, cosi(v, vec(mots(p)))]).sort((a, b) => b[1] - a[1])[0][0], art = $(`[data-a="${i}"]`), sp = art.querySelectorAll('p span')[k]; void sp.offsetWidth; sp.classList.add('lu');
      doc.scrollTo({ top: art.offsetTop - doc.clientHeight / 2 + art.offsetHeight / 2, behavior: calme ? 'auto' : 'smooth' });
      $('.al__r').innerHTML = `<blockquote>${phr[k]}</blockquote><p><b>${DOC[i][0]}, ${DOC[i][1].toLowerCase()}</b><br>Proximité avec la question : ${Math.round(s * 100)}\u00a0%${S[1][1] > .1 ? `. Voir aussi ${DOC[S[1][0]][0].toLowerCase()}.` : '.'}</p>`; };
    $('form').addEventListener('submit', (e) => { e.preventDefault(); if (inp.value.trim()) demande(inp.value); }); $$('.al__ex button').forEach((b, i) => b.addEventListener('click', () => demande(QEX[i])));
    demande(QEX[0]); let n = 0; return () => demande(QEX[++n % 4]);
  };

  window.PRODUITS = P;
})();
