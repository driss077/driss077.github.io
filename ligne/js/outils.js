export const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const C = { terrain: '#1F35E0', nuit: '#0B1240', jaune: '#FFD60A', blanc: '#FFFFFF', alerte: '#FF5A45' };
export const vir = (v, d = 1) => v.toFixed(d).replace('.', ',').replace('-', '−');
export const nb = (v) => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f');
export const pc = (v, d = 0) => vir(v * 100, d) + '\u00a0%';
export const jour = (d, o = { day: 'numeric', month: 'long', year: 'numeric' }) => new Date(d + 'T12:00').toLocaleDateString('fr-FR', o);
export const borne = (v, a, b) => Math.max(a, Math.min(b, v));
let minuteur; export const annonce = (t) => { const e = $('.annonce'); e.textContent = t; e.classList.add('on'); clearTimeout(minuteur); minuteur = setTimeout(() => e.classList.remove('on'), 2600); };

/* ---------- lecture d'un match (format décrit dans code/5_app.py) ---------- */
const cache = new Map();
export function litMatch(tete) {
  if (!cache.has(tete.id)) cache.set(tete.id, (async () => {
    const [b, d] = await Promise.all([fetch(`matchs/${tete.id}.bin`), fetch(`matchs/${tete.id}.json`)]); if (!b.ok || !d.ok) throw new Error('match introuvable');
    const brut = new Int16Array(await new Response(b.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()), D = await d.json(), n = tete.n;
    const col = (k) => { const s = brut.subarray(k * n, (k + 1) * n), o = new Int16Array(n); let a = 0; for (let i = 0; i < n; i++) { a = (a + s[i]) << 16 >> 16; o[i] = a; } return o; }; let k = 0; const pos = Array.from({ length: 46 }, () => col(k++));
    const M = { ...tete, ...D, pos, image: col(k++), att: col(k++), vus: [col(k++), col(k++)], ligne: [col(k++), col(k++), col(k++), col(k++)], recul: col(k++), espace: col(k++), hauteur: col(k++), risque: col(k++), qui: Array.from({ length: 22 }, () => col(k++)) };
    const tic = (im) => { let a = 0, z = n - 1; while (a < z) { const m = (a + z) >> 1; if (M.image[m] * 5 < im) a = m + 1; else z = m; } return a; };
    M.tirs = D.tirs.map((t) => ({ ...t, i: tic(t.im) })); M.buts = D.buts.map((t) => ({ ...t, i: tic(t.im) }));
    // minutes de jeu : la seconde période repart à 45
    const [p1, p2] = tete.periodes; M.min = (i) => { const im = M.image[i] * 5; return im < p2[0] ? (im - p1[0]) / 600 : 45 + (im - p2[0]) / 600; };
    M.fin1 = (p1[1] - p1[0]) / 600; M.fin2 = (p2[1] - p2[0]) / 600; M.per = (i) => (M.image[i] * 5 < p2[0] ? 0 : 1);
    M.horloge = (i) => { const m = Math.max(0, M.min(i)), b = M.per(i) ? 90 : 45, s = Math.floor((m % 1) * 60); return m >= b ? `${b}+${Math.floor(m - b) + 1}’` : `${String(Math.floor(m)).padStart(2, '0')}:${String(s).padStart(2, '0')}`; };
    return M;
  })().catch((e) => { cache.delete(tete.id); throw e; }));
  return cache.get(tete.id);
}
const VIDE = -9999, suite = (M, a, b) => a >= 0 && b < M.n && M.image[b] - M.image[a] === b - a;
const cr = (p0, p1, p2, p3, u) => .5 * (2 * p1 + (p2 - p0) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u * u + (3 * p1 - p0 - 3 * p2 + p3) * u * u * u);
/** Position de l'objet k (0-21 joueurs, 22 ballon) à l'instant t, en mètres. */
export function place(M, k, t) {
  const i = borne(Math.floor(t), 0, M.n - 1), u = t - i, X = M.pos[k * 2], Y = M.pos[k * 2 + 1]; if (X[i] === VIDE) return null;
  const lie = (j) => suite(M, Math.min(i, j), Math.max(i, j)) && X[j] !== VIDE && (k === 22 || M.qui[k][j] === M.qui[k][i]);
  if (!u || !lie(i + 1)) return [X[i] / 10, Y[i] / 10];
  const a = lie(i - 1) ? i - 1 : i, d = lie(i + 2) ? i + 2 : i + 1; return [cr(X[a], X[i], X[i + 1], X[d], u) / 10, cr(Y[a], Y[i], Y[i + 1], Y[d], u) / 10];
}
export const continu = suite;

/* ---------- le modèle, recalculé dans le navigateur ---------- */
export function risque(mod, x) {
  let z = mod.constante, c = 0;
  mod.splines.forEach((s, v) => {
    const t = s.t, k = 2, n = s.c.length, val = borne(x[v], t[k], t[n]); let j = k; while (j < n - 1 && val >= t[j + 1]) j++;
    const N = new Float64Array(n + k + 1); N[j] = 1; for (let d = 1; d <= k; d++) for (let i = j - d; i <= j; i++) { const a = t[i + d] - t[i], b = t[i + d + 1] - t[i + 1]; N[i] = (a ? (val - t[i]) / a * N[i] : 0) + (b ? (t[i + d + 1] - val) / b * N[i + 1] : 0); }
    const m = s.c[0].length; for (let q = 0; q < m; q++) { let f = 0; for (let i = j - k; i <= j; i++) f += N[i] * s.c[i][q]; z += mod.coef[c] * (f - mod.moyenne[c]) / mod.echelle[c]; c++; }
  });
  return 1 / (1 + Math.exp(-z));
}
