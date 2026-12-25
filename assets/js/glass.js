/* Le signe iD en volume dans le pied de page : tourne lentement seul, se fait tourner au glisser, avec inertie.
   Chargé seulement à l'approche du pied de page. */
import { logo as volume, reflets, lumieres } from './signe3d.js';
const host = document.querySelector('[data-glass]');
if (host) {
  const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); start().catch((e) => console.warn(e)); } }, { rootMargin: '600px' });
  io.observe(host);
}
async function start() {
  const THREE = await import('./vendor/three.module.min.js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(2, devicePixelRatio)); renderer.outputColorSpace = THREE.SRGBColorSpace; host.prepend(renderer.domElement);
  const scene = new THREE.Scene(); scene.environment = reflets(THREE, renderer); lumieres(THREE, scene);
  const camera = new THREE.PerspectiveCamera(26, 1, 10, 6000); camera.position.z = 1720;
  const logo = volume(THREE); scene.add(logo);
  const size = () => { const r = host.getBoundingClientRect(); renderer.setSize(r.width, r.width, false); };
  size(); addEventListener('resize', size);
  const repos = reduce ? 0 : .0025; let yaw = -.45, vel = repos, drag = null, visible = true;
  host.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: yaw }; host.setPointerCapture(e.pointerId); });
  host.addEventListener('pointermove', (e) => { if (!drag) return; const ny = drag.y + (e.clientX - drag.x) * .008; vel = ny - yaw; yaw = ny; });
  const up = () => { drag = null; }; host.addEventListener('pointerup', up); host.addEventListener('pointercancel', up);
  new IntersectionObserver((es) => { visible = es[0].isIntersecting; }).observe(host);
  (function frame() { requestAnimationFrame(frame); if (!visible) return; if (!drag) { vel += (repos - vel) * .03; yaw += vel; } logo.rotation.y = yaw; renderer.render(scene, camera); })();
}
