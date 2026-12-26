/* Accueil : une séquence de l'application « La ligne », rejouée en boucle. Les données (ligne/donnees.js) ne sont chargées qu'à l'approche. */
(function () {
  'use strict';
  const cv = document.querySelector('.lig__vue canvas'); if (!cv) return;
  const x = cv.getContext('2d'), calme = matchMedia('(prefers-reduced-motion: reduce)').matches, JAUNE = '#FFD60A', NUIT = '#0B1240';
  let S = null, W = 0, H = 0, e = 1, t = 0, vu = false, id = 0, avant = 0;
  const pt = (a, b) => [W / 2 + b * e, (S.longueur / 2 + 3 - a) * e], trait = (l) => { x.beginPath(); l.forEach((p) => x.lineTo(...pt(...p))); x.stroke(); };
  function dessine() {
    if (!S || !W) return; const n = S.images.length - 1, u = Math.min(n, t), i = Math.floor(u), k = u - i, A = S.images[i], B = S.images[Math.min(n, i + 1)], mix = (a, b) => a && b ? a.map((v, j) => v + (b[j] - v) * k) : a || b, P = A.p.map((p, j) => mix(p, B.p[j])), L = S.longueur / 2, l = S.largeur / 2, li = A.l || [], r = Math.max(5.5, e * .85);
    x.clearRect(0, 0, W, H); x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 1.5; trait([[-L, -l], [L, -l], [L, l], [-L, l]]); trait([[0, -l], [0, l]]); trait([[L, -20.16], [L - 16.5, -20.16], [L - 16.5, 20.16], [L, 20.16]]); trait([[L, -9.16], [L - 5.5, -9.16], [L - 5.5, 9.16], [L, 9.16]]);
    x.beginPath(); x.arc(...pt(0, 0), 9.15 * e, 0, 6.2832); x.stroke(); x.strokeStyle = '#fff'; x.lineWidth = 4; trait([[L + .3, -3.66], [L + .3, 3.66]]);
    if (li.length > 1) { const O = S.images[Math.max(0, i - 10)]; x.fillStyle = 'rgba(255,214,10,.28)'; x.beginPath(); li.forEach((j) => x.lineTo(...pt(...P[j]))); [...li].reverse().forEach((j) => x.lineTo(...pt(...(O.p[j] || P[j])))); x.fill(); x.strokeStyle = JAUNE; x.lineWidth = 4; trait(li.map((j) => P[j])); }
    P.forEach((p, j) => { if (!p) return; const a = S.attaquant[j]; x.beginPath(); x.arc(...pt(...p), r, 0, 6.2832); x.fillStyle = a ? '#fff' : NUIT; x.strokeStyle = li.includes(j) ? JAUNE : a ? '#fff' : NUIT; x.lineWidth = 3; x.fill(); x.stroke(); });
    const b = mix(A.b, B.b); if (b) { x.beginPath(); x.arc(...pt(b[0], b[1]), 5, 0, 6.2832); x.fillStyle = '#FF5A45'; x.strokeStyle = '#fff'; x.lineWidth = 2; x.fill(); x.stroke(); }
  }
  const taille = () => { const d = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; if (!S) return; cv.width = W * d; cv.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); e = W / (S.largeur + 5); dessine(); };
  const image = (n) => { id = 0; if (!vu || !S) return; t += Math.max(0, Math.min(60, n - avant)) / 1000 * 8; avant = n; if (t > S.images.length + 12) t = 0; dessine(); id = requestAnimationFrame(image); };
  const part = () => { if (vu && S && !calme && !id) { avant = performance.now(); id = requestAnimationFrame(image); } };
  new IntersectionObserver((q, o) => { if (!q[0].isIntersecting) return; o.disconnect(); const s = document.createElement('script'); s.src = 'ligne/donnees.js'; s.onload = () => { S = window.LIGNE.sequences[0]; if (calme) t = 75; taille(); part(); }; document.head.append(s); }, { rootMargin: '900px' }).observe(cv);
  new IntersectionObserver((q) => { vu = q[0].isIntersecting; part(); }).observe(cv); new ResizeObserver(taille).observe(cv);
})();
