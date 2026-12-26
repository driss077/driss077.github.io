/* Le terrain : tout ce qui se dessine vu de dessus. L'équipe à domicile attaque vers la droite (vers le haut sur téléphone). */
import { C, place, continu, borne } from './outils.js';

export class Terrain {
  constructor(cv, { L = 105, l = 68, de = null, vertical = null, hauteurMax = 9999, marge = 4 } = {}) { Object.assign(this, { cv, L, l, de: de ?? -L / 2, vertical, hauteurMax, marge }); this.x = cv.getContext('2d'); this.taille(); this.ro = new ResizeObserver(() => { const w = cv.parentElement.clientWidth; if (w && w !== this.vuW) { this.taille(); this.surTaille?.(); } }); this.ro.observe(cv.parentElement); }
  taille() {
    const w = this.vuW = this.cv.parentElement.clientWidth, d = Math.min(2, devicePixelRatio || 1), m = this.marge, long = this.L / 2 - this.de + m * 2, large = this.l + m * 2; this.vert = this.vertical ?? w < 640;
    const hm = typeof this.hauteurMax === 'function' ? this.hauteurMax() : this.hauteurMax; this.e = this.vert ? Math.min(w / large, hm / long) : Math.min(w / long, hm / large); this.W = w; this.H = Math.round((this.vert ? long : large) * this.e);
    this.cv.style.height = this.H + 'px'; this.cv.width = w * d; this.cv.height = this.H * d; this.x.setTransform(d, 0, 0, d, 0, 0); this.r = borne(this.e * 1.25, this.vert ? 7.5 : 8, 15); this.cx = (this.de + this.L / 2) / 2;
  }
  pt(a, b) { return this.vert ? [this.W / 2 + b * this.e, this.H / 2 - (a - this.cx) * this.e] : [this.W / 2 + (a - this.cx) * this.e, this.H / 2 + b * this.e]; }
  inv(px, py) { return this.vert ? [this.cx - (py - this.H / 2) / this.e, (px - this.W / 2) / this.e] : [this.cx + (px - this.W / 2) / this.e, (py - this.H / 2) / this.e]; }
  trace(pts, ferme) { this.x.beginPath(); pts.forEach((p) => this.x.lineTo(...this.pt(...p))); if (ferme) this.x.closePath(); }
  fond() {
    const x = this.x, L = this.L / 2, l = this.l / 2, a0 = this.de; x.clearRect(0, 0, this.W, this.H);
    x.fillStyle = 'rgba(255,255,255,.045)'; for (let k = 0; k < 10; k += 2) { const a = Math.max(a0, -L + this.L / 10 * k), b = -L + this.L / 10 * (k + 1); if (b > a) { this.trace([[a, -l], [b, -l], [b, l], [a, l]], true); x.fill(); } }
    x.strokeStyle = 'rgba(255,255,255,.62)'; x.lineWidth = 1.6; x.lineJoin = 'round'; const t = (p) => { this.trace(p); x.stroke(); }, arc = (c, r, a, b) => t(Array.from({ length: 41 }, (_, i) => { const k = a + (b - a) * i / 40; return [c + Math.cos(k) * r, Math.sin(k) * r]; }));
    const k = Math.acos(5.5 / 9.15); if (a0 <= -L) { t([[-L, -l], [L, -l], [L, l], [-L, l], [-L, -l]]); arc(0, 9.15, 0, 6.2832); t([[0, -l], [0, l]]); arc(-L + 11, 9.15, -k, k); } else { t([[a0, -l], [L, -l], [L, l], [a0, l]]); if (a0 <= 0) { arc(0, 9.15, -Math.PI / 2, Math.PI / 2); t([[0, -l], [0, l]]); } }
    for (const s of a0 <= -L ? [1, -1] : [1]) for (const [p, w] of [[16.5, 20.16], [5.5, 9.16]]) t([[s * L, -w], [s * (L - p), -w], [s * (L - p), w], [s * L, w]]); arc(L - 11, 9.15, Math.PI - k, Math.PI + k);
    x.strokeStyle = '#fff'; x.lineWidth = 5; for (const s of a0 <= -L ? [1, -1] : [1]) t([[s * (L + .6), -3.66], [s * (L + .6), 3.66]]);
  }
  joueur(p, num, { dom, ligne, estime, r = this.r }) {
    const x = this.x, [a, b] = this.pt(...p), nuit = dom ? C.blanc : C.nuit; x.globalAlpha = estime ? .5 : 1; if (ligne) { x.beginPath(); x.arc(a, b, r + 3.5, 0, 6.2832); x.fillStyle = C.jaune; x.fill(); }
    x.beginPath(); x.arc(a, b, r, 0, 6.2832); x.fillStyle = nuit; x.fill(); if (num != null) { x.fillStyle = dom ? C.nuit : C.blanc; x.font = `700 ${Math.round(r * 1.12)}px Archivo`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(num, a, b + .7); } x.globalAlpha = 1;
  }
  relie(pts) { const x = this.x; this.trace(pts); x.strokeStyle = C.jaune; x.lineWidth = 4; x.stroke(); }
  ecarts(pts) { const x = this.x; x.font = `700 ${this.vert ? 12 : 14}px Archivo`; x.textAlign = 'center'; x.textBaseline = 'middle'; for (let i = 0; i < pts.length - 1; i++) { const [p, q] = [pts[i], pts[i + 1]], m = Math.abs(q[1] - p[1]); if (m * this.e < this.r * 2 + 40) continue; const s = Math.round(m) + '\u00a0m', [a, b] = this.pt((p[0] + q[0]) / 2, (p[1] + q[1]) / 2), w = x.measureText(s).width + 12; x.fillStyle = C.jaune; x.beginPath(); x.roundRect(a - w / 2, b - 10, w, 20, 4); x.fill(); x.fillStyle = C.nuit; x.fillText(s, a, b + 1); } }
  ballon(p) { const x = this.x, [a, b] = this.pt(...p); x.beginPath(); x.arc(a, b, Math.max(5, this.r * .52), 0, 6.2832); x.fillStyle = C.alerte; x.fill(); x.lineWidth = 2; x.strokeStyle = '#fff'; x.stroke(); }

