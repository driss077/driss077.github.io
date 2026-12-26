/* Partie « Études » de l'accueil : 19 231 grains pilotés par le défilement, puis cinq feuilles qui s'empilent. */
(function () {
  'use strict';
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches, E = window.ETUDES; if (!E) return;
  /* ---------- les feuilles ---------- */
  const pile = document.getElementById('pile'), F = E.filter((e) => e.id !== 'serere');
  pile.innerHTML = typo(F.map((e) => `<article class="et p-${e.id}"><div class="et__txt"><p class="et__type">${e.type}</p><h3 class="et__nom">${e.nom}</h3><p class="et__pitch">${e.pitch}</p><p class="et__res"><b>${e.res[0][0]}</b><span>${e.res[0][1]}</span></p><a class="et__voir" href="#projet-${e.id}">Lire l’étude</a></div><div class="et__vue"><div class="prod"></div></div></article>`).join(''));
  const arts = [...pile.children], gestes = new Map();
  const monte = (a) => { if (!gestes.has(a)) gestes.set(a, PRODUITS[F[arts.indexOf(a)].id](a.querySelector('.prod'))); return gestes.get(a); };
  const pres = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { chargePolices(); monte(e.target); pres.unobserve(e.target); } }), { rootMargin: '1200px' });
  const joue = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { monte(e.target.closest('.et'))(); joue.unobserve(e.target); } }), { threshold: .45 });
  arts.forEach((a) => { pres.observe(a); joue.observe(a.querySelector('.et__vue')); });
  // téléphone : chaque démo garde sa mise en page d'ordinateur (700 px), réduite à la largeur de la feuille
  const ajuste = () => arts.forEach((a) => { if (innerWidth > 860) { a.style.removeProperty('--s'); return; } const v = a.querySelector('.et__vue'); a.style.setProperty('--s', (v.clientWidth / 700).toFixed(4)); });
  ajuste(); addEventListener('resize', ajuste, { passive: true });

  /* ---------- les grains ---------- */
  const bloc = document.querySelector('.eta'), cv = bloc.querySelector('canvas'), pas = [...bloc.querySelectorAll('.eta__pas li')], x = cv.getContext('2d'), S = ETUDES_MOTIFS.SEG, N = S.length;
  pas.forEach((p) => { p.firstElementChild.textContent = typo(p.firstElementChild.textContent); });
  const COUL = ['#EEEADC', '#F07A62', '#D9402A', '#B89A78', '#8C7359', '#66543F'], NOM = ['Gardés', 'Doublons', 'Langue non confirmée', 'Silences', 'Trop courts', 'Vides'], NB = [13688, 2090, 2077, 753, 324, 299];
  const ordre = COUL.map((_, m) => { const l = []; for (let i = 0; i < N; i++) if ((S[i] & 7) === m) l.push(i); return l; });
  const A = new Float32Array(N * 2), B = new Float32Array(N * 2), C = new Float32Array(N * 2), R = new Float32Array(N), PH = new Float32Array(N); let g = 7; for (let i = 0; i < N; i++) { g = (g * 16807) % 2147483647; R[i] = g / 2147483647; }
  let W = 0, H = 0, gA = 2, gB = 2, gC = 2, etiq = [], cx = 0, cy = 0, rayon = 0, visible = false, id = 0, et = false;
  function place() {
    const d = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); et = W < 860;
    // onde sonore : une colonne par tranche du corpus, sa hauteur suit la longueur réelle des segments
    const p = et ? 3 : 4, cols = Math.floor(W / p), par = Math.ceil(N / cols), mil = H * (et ? .5 : .56), haut = H * (et ? .2 : .26);
    for (let c = 0; c < cols; c++) { let s = 0, n = 0; for (let i = c * par; i < Math.min(N, (c + 1) * par); i++) { s += S[i] >> 3; n++; } const m = n ? s / n / 31 : 0, a = haut * (.06 + Math.pow(m, 1.25) * 1.5) * (.5 + .5 * Math.abs(Math.sin(c * .13) * Math.cos(c * .047 + 1))); for (let k = 0; k < n; k++) { const i = c * par + k; A[i * 2] = c * p + 1; A[i * 2 + 1] = mil + (n > 1 ? k / (n - 1) * 2 - 1 : 0) * a; PH[i] = c * .09; } }
    gA = et ? 1.6 : 2.1;
    // colonnes : une par décision, l'aire vaut le nombre
    const x0 = et ? 20 : W * .06, L = W - x0 * 2, bas = H * (et ? .66 : .7), hm = H * (et ? .4 : .5), gap = L * (et ? .035 : .03), lb = (L - gap * 5) / 6, q = Math.sqrt(lb * hm / NB[0]), cb = Math.max(1, Math.floor(lb / q)), qx = lb / cb, qy = hm / Math.ceil(NB[0] / cb);
    etiq = []; ordre.forEach((l, m) => { const bx = x0 + m * (lb + gap); l.forEach((i, k) => { B[i * 2] = bx + (k % cb) * qx; B[i * 2 + 1] = bas - (Math.floor(k / cb) + 1) * qy; }); etiq.push([bx, bas, bas - Math.ceil(l.length / cb) * qy, lb]); }); gB = Math.max(1, Math.min(qx, qy) * .92);
    // anneau : les refus d'abord, dans le sens de l'horloge
    cx = et ? W / 2 : W * .67; cy = H * (et ? .42 : .52); rayon = Math.min(W * (et ? .42 : .25), H * (et ? .25 : .4)); const r0 = rayon * .62, tours = Math.round(Math.sqrt(N * (rayon - r0) / (Math.PI * (rayon + r0)))), suite = [1, 2, 3, 4, 5, 0].flatMap((m) => ordre[m]); let s = 0; const cap = []; for (let t = 0; t < tours; t++) { cap.push(r0 + (rayon - r0) * (t + .5) / tours); s += cap[t]; }
    const lieux = []; cap.forEach((r) => { const n = Math.round(N * r / s); for (let k = 0; k < n; k++) lieux.push([k / n, r]); }); while (lieux.length < N) lieux.push([lieux.length / N % 1, r0]); lieux.length = N; lieux.sort((a, b) => a[0] - b[0]);
    suite.forEach((i, k) => { const [a, r] = lieux[k], t = a * 6.283185 - 1.570796; C[i * 2] = cx + Math.cos(t) * r; C[i * 2 + 1] = cy + Math.sin(t) * r; }); gC = Math.max(1.1, (rayon - r0) / tours * .9);
  }
  const f = (v) => { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); }, txt = (s) => String(s).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0');
  let vu = -1;
  function dessine(now) {
    const r = bloc.getBoundingClientRect(), u = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - innerHeight))), t1 = f((u - .22) / .24), t2 = f((u - .66) / .2), e = u < .3 ? 0 : u < .68 ? 1 : u < .82 ? 3 : 2;
    if (e !== vu) { vu = e; pas.forEach((p, i) => { p.classList.toggle('on', i === e); p.inert = i !== e; }); bloc.dataset.e = e; }
    x.clearRect(0, 0, W, H); const o = calme ? 0 : now / 1000, gr = t2 > 0 ? gB + (gC - gB) * t2 : gA + (gB - gA) * t1;
    for (let m = 0; m < 6; m++) { x.fillStyle = COUL[m]; const l = ordre[m]; for (let k = 0; k < l.length; k++) { const i = l[k], j = i * 2; let px, py;
      if (t2 > 0) { const z = f(t2 * 1.6 - R[i] * .6); px = B[j] + (C[j] - B[j]) * z; py = B[j + 1] + (C[j + 1] - B[j + 1]) * z; }
      else { const y0 = H * (et ? .5 : .56), ay = y0 + (A[j + 1] - y0) * (.78 + .32 * Math.sin(o * 1.6 - PH[i]) ); if (t1 > 0) { const z = f(t1 * 1.7 - R[i] * .7); px = A[j] + (B[j] - A[j]) * z; py = ay + (B[j + 1] - ay) * z - Math.sin(z * 3.14159) * 60 * (R[i] - .3); } else { px = A[j]; py = ay; } }
      x.fillRect(px, py, gr, gr); } }
    const a = f(t1 * 6 - 5) * (1 - f(t2 * 5)); if (a > 0) { x.globalAlpha = a; etiq.forEach(([bx, b, h, lb], m) => { x.fillStyle = '#EEEADC'; x.textAlign = 'left'; x.font = `400 ${et ? 17 : 30}px "Instrument Serif"`; x.fillText(txt(NB[m]), bx, h - 12); if (!et) { x.font = '500 16px "Instrument Sans"'; x.fillStyle = '#B8AE9F'; x.fillText(NOM[m], bx, b + 28); } else { x.save(); x.translate(bx + lb / 2 + 5, b + 12); x.rotate(Math.PI / 2); x.font = '500 14px "Instrument Sans"'; x.fillStyle = '#B8AE9F'; x.fillText(NOM[m], 0, 0); x.restore(); } }); x.globalAlpha = 1; }
    const c = f(t2 * 5 - 4); if (c > 0) { x.globalAlpha = c; const t = .2 * 6.283185 - 1.570796; x.strokeStyle = '#EEEADC'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(cx + Math.cos(t) * rayon * .56, cy + Math.sin(t) * rayon * .56); x.lineTo(cx + Math.cos(t) * rayon * 1.1, cy + Math.sin(t) * rayon * 1.1); x.stroke(); x.fillStyle = '#EEEADC'; x.font = `500 ${et ? 14 : 16}px "Instrument Sans"`; x.textAlign = 'right'; x.fillText('Limite\u00a0: 20\u00a0%', Math.min(W - 16, cx + Math.cos(t) * rayon * 1.1 + (et ? 60 : 100)), cy + Math.sin(t) * rayon * 1.1 - (et ? 10 : 14)); x.textAlign = 'center'; x.font = `400 ${rayon * .34}px "Instrument Serif"`; x.fillText('28,8\u00a0%', cx, cy + rayon * .07); x.font = `500 ${et ? 14 : 17}px "Instrument Sans"`; x.fillStyle = '#F07A62'; x.fillText('écartés', cx, cy + rayon * .22); x.globalAlpha = 1; }
  }
  const image = (n) => { id = 0; if (!visible) return; dessine(n); id = requestAnimationFrame(image); };
  new ResizeObserver(() => { place(); if (!id) dessine(performance.now()); }).observe(cv);
  new IntersectionObserver((e) => { visible = e[0].isIntersecting; if (visible && !id) id = requestAnimationFrame(image); }).observe(bloc);
})();
