/* Film 3D en temps réel : le signe iD (une étoile, un trait, une tige) se dissout en grains de données au fil du défilement.
   0 signe · 1 flux · 2 schéma en étoile · 3 graphique · 4 fenêtre d'application où le signe se redessine.
   Le défilement seul fait avancer la scène. Mouvement réduit : pas de tracé ni de rotation automatique. */
import { clamp, ease, back, mix, axe, prof, tete, rangee, RAYON, trait, tige, etoile, coupe, reflets, lumieres, laque } from './signe3d.js';
import { creerDesert } from './desert.js';
const film = document.getElementById('film');
const stage = film && film.querySelector('.film__stage');
if (stage) start().catch((e) => { console.warn(e); stage.classList.add('no3d'); document.documentElement.classList.add('sans3d'); });

async function start() {
  const THREE = await import('./vendor/three.module.min.js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  let qualite = 1; const finesse = () => Math.max(.75, Math.min(innerWidth < 860 ? 1.75 : 2, devicePixelRatio, Math.sqrt(3.7e6 / (innerWidth * innerHeight))) * qualite); // définition plafonnée, puis ajustée à la machine
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.domElement.className = 'film__gl';
  stage.prepend(renderer.domElement);
  const T = (h) => new THREE.Color(h), NOIR = T('#0E0B09'), ROUGE = T('#D9402A'), CLAIR = T('#F07A62'), CRAIE = T('#EEEADC'), DOUX = T('#B8A98C');
  const scene = new THREE.Scene(), fondCouleur = NOIR.clone(); renderer.setClearColor(0, 0);
  scene.environment = reflets(THREE, renderer); lumieres(THREE, scene);
  const cam = new THREE.PerspectiveCamera(30, 1, 10, 9000); cam.position.z = 3000;
  const place = new THREE.Group(), pivot = new THREE.Group(); scene.add(place); place.add(pivot);
  const geo = trait(THREE), entier = laque(THREE, CRAIE), coupee = laque(THREE, CRAIE, { alphaMap: coupe(THREE), alphaTest: .5 }), corps = new THREE.Mesh(geo, entier);
  const geoT = tige(THREE), pied = new THREE.Mesh(geoT, laque(THREE, CRAIE)), astre = new THREE.Mesh(etoile(THREE), laque(THREE, '#E4492F')); pivot.add(corps, pied, astre);

  const desert = creerDesert(THREE, renderer, { mobile: innerWidth < 860, calme: reduce }), logoMat = [entier, coupee, pied.material, astre.material]; logoMat.forEach((m) => { m.transparent = true; });

  // ---- grains : quatre formations, une par chapitre ----
  const NB = innerWidth < 860 ? 1100 : 2300, G = 20;
  let graine = 7; const al = () => { graine = (graine * 16807) % 2147483647; return graine / 2147483647; };
  const cran = (v) => Math.round(v / G) * G;
  const boite = (cx, cy, cz, w, h, d) => { // point sur les faces d'une boîte, calé sur une grille
    const p = [(al() - .5) * w, (al() - .5) * h, (al() - .5) * d], f = Math.floor(al() * 3); p[f] = (al() < .5 ? -.5 : .5) * [w, h, d][f];
    return [cx + cran(p[0]), cy + cran(p[1]), cz + cran(p[2])];
  };
  const SAT = [0, 1, 2, 3, 4].map((i) => { const a = Math.PI / 2 + i * Math.PI * 2 / 5; return [Math.cos(a) * 350, Math.sin(a) * 330, i % 2 ? 90 : -90]; });
  const BARRES = [180, 300, 240, 440, 640], SOL = -330;
  const RU = .74, TI = .78; // ordre d'écriture : le trait jusqu'à RU, la tige à partir de TI
  const grains = Array.from({ length: NB }, (_, i) => {
    const p = al(), a = axe(p), k = (al() * 2 - 1) * .9, z = (al() * 2 - 1) * prof(a[2]) * Math.sqrt(1 - k * k) * .9, u = al();
    const rang = Math.floor(al() * 17) - 8, q = { p, r: al(), signe: [a[0] + a[3] * a[2] * k, a[1] + a[4] * a[2] * k, z], rang: rang * 44, desordre: (al() - .5) * 150, x: al(), v: .7 + .5 * al(), z: (al() - .5) * 260, c: [] };
    if (u < .36) { q.etoile = boite(0, 0, 0, 200, 200, 200); q.c[2] = CRAIE; }
    else if (u < .82) { const s = SAT[i % 5]; q.etoile = boite(...s, 120, 120, 120); q.c[2] = CLAIR; }
    else { const s = SAT[i % 5], l = mix(.3, .82, al()); q.etoile = s.map((v) => v * l); q.c[2] = ROUGE; q.fin = 1; }
    if (i % 7 < 2) { const k = al(), g = rangee(k), l = .1 + .8 * al(); q.p = mix(TI, 1, k); q.signe = [mix(g[0][0], g[1][0], l), g[0][1], (al() - .5) * 24]; } else q.p = p * RU;
    let b = al() * 1800, n = 0; while (b > BARRES[n]) b -= BARRES[n++];
    q.barre = boite((n - 2) * 178, SOL + BARRES[n] / 2, 0, 116, BARRES[n], 116); q.c[3] = n === 4 ? CRAIE : DOUX;
    const W = 480, H = 440, e = al() * 5600, ep = (Math.floor(al() * 2)) * G;
    q.fen = cran(e) < 1920 ? [cran(e / 2 - W), H - ep, 0] : e < 2880 ? [cran(e - 1920 - W), -H + ep, 0] : e < 3760 ? [-W + ep, cran(e - 2880 - H), 0] : e < 4640 ? [W - ep, cran(e - 3760 - H), 0] : [cran(e - 4640 - W), H - 90, 0];
    if (i % 26 === 0) q.fen = [-W + 60 + (i / 26 % 3) * 40, H - 45 + (al() < .5 ? 0 : G / 2), 0];
    q.c[4] = i % 26 === 0 ? CRAIE : CLAIR;
    return q;
  });
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .6, envMapIntensity: .7 });
  const inst = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat, NB); inst.frustumCulled = false; pivot.add(inst);
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), pos = new THREE.Vector3(), ech = new THREE.Vector3(), col = new THREE.Color(), col2 = new THREE.Color();
  for (let i = 0; i < NB; i++) inst.setColorAt(i, CRAIE);
  const pas = (u, a, b, r) => ease((u - a - r * (b - a) * .4) / ((b - a) * .6));

  function dessin(u, intro, now) {
    // l'étoile s'allume, le trait en part, la tige se pose ; effacé vers le chapitre 1, réécrit dans la fenêtre
    const efface = clamp((u - .5) / .6), refait = clamp((u - 4.04) / .4), q = u < 2 ? Math.min(clamp((intro - .14) / .8), 1 - efface) : refait;
    const a = q >= RU ? 1 : efface > 0 && u < 2 ? q / RU : ease(q / RU), b = q >= 1 ? 1 : ease((q - TI) / (1 - TI));
    corps.visible = a > .004; if (corps.visible) geo.userData.tracer(a);
    pied.visible = b > .01; geoT.userData.tracer(b); corps.material = pied.visible ? coupee : entier;
    // l'étoile suit chaque chapitre, puis rentre à sa place
    let e = [tete[0], tete[1], 0, 1];
    const etapes = [[1.0, 1.3, [430, 0, 0, .62]], [1.85, 2.3, [0, 0, 150, 1.25]], [2.85, 3.35, [356, SOL + 640 + 120, 0, .8]], [3.8, 4.1, e]];
    let tour = 0; for (const [d, f, c] of etapes) { const k = ease((u - d) / (f - d)); if (k > 0) { e = e.map((v, j) => mix(v, c[j], k)); tour += k; } }
    const nait = u < .4 ? back(intro / .16) : 1, bat = u < .5 && intro > .93 && intro < 1 ? Math.sin((intro - .93) / .07 * Math.PI) * .14 : 0;
    astre.position.set(e[0], e[1], e[2] + 14); astre.scale.setScalar(Math.max(.001, e[3] * nait * (1 + bat))); astre.rotation.z = -tour * Math.PI / 2 - (1 - ease(intro / .24)) * 1.6;

    inst.visible = efface > 0;
    if (!inst.visible) return;
    for (let i = 0; i < NB; i++) {
      const g = grains[i], lib = u < 2 ? ease((g.p - (1 - efface) + .02) / .16 - g.r * .25) : 1;
      if (lib <= 0) { M.makeScale(0, 0, 0); inst.setMatrixAt(i, M); continue; }
      const e = (g.x + now / 9000 * g.v) % 1, propre = ease((e - .3) / .35); // à gauche en désordre, à droite rangé
      let x = mix(-560, 560, e), y = g.rang + g.desordre * (1 - propre), z = g.z * (1 - propre), s = 13 * Math.min(1, Math.sin(Math.PI * e) * 4), l = mix(3.4, 1.6, propre);
      col.copy(ROUGE).lerp(CLAIR, clamp(e * 2.4)).lerp(CRAIE, propre);
      const vers = (k, c, t, teinte) => { if (k <= 0) return; const arc = Math.sin(Math.PI * k) * 130 * (g.r - .5); x = mix(x, c[0], k) + arc; y = mix(y, c[1], k) + arc; z = mix(z, c[2], k); s = mix(s, t, k); l = mix(l, 1, k); col.lerp(teinte, k); };
      if (lib < 1) { x = mix(g.signe[0], x, lib); y = mix(g.signe[1], y, lib); z = mix(g.signe[2], z, lib); s = mix(12, s, lib); l = mix(1, l, lib); col2.copy(CRAIE).lerp(col, lib); col.copy(col2); }
      vers(pas(u, 1.8, 2.35, g.r), g.etoile, g.fin ? 7 : 16, g.c[2]);
      vers(pas(u, 2.8, 3.35, g.r), g.barre, 16, g.c[3]);
      vers(pas(u, 3.75, 4.3, g.r), g.fen, 15, g.c[4]);
      pos.set(x, y, z); ech.set(s * l, s, s); M.compose(pos, Q, ech); inst.setMatrixAt(i, M); inst.setColorAt(i, col);
    }
    inst.instanceMatrix.needsUpdate = true; inst.instanceColor.needsUpdate = true;
  }

  // ---- cadrage, couleur de fond ----
  const bands = [...film.querySelectorAll('[data-scrub-band]')];
  const FOND = [0, 0, 0, 0, 0]; // 1 = aplat rouge, 0 = encre
  const YAW = [-.32, -.18, .5, -.42, -.16];
  // la page recouvre le dernier écran du film : le dernier chapitre se termine avant
  function progress() {
    const vh = innerHeight;
    for (let k = bands.length - 1; k >= 0; k--) { const r = bands[k].getBoundingClientRect(); if (r.top <= 0) return Math.min(bands.length, k + Math.min(1, -r.top / Math.max(1, r.height - vh * (k === bands.length - 1 ? 2 : .4)))); }
    return 0;
  }
  const entre = (T, u) => { const i = Math.min(4, Math.floor(u)), k = i < 4 ? ease((u - i - .82) / .18) : 0; return mix(T[i], T[Math.min(4, i + 1)], k); };
  let w = 0, h = 0, etroit = false, demi = 1, taille = 1, film3 = 1;
  const size = () => {
    w = stage.clientWidth; h = stage.clientHeight; etroit = w / h < .9;
    renderer.setPixelRatio(finesse()); renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
    const H = Math.tan(cam.fov * Math.PI / 360) * 3000; demi = H * cam.aspect; taille = etroit ? Math.min(.54, demi / 690) : Math.min(1.06, demi / 1230); film3 = etroit ? Math.min(.74, demi / 500) : taille;
    desert.taille(w, h);
  };
  size(); addEventListener('resize', size);
  let visible = true, cu = null, mx = 0, my = 0, rx = 0, ry = 0, last = performance.now(), fondNom = '', jourNom = false;
  new IntersectionObserver((es) => { visible = es[0].isIntersecting; }).observe(film);
  if (!reduce) addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
  const heros = film.querySelector('.hero'), geste = (e) => { if (cu !== null && cu > .3 || !document.documentElement.classList.contains('logo-pose')) return; const b = stage.getBoundingClientRect(); desert.pointe((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2, performance.now()); };
  if (heros) { heros.addEventListener('pointermove', geste, { passive: true }); heros.addEventListener('pointerdown', (e) => { desert.leve(); geste(e); }, { passive: true }); heros.addEventListener('pointerleave', () => desert.leve()); }
  // si les images arrivent trop lentement, on baisse la définition ; si cela n'aide pas, on la rend
  let nb = 0, somme = 0, avant = 0, fige = reduce;
  const regler = (ms) => {
    if (fige || ms > 600 || document.hidden) return; somme += ms; if (++nb < 8 || somme < 1400) return; const moy = somme / nb; nb = somme = 0;
    if (avant && moy > avant * .88) { qualite = Math.min(1, qualite / .72); fige = true; size(); return; }
    if (moy < 23 || qualite < .5) { fige = moy < 23 && !!avant; avant = 0; return; }
    avant = moy; qualite *= .72; size();
  };
  function frame(now) {
    requestAnimationFrame(frame);
    if (visible && cu !== null && cu < .3 && document.documentElement.classList.contains('logo-pose')) regler(now - last); else nb = somme = 0;
    const dt = Math.min(64, now - last); last = now;
    if (!visible) return;
    const cible = progress(); cu = cu === null || reduce ? cible : cu + (cible - cu) * (1 - Math.pow(.86, dt / 16.67));
    if (Math.abs(cible - cu) < .0005) cu = cible;
    const f = entre(FOND, cu); fondCouleur.copy(NOIR).lerp(ROUGE, f);
    const nom = f > .5 ? 'rouge' : 'encre'; if (nom !== fondNom) { fondNom = nom; document.documentElement.dataset.fond = nom; }
    film.style.setProperty('--fond', fondCouleur.getStyle());
    const hero = 1 - ease((cu - .5) / .5), z = mix(film3, taille * CADRE.e, hero);
    place.scale.setScalar(z); place.position.set(etroit ? CADRE.mx * demi * hero : demi * mix(.54, CADRE.x, hero), etroit ? mix(290, CADRE.my, hero) : mix(20, CADRE.y(taille * CADRE.e), hero), 0);
    film.style.setProperty('--hero', hero.toFixed(3));
    rx += (my * .12 - rx) * .05; ry += (mx * .22 - ry) * .05;
    const respire = reduce ? 0 : Math.sin(now / 2600) * .1;
    pivot.rotation.set(rx + (cu > 1.5 && cu < 3.6 ? .16 * Math.min(1, (cu - 1.5) * 2) * Math.min(1, (3.6 - cu) * 4) : 0), entre(YAW, cu) + ry + respire, 0);
    dessin(cu, 1, reduce ? 0 : now); // l'ouverture a déjà écrit le signe : il arrive entier
    // le désert d'abord ; à la nuit tombée, le logo du film prend le relais au même endroit
    const op = ease((cu - .34) / .1), J = cu < .53 ? desert.image(now, dt, { cu, yaw: pivot.rotation.y, rx: pivot.rotation.x, part: document.documentElement.classList.contains('logo-pose') }) : 0;
    const clair = J > .62; if (clair !== jourNom) { jourNom = clair; document.documentElement.classList.toggle('jour', clair); }
    if (op > 0) { logoMat.forEach((m) => { m.opacity = op; m.alphaTest = m === coupee ? .5 * op : 0; }); renderer.autoClear = cu >= .53; if (cu < .53) renderer.clearDepth(); renderer.render(scene, cam); renderer.autoClear = true; }
  }
  requestAnimationFrame(frame); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  stage.classList.add('has3d'); document.documentElement.classList.add('desert-ok');
  document.documentElement.classList.add('ready3d'); dispatchEvent(new Event('ready3d'));
}