  /** Une image du match M à l'instant t (en demi-secondes). */
  match(M, t, { numeros = true, ecarts = true, cede = true } = {}) {
    this.fond(); const x = this.x, i = borne(Math.floor(t), 0, M.n - 1), P = Array.from({ length: 23 }, (_, k) => place(M, k, t)), li = M.ligne.map((c) => c[i]).filter((k) => k >= 0 && P[k]), pts = li.map((k) => P[k]);
    if (cede && li.length > 1 && continu(M, i - 2, i) && M.recul[i] > 5) { const av = li.map((k) => place(M, k, t - 2) || P[k]); this.trace([...pts, ...av.reverse()], true); x.fillStyle = 'rgba(255,214,10,.3)'; x.fill(); }
    if (P[22]) { x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineWidth = 2; x.beginPath(); for (let u = Math.max(0, t - 3); u <= t; u += .25) { const j = Math.floor(u); if (!continu(M, j, i)) continue; const p = place(M, 22, u); if (p) x.lineTo(...this.pt(...p)); } x.lineTo(...this.pt(...P[22])); x.stroke(); }
    if (li.length > 1) this.relie(pts);
    for (let k = 0; k < 22; k++) if (P[k] && !li.includes(k)) this.joueur(P[k], numeros ? M.joueurs[M.qui[k][i]][0] : null, { dom: k < 11, estime: !(M.vus[k < 11 ? 0 : 1][i] >> (k % 11) & 1) });
    li.forEach((k) => this.joueur(P[k], numeros ? M.joueurs[M.qui[k][i]][0] : null, { dom: k < 11, ligne: true, estime: !(M.vus[k < 11 ? 0 : 1][i] >> (k % 11) & 1) }));
    if (ecarts) this.ecarts(pts); if (P[22]) this.ballon(P[22]);
  }
  fin() { this.ro.disconnect(); }
}
