/* Défilement lissé (Lenis, copie locale) et ancres en douceur. Désactivé en mouvement réduit. */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !window.Lenis || !window.gsap) return;
  const lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
  if (window.ScrollTrigger) lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const id = a.getAttribute('href'); const el = id.length > 1 && document.querySelector(id); if (!el) return;
    e.preventDefault(); lenis.scrollTo(el, { duration: 1.6, offset: id === '#film' ? 0 : -20 });
  });
  window.LENIS = lenis;
})();
