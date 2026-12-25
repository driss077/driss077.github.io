/* Ambiance « lampe torche » : l'accueil reste dans le noir, le curseur éclaire (sur tactile, la lumière dérive seule). */
(function () {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stage = document.querySelector('.film__stage');
  if (stage) {
    let tx = innerWidth * .62, ty = innerHeight * .42, x = tx, y = ty, ptr = false, raf = 0;
    addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; ptr = true; tx = e.clientX; ty = e.clientY; if (!raf) raf = requestAnimationFrame(loop); }, { passive: true });
    const set = () => { stage.style.setProperty('--x', x.toFixed(1) + 'px'); stage.style.setProperty('--y', y.toFixed(1) + 'px'); };
    function loop(now) {
      raf = 0;
      if (!ptr && !reduce) { tx = innerWidth * (.55 + Math.sin(now / 2600) * .28); ty = innerHeight * (.38 + Math.cos(now / 3300) * .16); }
      x += (tx - x) * .12; y += (ty - y) * .12; set();
      if (!ptr && !reduce || Math.abs(tx - x) + Math.abs(ty - y) > .5) raf = requestAnimationFrame(loop);
    }
    set(); if (!reduce) raf = requestAnimationFrame(loop);
  }
})();

/* Place du logo dans l'accueil, partagée par l'ouverture et la 3D (e : échelle ; m… : écran étroit) */
window.CADRE = { x: .42, y: (z) => 331 * z - 175, e: 1.16, mx: .04, my: 330 };

/* Ouverture : l'étoile s'allume, le trait part, la tige se pose, le nom monte. Le logo rejoint ensuite sa place exacte dans l'accueil, où la version 3D prend le relais.
   Un clic ou une touche passe l'ouverture ; un lien direct vers un projet ou une section aussi. */
(function () {
  'use strict';
  const o = document.getElementById('ouv'), H = document.documentElement; if (!o) return;
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (calme || (location.hash && location.hash !== '#film') || scrollY > innerHeight * .5) { o.remove(); H.classList.add('logo-pose'); return; }
  H.classList.add('is-loading');
  const debut = performance.now(), signe = o.querySelector('svg'), nom = o.querySelector('.ouv__nom'); let parti = false, pret3d = H.classList.contains('ready3d');
  const fin = (doux) => { if (parti) return; parti = true; H.classList.remove('is-loading'); 
    const t = 'cubic-bezier(.7,0,.15,1)', f = (e, k, d, x = {}) => e.animate(k, { duration: d, easing: t, fill: 'forwards', ...x });
    if (!doux || !H.classList.contains('ready3d')) { H.classList.add('logo-pose'); f(o, [{ opacity: 1 }, { opacity: 0 }], 450).onfinish = () => o.remove(); return; }
    // même calcul de cadrage que hero3d.js
    const w = innerWidth, h = innerHeight, D = Math.tan(Math.PI / 12) * 3000, demi = D * w / h, etroit = w / h < .9, px = h / 2 / D, ech = (etroit ? Math.min(.66, demi / 600) : Math.min(1.06, demi / 1230)) * CADRE.e * px;
    const cx = w / 2 + (etroit ? CADRE.mx * demi : demi * CADRE.x) * px, cy = h / 2 - (etroit ? CADRE.my : CADRE.y(ech / px)) * px, r = signe.getBoundingClientRect(), z = 660 * ech / r.height;
    f(nom, [{ opacity: 1 }, { opacity: 0 }], 260); o.classList.add('part');
    signe.animate([{ transform: 'none' }, { transform: `translate(${cx - r.left - r.width / 2}px, ${cy - r.top - r.height / 2}px) scale(${z * .965}, ${z})` }], { duration: 1050, easing: t, fill: 'forwards' });
    setTimeout(() => H.classList.add('logo-pose'), 960);
    signe.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, delay: 1000, fill: 'forwards' }).onfinish = () => o.remove(); };
  const essai = () => { if (pret3d) setTimeout(() => fin(true), Math.max(0, 2550 - (performance.now() - debut))); };
  addEventListener('ready3d', () => { pret3d = true; essai(); }); essai();
  setTimeout(() => fin(true), 7000); // la page reste utilisable même si la 3D ne démarre pas
  o.addEventListener('click', () => fin(false)); addEventListener('keydown', () => fin(false), { once: true });
})();

/* Parallaxe de la photo de méthode, boutons légèrement attirés par le curseur */
(function () {
  'use strict';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const im = document.querySelector('[data-par]');
  if (im) { const upd = () => { const r = im.parentElement.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; im.style.transform = `translate3d(0,${((r.top + r.height / 2 - innerHeight / 2) * -.12).toFixed(1)}px,0) scale(1.04)`; }; addEventListener('scroll', upd, { passive: true }); upd(); }
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) document.querySelectorAll('.btn').forEach((b) => {
    b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px, ${(e.clientY - r.top - r.height / 2) * .28}px)`; });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; }); });
})();
