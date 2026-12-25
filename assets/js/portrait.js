/* Portrait recomposé en nuage de points : chaque pixel de la photo devient un point de données.
   Les points arrivent dispersés et se rassemblent quand la section entre à l'écran (piloté par le défilement),
   le relief vient de la luminosité ; la souris fait légèrement tourner le visage. */
const host = document.getElementById('portrait3d');
if (host) {
  const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); start().catch(() => host.classList.add('no3d')); } }, { rootMargin: '800px' });
  io.observe(host);
}
async function start() {
  const THREE = await import('./vendor/three.module.min.js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const img = new Image(); img.src = 'assets/img/photos/points.png'; await img.decode();
  const W = img.naturalWidth, H = img.naturalHeight;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d'); g.drawImage(img, 0, 0);
  const d = g.getImageData(0, 0, W, H).data;
  const step = innerWidth < 860 ? 2 : 1, S = 4.2;
  const to = [], from = [], col = [], rnd = [];
  for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step) {
    const i = (y * W + x) * 4; if (d[i + 3] < 128) continue;
    const r = d[i] / 255, gg = d[i + 1] / 255, b = d[i + 2] / 255, l = .3 * r + .59 * gg + .11 * b;
    to.push((x - W / 2) * S, -(y - H / 2) * S, l * 120 - 40);
    const a = Math.random() * Math.PI * 2, rr = 500 + Math.random() * 900;
    from.push(Math.cos(a) * rr * 1.4, (Math.random() - .5) * 1400, Math.sin(a) * rr - 300);
    // duotone de la marque : encre, rouge, crème, selon la luminosité
    const k = Math.min(1, l * 1.5), q = k < .36 ? k / .36 : (k - .36) / .64, A = k < .36 ? [.12, .07, .05] : [.85, .25, .16], Z = k < .36 ? [.85, .25, .16] : [.96, .94, .88];
    col.push(...A.map((v, j) => v + (Z[j] - v) * q)); rnd.push(Math.random());
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(to, 3));
  geo.setAttribute('aFrom', new THREE.Float32BufferAttribute(from, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  geo.setAttribute('aR', new THREE.Float32BufferAttribute(rnd, 1));
  const dpr = Math.min(2, devicePixelRatio);
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uT: { value: reduce ? 1 : 0 }, uSize: { value: (step === 1 ? 5.2 : 8) * dpr }, uTime: { value: 0 } },
    vertexShader: `attribute vec3 aFrom; attribute float aR; varying vec3 vC; varying float vA; uniform float uT, uSize, uTime;
      void main(){ float t = clamp((uT - aR * .35) / .65, 0., 1.); t = t * t * (3. - 2. * t);
        vec3 p = mix(aFrom, position, t); p.z += sin(uTime * 1.3 + aR * 40.) * 6. * t;
        vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv;
        gl_PointSize = uSize * (900. / -mv.z); vC = color; vA = .35 + .65 * t; }`,
    fragmentShader: `varying vec3 vC; varying float vA; void main(){ vec2 c = gl_PointCoord - .5; float r = dot(c, c); if (r > .25) discard; gl_FragColor = vec4(vC, vA * (1. - r * 3.2)); }`,
    vertexColors: true,
  });
  const pts = new THREE.Points(geo, mat);
  const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true });
  renderer.setPixelRatio(dpr); host.prepend(renderer.domElement); host.classList.add('on');
  const scene = new THREE.Scene(); scene.add(pts);
  const cam = new THREE.PerspectiveCamera(32, 1, 10, 8000); cam.position.set(0, 0, 2300);
  const size = () => { const w = host.clientWidth, h = host.clientHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.position.z = w / h < .8 ? 2600 : 2200; cam.updateProjectionMatrix(); };
  size(); addEventListener('resize', size);
  let mx = 0, my = 0, rx = 0, ry = 0, vis = true, t = reduce ? 1 : 0;
  host.addEventListener('pointermove', (e) => { const r = host.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width - .5; my = (e.clientY - r.top) / r.height - .5; });
  host.addEventListener('pointerleave', () => { mx = my = 0; });
  new IntersectionObserver((es) => { vis = es[0].isIntersecting; }).observe(host);
  const sec = host.closest('section') || host;
  function frame(now) {
    requestAnimationFrame(frame); if (!vis) return;
    const r = sec.getBoundingClientRect(), vh = innerHeight;
    const target = reduce ? 1 : Math.min(1, Math.max(0, (vh - r.top) / (vh * .95)));
    t += (target - t) * .08; mat.uniforms.uT.value = t; mat.uniforms.uTime.value = now / 1000;
    rx += (my * .25 - rx) * .06; ry += (mx * .45 - ry) * .06;
    pts.rotation.set(rx, ry + (1 - t) * .6, 0);
    renderer.render(scene, cam);
  }
  requestAnimationFrame(frame);
}
