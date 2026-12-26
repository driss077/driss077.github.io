/* Le simulateur : on déplace la défense et le ballon, le modèle répond. Mêmes calculs que code/ligne.py. */
import { $, $$, C, borne, calme, pc, risque, vir } from './outils.js';
import { Terrain } from './terrain.js';

const BUT = 52.5, SITU = {
  haut: ['Ligne haute', { d: [[14, -15], [16, -5], [16, 6], [14, 16]], b: [2, 4], r: -.5, v: 1 }],
  bas: ['Bloc bas', { d: [[37, -11], [39.5, -4], [39.5, 4], [37, 11]], b: [26, -8], r: .3, v: 1 }],
  contre: ['Contre-attaque', { d: [[26, -13], [28, -4], [27, 6], [23, 16]], b: [13, 2], r: 5.5, v: 7 }],
  aile: ['Ballon sur l’aile', { d: [[36, -4], [39, 3], [39, 10], [36, 19]], b: [33, 28], r: 1.5, v: 2 }],
};
export function mesures({ d, b, r, v }) {
  const xs = d.map((p) => p[0]), der = Math.max(...xs), li = d.filter((p) => p[0] >= der - 14), y = li.map((p) => p[1]).sort((a, c) => a - c), ec = y.slice(1).map((c, i) => c - y[i]), dx = BUT - b[0], X = li.map((p) => p[0]);
  return { x: [Math.hypot(dx, b[1]), Math.abs(b[1]), b[0], Math.abs(Math.atan2(7.32 * dx, dx * dx + b[1] * b[1] - 3.66 ** 2)), v, .2, r, ec.length ? Math.max(...ec) : 0, y[y.length - 1] - y[0], BUT - der, der - Math.min(...X)], devant: X.reduce((s, c) => s + c, 0) / X.length - b[0], li };
}
export function ecranSimulateur(racine, D) {
  const mod = D.modele, MOY = D.resultats.taux; let S = structuredClone(SITU.haut[1]), prise = null, sel = 'haut', anim = 0;
  racine.innerHTML = `<section class="page simu"><div class="tete-p"><h1>Et si la ligne était ailleurs&nbsp;?</h1><p>Déplacez les quatre défenseurs et le ballon. Le modèle, entraîné sur les vingt matchs, estime le risque de tir dans les dix secondes.</p></div>
    <div class="si-g"><div><div class="puces" role="group" aria-label="Situation de départ">${Object.entries(SITU).map(([k, [n]]) => `<button type="button" class="puce" data-s="${k}">${n}</button>`).join('')}</div><div class="plaque"><canvas aria-label="Terrain : quatre défenseurs et le ballon, à déplacer"></canvas></div><div class="points sr"></div></div>
    <div class="si-r"><p class="si-t">Risque de tir</p><p class="si-v" aria-live="polite"></p><p class="si-n"></p>
      <label>Vitesse de recul de la ligne<output data-o="r"></output><input type="range" data-k="r" min="-2.8" max="5.7" step=".1"></label><label>Vitesse du ballon vers le but<output data-o="v"></output><input type="range" data-k="v" min="-6" max="12" step=".5"></label>
      <figure class="graphe"><figcaption>Même placement, autre vitesse de recul</figcaption><div class="courbe"></div></figure></div></div>
    <p class="aide bas">Le modèle décrit ce qui s’est passé dans vingt matchs. Il ne dit pas qu’une défense réelle ferait mieux en se plaçant ainsi : les attaquants, eux aussi, s’adapteraient.</p></section>`;
  const cv = $('canvas', racine), T = new Terrain(cv, { de: -8, vertical: true, hauteurMax: () => (innerWidth < 640 ? 520 : Math.max(420, innerHeight - 330)), marge: 3 });
  const calcule = (s) => { const m = mesures(s); return { m, p: m.devant > 0 && s.b[0] > 0 ? risque(mod, m.x) : null }; };
  function dessine() {
    T.fond(); const x = T.x, li = [...calcule(S).m.li].sort((a, b) => a[1] - b[1]); if (S.r > .3 || S.r < -.3) { T.trace([...li, ...[...li].reverse().map(([a, b]) => [a - S.r, b])], true); x.fillStyle = S.r > 0 ? 'rgba(255,214,10,.3)' : 'rgba(255,255,255,.2)'; x.fill(); }
    T.relie(li); S.d.forEach((p, i) => T.joueur(p, [2, 4, 5, 3][i], { dom: false, ligne: li.includes(p), r: T.r * 1.35 })); T.ecarts(li);
    if (Math.abs(S.v) > .4) { const [a, b] = [S.b, [S.b[0] + S.v, S.b[1]]]; T.trace([a, b]); x.strokeStyle = '#fff'; x.lineWidth = 2.5; x.stroke(); } const r = T.r; T.r = r * 1.5; T.ballon(S.b); T.r = r;
  }
  function courbe(p) {
    const w = $('.courbe', racine).clientWidth || 420, h = 180, X = (v) => 8 + (v + 2.8) / 8.5 * (w - 16), pts = Array.from({ length: 41 }, (_, i) => { const r = -2.8 + i * 8.5 / 40; return [r, calcule({ ...S, r }).p]; }); if (pts[0][1] == null) { $('.courbe', racine).innerHTML = '<p class="aide">Pas de courbe : le ballon a franchi la ligne ou se trouve dans l’autre moitié.</p>'; return; }
    const max = Math.max(.1, ...pts.map((q) => q[1])) * 1.12, Y = (v) => h - 26 - v / max * (h - 40), c = pts.map((q) => `${X(q[0]).toFixed(1)},${Y(q[1]).toFixed(1)}`).join(' ');
    $('.courbe', racine).innerHTML = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Le risque passe de ${pc(pts[0][1])} quand la ligne remonte à ${pc(pts[40][1])} quand elle recule vite"><line class="axe" x1="0" x2="${w}" y1="${h - 26}" y2="${h - 26}"/><polyline points="${c}" fill="none" stroke="${C.terrain}" stroke-width="3" stroke-linejoin="round"/><circle cx="${X(S.r)}" cy="${Y(p)}" r="8" fill="${C.jaune}" stroke="${C.nuit}" stroke-width="2.5"/><text class="ax" x="8" y="${h - 6}">remonte</text><text class="ax" x="${w - 8}" y="${h - 6}" text-anchor="end">recule vite</text></svg>`;
  }
  function maj() {
    const { m, p } = calcule(S), v = $('.si-v', racine), n = $('.si-n', racine), hors = m.x.some((c, i) => i !== 5 && (c < mod.bornes[i][0] - 1e-6 || c > mod.bornes[i][1] + 1e-6)); v.textContent = p == null ? 'Hors calcul' : pc(p); v.classList.toggle('mot', p == null);
    n.textContent = p == null ? (S.b[0] <= 0 ? 'Le modèle ne connaît que la moitié de terrain défendue.' : 'Le ballon a franchi la ligne : il est trop tard pour prévenir.') : hors ? 'Placement très rare dans les vingt matchs : à prendre avec prudence.' : p > .23 ? 'Parmi les situations les plus dangereuses des vingt matchs.' : `${p > MOY + .02 ? 'Au-dessus' : p < MOY - .02 ? 'Au-dessous' : 'Tout près'} de la moyenne, qui est de ${pc(MOY)}.`;
    for (const k of ['r', 'v']) { $(`[data-k=${k}]`, racine).value = S[k]; $(`[data-o=${k}]`, racine).textContent = vir(S[k]) + ' m/s'; } $$('[data-s]', racine).forEach((b) => b.setAttribute('aria-pressed', b.dataset.s === sel)); dessine(); courbe(p);
  }
  const pose = (o, a, b) => { const B = o === S.b; o[0] = borne(a, B ? -6 : 2, 51.5); o[1] = borne(b, -33, 33); sel = ''; maj(); };
  const sous = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }, pres = (e) => { const [a, b] = sous(e); let m = 34, o = null; [S.b, ...S.d].forEach((q) => { const [c, d] = T.pt(...q), l = Math.hypot(a - c, b - d); if (l < m) { m = l; o = q; } }); return o; };
  cv.addEventListener('pointerdown', (e) => { prise = pres(e); if (prise) { cancelAnimationFrame(anim); cv.setPointerCapture(e.pointerId); cv.classList.add('tient'); } }); cv.addEventListener('pointermove', (e) => { if (prise) pose(prise, ...T.inv(...sous(e))); else cv.style.cursor = pres(e) ? 'grab' : ''; }); ['pointerup', 'pointercancel'].forEach((n) => cv.addEventListener(n, () => { prise = null; cv.classList.remove('tient'); })); cv.addEventListener('touchstart', (e) => { if (pres(e.touches[0])) e.preventDefault(); }, { passive: false });
  // au clavier : un bouton par objet, déplacé avec les flèches
  $('.points', racine).innerHTML = ['Ballon', 'Défenseur 1', 'Défenseur 2', 'Défenseur 3', 'Défenseur 4'].map((n, i) => `<button type="button" data-i="${i}">${n}, déplacer avec les flèches</button>`).join('');
  $('.points', racine).addEventListener('keydown', (e) => { const o = [S.b, ...S.d][+e.target.dataset.i], m = { ArrowUp: [1, 0], ArrowDown: [-1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key]; if (!o || !m) return; e.preventDefault(); pose(o, o[0] + m[0], o[1] + m[1]); });
  $$('input[type=range]', racine).forEach((i) => i.addEventListener('input', () => { cancelAnimationFrame(anim); S[i.dataset.k] = +i.value; sel = ''; maj(); }));
  $('.puces', racine).addEventListener('click', (e) => { const b = e.target.closest('[data-s]'); if (!b) return; sel = b.dataset.s; const a = structuredClone(S), z = structuredClone(SITU[sel][1]), t0 = performance.now(), m = (p, q, u) => p + (q - p) * u; cancelAnimationFrame(anim);
    const pas = (n) => { const l = calme ? 1 : Math.min(1, Math.max(0, n - t0) / 500), u = 1 - (1 - l) ** 3; S = { d: a.d.map((p, i) => [m(p[0], z.d[i][0], u), m(p[1], z.d[i][1], u)]), b: [m(a.b[0], z.b[0], u), m(a.b[1], z.b[1], u)], r: m(a.r, z.r, u), v: m(a.v, z.v, u) }; maj(); if (l < 1) anim = requestAnimationFrame(pas); }; anim = requestAnimationFrame(pas); });
  T.surTaille = dessine; maj(); let fini = false; document.fonts.ready.then(() => { if (!fini) dessine(); });
  return () => { fini = true; cancelAnimationFrame(anim); T.fin(); };
}
