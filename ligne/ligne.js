/* La ligne : rejeu des séquences (canvas) et graphiques (SVG). Les chiffres viennent de donnees.js, écrit par code/4_exporter.py. */
(function () {
  'use strict';
  const D = window.LIGNE, R = D.resultats, M = R.mesures, Q = D.resume, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const vir = (v, d = 1) => v.toFixed(d).replace('.', ',').replace('-', '−'), nb = (v) => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f'), pc = (v, d = 0) => vir(v * 100, d) + '\u00a0%';

  /* ---------- les chiffres du texte ---------- */
  const pm = M.recul.par_match, gagne = pm.filter(([a, b]) => b > a).length, r5 = M.recul.cinq;
  const N = { bas: pc(r5.taux[0]), haut: pc(r5.taux[4]), matchs: gagne === pm.length ? 'Vingt matchs sur vingt.' : `${gagne} matchs sur ${pm.length}.`, place: vir(M.recul.attaque_placee.rapport), auc0: Math.round(R.modele.ballon * 100), auc1: Math.round(R.modele.complet * 100),
    images: nb(Q.images), tirs: Q.tirs, buts: Q.buts, ctrl: nb(Q.controle_n), ecart: Math.round(Q.controle_ecart_median * 100) + '\u00a0centimètres', secondes: nb(R.n) };
  $$('[data-n]').forEach((e) => { e.textContent = N[e.dataset.n]; });

  /* ---------- le rejeu ---------- */
  const zone = $('#rejeu'), cv = $('canvas', zone), x = cv.getContext('2d'), bt = $('.lire', zone), cur = $('input', zone), tps = $('.temps', zone), ong = $('.onglets', zone);
  const V = { recul: $('[data-v="recul"]'), espace: $('[data-v="espace"]'), risque: $('[data-v="risque"]') }, ROUGE = '#E4492F', CREME = '#EEEADC';
  let S = D.sequences[0], t = 0, joue = false, avant = 0, W = 0, H = 0, vert = false, ech = 1, xmin = -52.5, visible = true, pause = 0, vu = -1;
  ong.innerHTML = D.sequences.map((s, i) => `<button type="button" aria-pressed="${!i}">${s.titre}</button>`).join('');
  const pas = [...ong.children];
  function taille() {
    const d = Math.min(2, devicePixelRatio || 1), l = cv.parentElement.clientWidth, L = S.longueur, B = S.largeur + 6; vert = l < 700;
    // on ne montre que la partie du terrain où se joue la séquence
    const bas = Math.min(...S.images.map((i) => (i.b ? i.b[0] : 99))); xmin = vert ? Math.max(-L / 2 - 2, Math.min(-6, bas - 5)) : Math.max(-L / 2 - 3, Math.min(-12, bas - 9)); const long = L / 2 + 4 - xmin;
    if (vert) { W = l; ech = W / B; H = long * ech; } else { W = l; ech = Math.min(W / long, Math.max(560, innerHeight * .8) / B); H = B * ech; }
    cv.style.height = H + 'px'; cv.width = W * d; cv.height = H * d; x.setTransform(d, 0, 0, d, 0, 0);
  }
  const pt = (a, b) => vert ? [W / 2 - b * ech * -1, (S.longueur / 2 + 4 - a) * ech] : [W - (S.longueur / 2 + 2 - a) * ech, H / 2 + b * ech];
  const seg = (a, b, c, d) => { const p = pt(a, b), q = pt(c, d); x.moveTo(...p); x.lineTo(...q); };
  function lignes() {
    const L = S.longueur / 2, l = S.largeur / 2; x.strokeStyle = 'rgba(238,234,220,.26)'; x.lineWidth = 1.5; x.beginPath();
    [[-L, -l, L, -l], [-L, l, L, l], [-L, -l, -L, l], [L, -l, L, l], [0, -l, 0, l]].forEach((s) => seg(...s));
    for (const c of [1, -1]) { for (const [p, w] of [[16.5, 20.16], [5.5, 9.16]]) { seg(c * L, -w, c * (L - p), -w); seg(c * (L - p), -w, c * (L - p), w); seg(c * (L - p), w, c * L, w); } }
    x.stroke(); const arc = (cx, r, a, b) => { x.beginPath(); for (let i = 0; i <= 48; i++) { const k = a + (b - a) * i / 48; x.lineTo(...pt(cx + Math.cos(k) * r, Math.sin(k) * r)); } x.stroke(); };
    arc(0, 9.15, 0, 6.2832); const a = Math.acos(5.5 / 9.15); arc(L - 11, 9.15, Math.PI - a, Math.PI + a); arc(-L + 11, 9.15, -a, a);
    x.strokeStyle = CREME; x.lineWidth = 4; x.beginPath(); seg(L + .4, -3.66, L + .4, 3.66); x.stroke();
  }
  const mix = (a, b, k) => a && b ? [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k] : a || b;
  function dessine() {
    const n = S.images.length - 1, i = Math.min(n, Math.floor(t)), k = t - i, A = S.images[i], B = S.images[Math.min(n, i + 1)], pos = A.p.map((p, j) => mix(p, B.p[j], k)), rj = Math.max(vert ? 8.5 : 10, Math.min(15, ech * 1.12)), li = A.l || [];
    x.clearRect(0, 0, W, H); lignes();
    // la ligne une seconde plus tôt, et le terrain cédé
    const O = S.images[Math.max(0, i - 10)];
    if (li.length > 1 && i >= 10) { const p = li.map((j) => pos[j]), q = li.map((j) => O.p[j] || pos[j]); x.beginPath(); p.forEach((c) => x.lineTo(...pt(...c))); [...q].reverse().forEach((c) => x.lineTo(...pt(...c))); x.closePath(); x.fillStyle = 'rgba(228,73,47,.24)'; x.fill(); }
    // traîne du ballon
    if (A.b) { x.strokeStyle = 'rgba(255,249,238,.5)'; x.lineWidth = 2; x.beginPath(); for (let j = Math.max(0, i - 12); j <= i; j++) if (S.images[j].b) x.lineTo(...pt(...S.images[j].b)); x.stroke(); }
    if (li.length > 1) { x.strokeStyle = ROUGE; x.lineWidth = 3; x.beginPath(); li.forEach((j) => x.lineTo(...pt(...pos[j]))); x.stroke(); }
    x.textAlign = 'center'; x.textBaseline = 'middle';
    pos.forEach((p, j) => { if (!p) return; const [a, b] = pt(...p), att = S.attaquant[j], deLigne = li.includes(j), ok = A.v[j] === '1';
      x.beginPath(); x.arc(a, b, rj, 0, 6.2832); x.setLineDash(ok ? [] : [3, 3]); x.lineWidth = 2; x.strokeStyle = att ? CREME : ROUGE; const plein = ok && (att || deLigne); x.fillStyle = plein ? (att ? CREME : ROUGE) : '#14110F'; x.fill(); x.stroke(); x.setLineDash([]);
      x.fillStyle = plein ? '#14110F' : CREME; x.font = `600 ${Math.round(rj * 1.08)}px "Instrument Sans"`; x.fillText(S.numero[j], a, b + .5); });
    // espaces en mètres
    x.font = `600 ${vert ? 13 : 15}px "Instrument Sans"`;
    for (let j = 0; j < li.length - 1; j++) { const p = pos[li[j]], q = pos[li[j + 1]], e = Math.abs(q[1] - p[1]); if (e * ech < rj * 2 + 38) continue; const [a, b] = pt((p[0] + q[0]) / 2, (p[1] + q[1]) / 2), s = Math.round(e) + '\u00a0m', w = x.measureText(s).width + 12; x.fillStyle = '#14110F'; x.fillRect(a - w / 2, b - 11, w, 22); x.fillStyle = CREME; x.fillText(s, a, b + 1); }
    const bal = mix(A.b, B.b, k); if (bal) { const [a, b] = pt(...bal), h = Math.min(6, (A.b[2] || 0)) * 1.1; x.beginPath(); x.arc(a, b - h, 5.5 + h * .3, 0, 6.2832); x.fillStyle = '#FFF'; x.fill(); x.lineWidth = 2.5; x.strokeStyle = '#14110F'; x.stroke(); }
    if (i !== vu) { vu = i; cur.value = i; cur.style.setProperty('--k', i / n * 100 + '%'); const reste = (n - i) / 10; tps.textContent = S.tireur ? (reste ? `tir dans ${vir(reste)} s` : S.but ? 'But' : 'Tir') : `${vir(i / 10)} s`;
      const m = A.m; V.recul.innerHTML = m ? `${vir(m[0])}<small>m/s</small>` : '–'; V.espace.innerHTML = m ? `${vir(m[1])}<small>m</small>` : '–';
      const derriere = A.r == null && m && A.b && li.length && A.b[0] > li.reduce((s, j) => s + A.p[j][0], 0) / li.length; V.risque.className = A.r == null ? 'mot' : ''; V.risque.textContent = A.r == null ? (derriere ? 'Trop tard : le ballon a franchi la ligne' : 'Pas de calcul à cet instant') : pc(A.r); }
  }
  const etat = () => { bt.textContent = joue ? 'Pause' : t >= S.images.length - 1 ? 'Rejouer' : 'Lecture'; bt.setAttribute('aria-label', bt.textContent); };
  function boucle(now) { if (!joue) return; const d = Math.max(0, Math.min(60, now - avant)); avant = now; if (visible) { t = Math.min(S.images.length - 1, t + d / 1000 * 10 * .8); dessine(); if (t >= S.images.length - 1) { joue = false; etat(); return; } } requestAnimationFrame(boucle); }
  const lance = () => { if (t >= S.images.length - 1) t = 0; joue = true; avant = performance.now(); etat(); requestAnimationFrame(boucle); };
  function choisit(i, go) { S = D.sequences[i]; t = 0; vu = -1; cur.max = S.images.length - 1; pas.forEach((b, j) => b.setAttribute('aria-pressed', j === i)); const d = new Date(S.date + 'T12:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
    $('.recit', zone).innerHTML = `<b>${S.attaque} attaque, ${S.defense} défend. ${d}, ${S.minute}<sup>e</sup> minute</b>${S.texte}`; taille(); dessine(); if (go) { joue = false; lance(); } else etat(); }
  pas.forEach((b, i) => b.addEventListener('click', () => choisit(i, !calme)));
  bt.addEventListener('click', () => { if (joue) { joue = false; etat(); } else lance(); });
  cur.addEventListener('input', () => { joue = false; t = +cur.value; dessine(); etat(); });
  let largeur = 0; new ResizeObserver(() => { if (cv.parentElement.clientWidth === largeur) return; largeur = cv.parentElement.clientWidth; taille(); dessine(); }).observe(cv.parentElement);
  new IntersectionObserver((e) => { visible = e[0].isIntersecting; }).observe(cv);
  choisit(0, false); if (calme) { t = 75; dessine(); } else setTimeout(() => { if (!joue && t === 0) lance(); }, 900);
  document.fonts.ready.then(() => dessine());

  /* ---------- graphiques ---------- */
  const svg = (w, h, s, l) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${l}">${s}</svg>`;
  const etroit = () => innerWidth < 700;
  const MES = { recul: ['Recul', 'Taux de tir selon la vitesse de recul de la ligne', 'm/s', 1, 'remonte', 'recule vite'], espace_max: ['Plus grand espace', 'Taux de tir selon le plus grand espace entre deux défenseurs', 'm', 0, 'serrés', 'écartés'], largeur: ['Largeur', 'Taux de tir selon la largeur de la ligne', 'm', 0, 'étroite', 'large'], alignement: ['Alignement', 'Taux de tir selon l’écart entre le défenseur le plus haut et le plus bas', 'm', 0, 'bien alignée', 'cassée'] };
  let mes = 'recul'; const gt = $('#g-taux');
  $('.onglets', gt).innerHTML = Object.entries(MES).map(([k, v]) => `<button type="button" data-m="${k}" aria-pressed="${k === mes}">${v[0]}</button>`).join('');
  function taux(neuf) {
    const c = M[mes].cinq, [, titre, u, d, g, h] = MES[mes], e = etroit(), w = e ? 350 : 680, ht = e ? 330 : 400, b0 = ht - 62, hm = b0 - 34, max = .22, l = w / 5, y = (v) => b0 - v / max * hm; $('figcaption', gt).textContent = titre;
    const lab = c.bornes.slice(0, 5).map((b, i) => i === 0 ? `< ${vir(c.bornes[1], d)}` : i === 4 ? `> ${vir(c.bornes[4], d)}` : e ? vir(c.bornes[i], d) + ' à ' + vir(c.bornes[i + 1], d) : `${vir(c.bornes[i], d)} à ${vir(c.bornes[i + 1], d)}`);
    if (neuf) $('.zone', gt).innerHTML = svg(w, ht, `<line class="axe" x1="0" x2="${w}" y1="${b0}" y2="${b0}"/>` + c.taux.map((_, i) => `<g><rect class="barre" rx="4" x="${l * i + l * .17}" width="${l * .66}"/><line class="err" x1="${l * (i + .5)}" x2="${l * (i + .5)}"/><text class="val" text-anchor="middle" x="${l * (i + .5)}"></text><text class="lb" text-anchor="middle" x="${l * (i + .5)}" y="${b0 + 24}"></text></g>`).join('') + `<line class="ref" x1="0" x2="${w}" y1="${y(R.taux)}" y2="${y(R.taux)}"/><text class="g" x="${l * .17}" y="${b0 + 52}"></text><text class="d" text-anchor="end" x="${w - l * .17}" y="${b0 + 52}"></text>`, titre);
    $$('g', gt).forEach((G, i) => { const v = c.taux[i], [a, b] = c.ic[i], r = $('rect', G); r.style.y = y(v) + 'px'; r.style.height = b0 - y(v) + 'px'; r.style.setProperty('--c', mes === 'recul' ? 'var(--rouge)' : '#8C8073'); const er = $('.err', G); er.setAttribute('y1', y(a)); er.setAttribute('y2', y(b)); const t = $('.val', G); t.textContent = pc(v); t.setAttribute('y', y(b) - 10); $('.lb', G).textContent = lab[i]; });
    $('.g', gt).textContent = '← ' + g; $('.d', gt).textContent = `${h}, ${u === 'm' ? 'mètres' : 'mètres par seconde'} →`; $('svg', gt).setAttribute('aria-label', `${titre} : ${c.taux.map((v, i) => `${lab[i]} ${u}, ${pc(v)}`).join(' ; ')}`);
  }
  gt.addEventListener('click', (e) => { const b = e.target.closest('[data-m]'); if (!b) return; mes = b.dataset.m; $$('[data-m]', gt).forEach((q) => q.setAttribute('aria-pressed', q === b)); taux(); });

  function matchs() {
    const e = etroit(), w = e ? 350 : 660, h = e ? 360 : 460, x0 = e ? 48 : 70, x1 = w - (e ? 62 : 90), b0 = h - 40, max = .27, y = (v) => b0 - v / max * (b0 - 14), moy = [M.recul.trois.taux[0], M.recul.trois.taux[2]];
    let s = [0, .1, .2].map((v) => `<line class="axe" x1="${x0}" x2="${x1}" y1="${y(v)}" y2="${y(v)}"/><text x="${x0 - 10}" y="${y(v) + 5}" text-anchor="end">${pc(v)}</text>`).join('');
    s += pm.map(([a, b]) => `<g><title>${pc(a, 1)} puis ${pc(b, 1)}</title><line x1="${x0}" x2="${x1}" y1="${y(a)}" y2="${y(b)}" stroke="#A0968A" stroke-opacity=".6" stroke-width="2"/><line x1="${x0}" x2="${x1}" y1="${y(a)}" y2="${y(b)}" stroke="transparent" stroke-width="12"/></g>`).join('');
    s += `<line x1="${x0}" x2="${x1}" y1="${y(moy[0])}" y2="${y(moy[1])}" stroke="var(--rouge)" stroke-width="4"/>` + [[x0, moy[0]], [x1, moy[1]]].map(([a, v]) => `<circle cx="${a}" cy="${y(v)}" r="6" fill="var(--rouge)" stroke="var(--fond)" stroke-width="2"/>`).join('') + `<text class="val" x="${x1 + 12}" y="${y(moy[1]) + 6}">${pc(moy[1])}</text><text class="val" x="${x0 + 14}" y="${y(moy[0]) + 24}">${pc(moy[0])}</text><text x="${x0}" y="${h - 8}">Recule le moins</text><text x="${x1}" y="${h - 8}" text-anchor="end">Recule le plus</text>`;
    $('#g-matchs .zone').innerHTML = svg(w, h, s, `Dans ${gagne} matchs sur ${pm.length}, le taux de tir est plus élevé quand la ligne recule. Moyenne : ${pc(moy[0])} contre ${pc(moy[1])}.`);
  }
  function ajout() {
    const A = R.modele.ajout, k = ['recul', 'largeur', 'espace_max', 'alignement'], w = 360, lh = 62, x0 = 26, sc = (w - x0 - 10) / 1.8, X = (v) => x0 + (v * 100 + .25) * sc; let s = `<line class="ref" x1="${X(0)}" x2="${X(0)}" y1="4" y2="${lh * 4}"/><text x="${X(0)}" y="${lh * 4 + 20}" text-anchor="middle">0</text><text x="${X(.01)}" y="${lh * 4 + 20}" text-anchor="middle">+1</text>`;
    k.forEach((m, i) => { const { gain, ic } = A[m], y = lh * i + 44, c = ic[0] > 0 ? 'var(--rouge)' : '#A0968A'; s += `<text x="${X(0) + 10}" y="${y - 18}" style="fill:var(--tx);font-weight:500">${MES[m][0]} <tspan style="fill:var(--tx2);font-weight:400">+${vir(gain * 100, 1)}</tspan></text><line x1="${X(ic[0])}" x2="${X(ic[1])}" y1="${y}" y2="${y}" stroke="${c}" stroke-width="3" stroke-linecap="round"/><circle cx="${X(gain)}" cy="${y}" r="6" fill="${c}" stroke="var(--fond)" stroke-width="2"/>`; });
    $('#g-ajout .zone').innerHTML = svg(w, lh * 4 + 28, s, k.map((m) => `${MES[m][0]} : +${vir(A[m].gain * 100, 1)} point`).join(' ; '));
  }
  function calib() {
    const w = 360, h = 276, x0 = 46, b0 = h - 28, m = .42, X = (v) => x0 + v / m * (w - x0 - 12), Y = (v) => b0 - v / m * (b0 - 8);
    let s = [0, .2, .4].map((v) => `<line class="axe" x1="${x0}" x2="${w - 12}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${x0 - 8}" y="${Y(v) + 5}" text-anchor="end">${pc(v)}</text><text x="${X(v)}" y="${h - 6}" text-anchor="middle">${v ? pc(v) : ''}</text>`).join('') + `<line class="ref" x1="${X(0)}" y1="${Y(0)}" x2="${X(m)}" y2="${Y(m)}"/>`;
    s += R.calibration.map(([a, b]) => `<circle cx="${X(a)}" cy="${Y(b)}" r="6" fill="var(--creme)" stroke="var(--fond)" stroke-width="2"><title>Annoncé ${pc(a, 1)}, observé ${pc(b, 1)}</title></circle>`).join('') + `<text x="${x0 + 10}" y="${Y(.4) + 22}">Tirs observés</text><text x="${w - 12}" y="${b0 - 10}" text-anchor="end">Risque annoncé</text>`;
    $('#g-calib .zone').innerHTML = svg(w, h, s, 'Risque annoncé contre tirs observés : ' + R.calibration.map(([a, b]) => `${pc(a)} annoncé, ${pc(b)} observé`).join(' ; '));
  }
  let et = null; const tout = () => { if (etroit() === et) return; et = etroit(); taux(true); matchs(); }; tout(); ajout(); calib(); addEventListener('resize', tout, { passive: true });
})();
