/* Six projets de Master. Les chiffres viennent des rapports, des bases et du code de chaque projet (etudes-data.js).
   Chaque fonction ajoutée à PRODUITS dessine l'expérience ; elle renvoie un geste joué une fois à l'arrivée. */
(function () {
  'use strict';
  const D = window.ETUDES_DATA, P = window.PRODUITS; if (!D || !P) return;
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const oct = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  const nb = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'), vir = (n, d = 1) => n.toFixed(d).replace('.', ',');
  const borne = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const lignes = (t, l) => `<table class="e-t"><thead><tr>${t.map((x) => `<th>${x}</th>`).join('')}</tr></thead><tbody>${l.map((r) => `<tr>${r.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const barres = (l) => `<div class="e-b">${l.map(([n, v, t]) => `<div><span>${n}</span><i><b style="width:${v}%"></b></i><em>${t}</em></div>`).join('')}</div>`;
  const presse = (l, a) => l.forEach((b) => b.setAttribute('aria-pressed', String(b === a)));
  // toile nette, redessinée quand sa taille change
  const toile = (cv, dessin) => { const x = cv.getContext('2d'); const t = () => { const r = cv.parentElement.getBoundingClientRect(), w = cv.clientWidth, h = cv.clientHeight, d = Math.min(2, devicePixelRatio || 1); if (!w || !r.width) return; cv.width = w * d; cv.height = h * d; x.setTransform(d, 0, 0, d, 0, 0); dessin(x, w, h); }; new ResizeObserver(t).observe(cv); return t; };
  const joue = (ms, pas, fin) => { if (calme) { pas(1); fin && fin(); return () => {}; } let t0 = performance.now(), id = 0, stop = false; const f = (n) => { if (stop) return; const k = borne((n - t0) / ms); pas(k); if (k < 1) id = requestAnimationFrame(f); else fin && fin(); }; id = requestAnimationFrame(f); return () => { stop = true; cancelAnimationFrame(id); }; };

  /* ================= SÉRÈRE : 19 231 segments ================= */
  const SEG = oct(D.serere), MOTIFS = [['Gardés', '#FCEBD0', 13688], ['Doublon', '#F2B544', 2090], ['Langue non confirmée', '#E5552F', 2077], ['Silence', '#B98A6A', 753], ['Trop court', '#93604A', 324], ['Vide', '#70422F', 299]];
  P.serere = (root) => {
    root.innerHTML = `<div class="se"><div class="se__top"><div><strong>Corpus Kallaama, sérère</strong><span>Un point par segment, dans l’ordre des fichiers</span></div><div class="se__f" role="group" aria-label="Motif">${['Tout', ...MOTIFS.map((m) => m[0])].map((m, i) => `<button type="button" aria-pressed="${!i}"${i ? ` style="--p:${MOTIFS[i - 1][1]}"` : ''}>${m}</button>`).join('')}</div></div>
      <canvas class="se__c" role="img" aria-label="19 231 points, colorés selon la décision du pipeline"></canvas><p class="se__i" aria-live="polite">19 231 segments. Survolez ou touchez un point.</p>
      <div class="se__bas"><label><span>Confiance demandée au détecteur de langue <output>0,7</output></span><input type="range" min="0" max="4" step="1" value="2"><b class="se__l"></b></label>
      <label><span>Limite de segments écartés <output>20 %</output></span><input type="range" min="10" max="40" step="1" value="20"><b class="se__p"></b></label></div></div>`;
    const $ = (s) => root.querySelector(s), bs = [...root.querySelectorAll('.se__f button')], cv = $('.se__c'), inf = $('.se__i'), [s1, s2] = root.querySelectorAll('input'), [o1, o2] = root.querySelectorAll('output');
    let vu = -1, col = 1, pas = 1, ligne = 1, sel = -1, k = 1;
    const peint = toile(cv, (x, w, h) => { pas = Math.sqrt(w * h / SEG.length); col = Math.floor(w / pas); ligne = h / Math.ceil(SEG.length / col); pas = w / col; x.clearRect(0, 0, w, h); const g = Math.max(1, Math.min(pas, ligne) * .74), n = Math.floor(SEG.length * k);
      MOTIFS.forEach((m, j) => { x.fillStyle = m[1]; x.globalAlpha = vu < 0 || vu === j ? 1 : .1; for (let i = 0; i < n; i++) if ((SEG[i] & 7) === j) x.fillRect((i % col) * pas, Math.floor(i / col) * ligne, g, g); });
      x.globalAlpha = 1; if (sel >= 0) { x.strokeStyle = '#fff'; x.lineWidth = 2; x.strokeRect((sel % col) * pas - 4, Math.floor(sel / col) * ligne - 4, g + 8, g + 8); } });
    const lit = (i) => { if (i < 0 || i >= SEG.length) return; sel = i; const m = SEG[i] & 7, l = (SEG[i] >> 3) * 16; inf.textContent = `Segment ${nb(i + 1)}. ${l ? `Entre ${l} et ${l + 15} caractères` : 'Moins de 16 caractères'}. ${m ? 'Écarté\u00a0: ' + MOTIFS[m][0].toLowerCase() : 'Gardé'}.`.replace('Entre 496 et 511', 'Plus de 495'); peint(); };
    cv.addEventListener('pointermove', (e) => { const r = cv.getBoundingClientRect(); lit(Math.floor((e.clientY - r.top) / ligne) * col + Math.min(col - 1, Math.floor((e.clientX - r.left) / pas))); });
    cv.addEventListener('pointerdown', (e) => { const r = cv.getBoundingClientRect(); lit(Math.floor((e.clientY - r.top) / ligne) * col + Math.floor((e.clientX - r.left) / pas)); });
    bs.forEach((b, i) => b.addEventListener('click', () => { presse(bs, b); vu = i - 1; sel = -1; inf.textContent = i ? `${nb(MOTIFS[i - 1][2])} segments, ${vir(MOTIFS[i - 1][2] / 192.31)} % du corpus.` : '19 231 segments. Survolez ou touchez un point.'; peint(); }));
    const T = [76.4, 81, 82.7, 87.9, 88.9], maj = () => { o1.textContent = vir(.5 + s1.value / 10); $('.se__l').textContent = `${vir(T[s1.value])} % de textes confirmés en sérère`; o2.textContent = s2.value + '\u00a0%'; const ok = 28.8 <= +s2.value, p = $('.se__p'); p.textContent = ok ? '28,8 % écartés, le chargement continue' : '28,8 % écartés, le pipeline s’arrête'; p.dataset.ok = ok; };
    s1.addEventListener('input', maj); s2.addEventListener('input', maj); maj();
    return () => joue(1800, (t) => { k = t; peint(); });
  };

  /* ================= HUIT CŒURS : Fibonacci en parallèle ================= */
  const FILS = [2, 4, 6, 8, 10, 12, 20, 30], SEQ = 35.662, CO = ['#0B0D10', '#E23D00', '#1F5FFF', '#00875A', '#B0007C', '#8A5A00', '#006C8F', '#5B35C9'];
  P.hpc = (root) => {
    root.innerHTML = `<div class="hp"><div class="hp__course">${['Un seul fil', 'En parallèle'].map((t, i) => `<div><span>${t}</span><canvas role="img" aria-label="Spirale de tournesol qui se remplit pendant le calcul"></canvas><b class="hp__t">${i ? '7,22' : '35,66'} s</b></div>`).join('')}</div>
      <div class="hp__reg"><p class="hp__v"><b>4,94</b><span>fois plus vite</span></p><div class="hp__g" role="group" aria-label="Accélération mesurée selon le nombre de fils et la profondeur"><i></i>${FILS.map((f) => `<i>${f}</i>`).join('')}${D.hpc.map((l, p) => `<i>${p + 1}</i>` + l.map((t, f) => { const a = SEQ / t; return `<button type="button" data-p="${p}" data-f="${f}" aria-label="${FILS[f]} fils, profondeur ${p + 1} : ${vir(a, 2)}" style="--a:${borne((a - 1.3) / 3.64).toFixed(2)}">${vir(a)}</button>`; }).join('')).join('')}</div>
      <p class="hp__n">En colonnes, les fils d’exécution. En lignes, la profondeur de découpage. Course rejouée huit fois plus vite.</p><button type="button" class="hp__go">Relancer la course</button></div></div>`;
    const cvs = [...root.querySelectorAll('canvas')], tps = [...root.querySelectorAll('.hp__t')], bs = [...root.querySelectorAll('.hp__g button')], N = 1100, avance = [1, 1]; let actif = 6 * 8 + 6, stop = null;
    const peints = cvs.map((cv, q) => toile(cv, (x, w, h) => { x.clearRect(0, 0, w, h); const c = Math.min(w, h) / 2, r = c / Math.sqrt(N) * .97, taches = q ? Math.min(FILS[actif % 8], 2 ** (Math.floor(actif / 8) + 1), 8) : 1;
      for (let i = 0; i < N; i++) { const a = i * 2.399963, d = Math.sqrt(i + .5) * r, sec = q ? Math.floor(((a % 6.283185) / 6.283185) * taches) : 0, fait = i / N <= avance[q]; x.fillStyle = fait ? CO[sec] : 'rgba(11,13,16,.13)'; x.beginPath(); x.arc(w / 2 + Math.cos(a) * d, h / 2 + Math.sin(a) * d, r * (fait ? .56 + .38 * i / N : .4), 0, 7); x.fill(); } }));
    const temps = () => D.hpc[Math.floor(actif / 8)][actif % 8];
    const lance = () => { if (stop) stop(); const t = temps(); stop = joue(SEQ * 125, (k) => { const s = k * SEQ; avance[0] = k; avance[1] = borne(s / t); tps[0].textContent = vir(s, 2) + ' s'; tps[1].textContent = vir(Math.min(s, t), 2) + ' s'; peints.forEach((p) => p()); }); };
    const choix = (i) => { actif = i; presse(bs, bs[i]); root.querySelector('.hp__v b').textContent = vir(SEQ / temps(), 2); };
    bs.forEach((b, i) => b.addEventListener('click', () => { choix(i); lance(); })); root.querySelector('.hp__go').addEventListener('click', lance); choix(actif);
    return lance;
  };

  /* ================= SUNUDIAG : le modèle, évalué sur une grille ================= */
  const PALU = oct(D.palu);
  const palu = (a, f, h, g, s) => PALU[(((s * 17 + Math.round((a - 5) / 5)) * 23 + Math.round((f - 36) / .25)) * 7 + Math.round((h - 7) / 1.5)) * 6 + Math.round((g - 4) / 2)] / 100;
  P.sunudiag = (root) => {
    root.innerHTML = `<div class="su"><label class="su__th"><span>Température</span><span class="su__tube"><i></i><input type="range" min="36" max="41.5" step=".25" value="37" aria-label="Température en degrés"></span><b></b></label>
      <div class="su__f">${[['Âge', 5, 85, 5, 25, 'ans'], ['Hémoglobine', 7, 16, 1.5, 11.5, 'g/dL'], ['Glycémie', 4, 14, 2, 6, 'mmol/L']].map(([n, a, b, p, v, u]) => `<label><span>${n}<output></output></span><input type="range" min="${a}" max="${b}" step="${p}" value="${v}" data-u="${u}"></label>`).join('')}<div class="su__s" role="group" aria-label="Saison"><button type="button" aria-pressed="true">Saison sèche</button><button type="button" aria-pressed="false">Saison des pluies</button></div></div>
      <div class="su__r"><span>Probabilité estimée</span><b></b><div class="su__j"><i></i></div><strong aria-live="polite"></strong><p>Outil pédagogique. Il ne remplace jamais un avis médical.</p></div></div>`;
    const $ = (s) => root.querySelector(s), th = $('.su__th input'), rs = [...root.querySelectorAll('.su__f input')], bs = [...root.querySelectorAll('.su__s button')]; let sai = 0, aff = 0, arret = null;
    const maj = () => { const t = +th.value, v = palu(+rs[0].value, t, +rs[1].value, +rs[2].value, sai), d = aff; $('.su').style.setProperty('--t', (t - 36) / 5.5); $('.su__th b').textContent = vir(t, t * 4 % 2 ? 2 : 1) + ' °C'; rs.forEach((r) => { r.previousElementSibling.lastElementChild.textContent = String(+r.value).replace('.', ',') + ' ' + r.dataset.u; });
      if (arret) arret(); arret = joue(350, (k) => { aff = d + (v - d) * k; $('.su__r > b').textContent = Math.round(aff * 100) + ' %'; $('.su__j i').style.width = aff * 100 + '%'; }); $('.su__r strong').textContent = v >= .5 ? 'À orienter vers un soignant' : 'Risque faible'; $('.su').dataset.haut = v >= .5; };
    [th, ...rs].forEach((r) => r.addEventListener('input', maj)); bs.forEach((b, i) => b.addEventListener('click', () => { presse(bs, b); sai = i; maj(); })); maj();
    return () => { setTimeout(() => { sai = 1; presse(bs, bs[1]); maj(); }, calme ? 0 : 700); joue(2200, (k) => { th.value = 37 + 2.5 * k; maj(); }); };
  };

  /* ================= SCORING : la chaîne de mise en service ================= */
  const COEF = [.5975, -.2274, 2.2902, -.0948], BIAIS = -.1911, VAR = ['Âge', 'Revenu', 'Ancienneté', 'Score bancaire'];
  P.scoring = (root) => {
    root.innerHTML = `<div class="sc"><div class="sc__quai"><div class="sc__h"><strong>Chaîne GitLab</strong><button type="button" class="sc__go">Pousser une version</button></div><ol>${[['Test', 'pytest, 500 lignes attendues'], ['Build', 'image Docker, registre'], ['Scan', 'Trivy, failles critiques'], ['Kubernetes', 'un pod, un service']].map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ol><p class="sc__e" aria-live="polite">Prêt.</p></div>
      <div class="sc__dem"><strong>Demande de crédit</strong><p class="sc__aide">Valeurs centrées, de −3 à 3, comme dans le jeu d’entraînement synthétique.</p>${VAR.map((n, i) => `<label><span>${n}</span><input type="range" min="-3" max="3" step=".1" value="${[.5, 0, .8, .7][i]}"><i class="sc__c"><b></b></i></label>`).join('')}<div class="sc__res"><b></b><span></span></div></div>
      <div class="sc__acc"><strong>Compte « stagiaire »</strong><div>${['get pods', 'delete pod'].map((c) => `<button type="button">${c}</button>`).join('')}</div><pre aria-live="polite">kubectl auth can-i …</pre></div></div>`;
    const $ = (s) => root.querySelector(s), rs = [...root.querySelectorAll('.sc__dem input')], li = [...root.querySelectorAll('.sc__quai li')], cs = [...root.querySelectorAll('.sc__c b')];
    const maj = () => { let z = BIAIS; rs.forEach((r, i) => { const c = COEF[i] * r.value; z += c; const l = Math.min(50, Math.abs(c) * 7.3); cs[i].style.cssText = `width:${l}%;left:${c < 0 ? 50 - l : 50}%`; }); const s = 1 / (1 + Math.exp(-z)); $('.sc__res b').textContent = vir(s, 2); $('.sc__res span').textContent = s > .5 ? 'accepté' : 'refusé'; $('.sc').dataset.ok = s > .5; };
    rs.forEach((r) => r.addEventListener('input', maj)); maj();
    let t = []; const go = () => { t.forEach(clearTimeout); t = []; li.forEach((l) => l.className = ''); const M = ['Le test vérifie la forme des données.', 'L’image est construite, puis déposée au registre.', 'Le scan bloque toute faille critique corrigeable.', 'Le pod tourne, l’API répond.'];
      li.forEach((l, i) => { const d = calme ? 0 : i * 900; t.push(setTimeout(() => { l.className = 'cours'; $('.sc__e').textContent = M[i]; }, d), setTimeout(() => { l.className = 'fait'; }, d + (calme ? 0 : 800))); }); };
    $('.sc__go').addEventListener('click', go); const ac = [...root.querySelectorAll('.sc__acc button')]; ac.forEach((b, i) => b.addEventListener('click', () => { presse(ac, b); $('.sc__acc pre').textContent = `kubectl auth can-i ${i ? 'delete pods' : 'get pods'} \\\n  --as=stagiaire\n${i ? 'no' : 'yes'}`; }));
    return go;
  };

  /* ================= FOOTBALL : six analyses Spark ================= */
  P.football = (root) => {
    root.innerHTML = `<div class="fo"><div class="fo__o" role="group" aria-label="Analyse">${['Buteurs', 'Vitesses', 'Affluence'].map((t, i) => `<button type="button" aria-pressed="${!i}">${t}</button>`).join('')}</div><div class="fo__t"></div><p class="fo__n"></p></div>`;
    const z = root.querySelector('.fo__t'), n = root.querySelector('.fo__n'), bs = [...root.querySelectorAll('.fo__o button')];
    const V = [
      () => { z.innerHTML = `<ol class="fo__b">${D.foot.buteurs.slice(0, 7).map(([a, p, b], i) => `<li><span>${a}<small>${p}</small></span><i>${Array.from({ length: b }, (_, k) => `<em style="--d:${i * 50 + k * 35}ms"></em>`).join('')}</i><b>${b}</b></li>`).join('')}</ol>`; n.textContent = 'Somme des buts par joueur, calculée par Spark sur 800 fiches de match fictives.'; },
      () => { z.innerHTML = `<div class="fo__v">${Object.entries(D.foot.v).map(([a, v], i) => { const m = Math.max(...v), pts = v.map((s, k) => `${(k / 89 * 300).toFixed(1)},${(38 - s / 32 * 34).toFixed(1)}`).join(' '), im = v.indexOf(m); return `<div><span>${a}</span><svg viewBox="0 0 300 42" preserveAspectRatio="none" aria-hidden="true"><polyline points="${pts}" pathLength="1" style="--d:${i * 120}ms"/></svg><b>${vir(m)}</b></div>`; }).join('')}</div>`; n.textContent = 'Vitesse minute par minute, en km/h. Un relevé GPS simulé par minute, 90 minutes.'; },
      () => { z.innerHTML = `<div class="fo__s">${D.foot.aff.map(([c, m, x, k]) => { let s = ''; const R = 7; for (let r = 0; r < R; r++) { const q = 26 + r * 5; for (let j = 0; j < q; j++) { const a = Math.PI * (j + .5) / q, y = 46 + r * 13; s += `<circle cx="${(140 - Math.cos(a) * y).toFixed(1)}" cy="${(142 - Math.sin(a) * y).toFixed(1)}" r="4.2"${((j * 37 + r * 53) % 100) / 100 < m / 60000 ? ' class="p"' : ''}/>`; } } return `<div><svg viewBox="0 0 280 150" aria-hidden="true">${s}</svg><strong>${c}</strong><b>${nb(m)}</b><span>spectateurs en moyenne, ${k} matchs</span></div>`; }).join('')}</div>`; n.textContent = 'Affluence moyenne par compétition, sur 200 matchs fictifs. Un tribune pleine vaut 60 000 places.'.replace('Un tribune', 'Une tribune'); }];
    const va = (i) => { presse(bs, bs[i]); V[i](); }; bs.forEach((b, i) => b.addEventListener('click', () => va(i))); va(0);
    return () => va(0);
  };

  /* ================= DÉBRUITAGE : le vrai spectre, un son de démonstration ================= */
  const SP = oct(D.spectre[0]);
  P.debruitage = (root) => {
    root.innerHTML = `<div class="de"><div class="de__h"><strong>sonbruit.wav</strong><span>9 secondes, 16 000 échantillons par seconde</span></div><canvas class="de__c" role="img" aria-label="Spectre du signal : la voix sous 4 000 hertz, le souffle au-dessus"></canvas><div class="de__x" aria-hidden="true"><span>0 Hz</span><span>2 000</span><span>4 000</span><span>6 000</span><span>8 000 Hz</span></div>
      <label class="de__l"><span>Fréquence de coupure <output></output></span><input type="range" min="500" max="8000" step="100" value="8000"></label><div class="de__bas"><button type="button" class="de__go">Écouter</button><p aria-live="polite"></p></div></div>`;
    const $ = (s) => root.querySelector(s), r = $('input'), go = $('.de__go'); let son = null;
    const peint = toile($('.de__c'), (x, w, h) => { x.clearRect(0, 0, w, h); const c = r.value / 8000, l = w / 256; for (let i = 0; i < 256; i++) { const v = borne((SP[i] - 95) / 135, .02) * h, f = i / 256; x.fillStyle = f > c ? 'rgba(255,224,188,.13)' : f >= .5 ? '#F2902B' : '#FFE0BC'; x.fillRect(i * l, h - v, Math.max(1, l * .72), v); } x.fillStyle = '#fff'; x.fillRect(Math.min(w - 3, c * w - 1.5), 0, 3, h); });
    const maj = () => { const f = +r.value; $('output').textContent = nb(f) + ' Hz'; $('.de__bas p').textContent = f > 4100 ? 'Le souffle occupe tout ce qui dépasse 4 000 Hz.' : f >= 3600 ? 'Le souffle disparaît, la voix reste entière.' : 'Trop bas : la voix commence à s’étouffer.'; if (son) son.f.forEach((q) => q.frequency.setTargetAtTime(Math.max(200, f * .92), son.a.currentTime, .03)); peint(); };
    r.addEventListener('input', maj); maj();
    const coupe = () => { if (!son) return; const s = son; son = null; clearInterval(s.t); s.a.close(); go.textContent = 'Écouter'; };
    go.addEventListener('click', () => { if (son) return coupe(); const A = window.AudioContext || window.webkitAudioContext; if (!A) return; const a = new A(), f = [a.createBiquadFilter(), a.createBiquadFilter()], v = a.createGain(); f[0].connect(f[1]); f[1].connect(v); v.gain.value = .5; v.connect(a.destination);
      const b = a.createBuffer(1, a.sampleRate * 2, a.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = a.createBufferSource(), hp = a.createBiquadFilter(), hp2 = a.createBiquadFilter(), g = a.createGain(); s.buffer = b; s.loop = true; hp.type = hp2.type = 'highpass'; hp.frequency.value = hp2.frequency.value = 4300; g.gain.value = .16; s.connect(hp); hp.connect(hp2); hp2.connect(g); g.connect(f[0]); s.start();
      const N = [220, 261.6, 293.7, 329.6, 392, 440, 523.3], M = [0, 2, 4, 3, 5, 4, 2, 1, 0, 3, 4, 6, 5, 4, 3, 2]; let k = 0; const note = () => { if (!document.contains(root)) return coupe(); const t = a.currentTime + .02, h = N[M[k++ % 16]]; [[1, .5], [2, .22], [3, .12], [5, .05]].forEach(([m, q]) => { const o = a.createOscillator(), e = a.createGain(); o.frequency.value = h * m; e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(q * .5, t + .006); e.gain.exponentialRampToValueAtTime(.0006, t + 1.1 / Math.sqrt(m)); o.connect(e); e.connect(f[0]); o.start(t); o.stop(t + 1.3); }); };
      son = { a, f, t: setInterval(note, 260) }; note(); go.textContent = 'Arrêter'; maj(); });
    document.addEventListener('visibilitychange', () => { if (document.hidden) coupe(); }); new IntersectionObserver((e) => { if (!e[0].isIntersecting) coupe(); }).observe(root);
    return () => joue(2600, (k) => { r.value = 8000 - 4000 * k * k * (3 - 2 * k); maj(); });
  };

  /* ================= études de cas ================= */
  window.ETUDES = [
    { id: 'serere', nom: 'Sérère', type: 'Ingénierie des données et langues', pitch: 'Vérifier 19 231 extraits de voix avant qu’une IA n’apprenne dessus.',
      note: 'Projet final individuel du cours d’ingénierie des données. Les points sont les vrais résultats du pipeline. Le corpus ouvert Kallaama est produit par Jokalante, avec Orange Innovation et l’École polytechnique de Thiès.',
      faits: [['Cadre', 'Master 1, projet final individuel'], ['Mon rôle', 'Pipeline, règles, contrôle, rapport'], ['Outils', 'Python, NiFi, Kafka, Airflow, SQLite, Docker']],
      titre: 'Une étiquette « sérère » ne prouve rien',
      pb: 'Kallaama rassemble des heures de parole en langues sénégalaises, transcrites pour entraîner des modèles. Chaque fichier annonce sa langue, mais cette annonce vient du dossier d’origine. Personne n’avait vérifié que le contenu correspondait, ni compté les doublons entre versions brutes et relues.',
      rep: 'J’ai construit un pipeline qui lit les 137 fichiers, identifie la langue de chaque segment, applique six règles et garde une trace de chaque refus. Puis je l’ai reconstruit avec les outils d’une équipe de données : NiFi, Kafka, Airflow. Les deux versions donnent les mêmes totaux.',
      essai: 'Choisissez un motif pour isoler ses points, puis déplacez la limite de rejet : au-dessous de 28,8 %, le pipeline s’arrête.',
      res: [['13 688', 'segments livrés, soit 71,2 % du corpus'], ['82,7 %', 'de textes confirmés en sérère au seuil 0,7'], ['5 543', 'refus, chacun avec son motif']],
      ecrans: [
        ['Les textes courts trompent la machine', 'Au-dessous de 30 caractères, la langue n’est confirmée qu’un peu plus d’une fois sur deux. Au-delà de 150, presque toujours.', `<strong>Langue confirmée, selon la longueur</strong>${barres([['0 à 30', 57.3, '57,3 %'], ['31 à 60', 83.2, '83,2 %'], ['61 à 100', 92.3, '92,3 %'], ['101 à 150', 96.9, '96,9 %'], ['Plus de 150', 98.7, '98,7 %']])}`],
        ['Un contrôle laissé au rouge', 'J’avais fixé la limite à 20 % de rejets. Le corpus est à 28,8 %. Monter la limite aurait fait passer la tâche au vert et caché le problème.', `<strong>Exécution Airflow du 18 septembre 2026</strong>${lignes(['Tâche', 'État'], [['extraction', 'Réussie'], ['transformation', 'Réussie'], ['identification', 'Réussie'], ['decision', 'Réussie'], ['qualite', '<b style="color:#B3261E">Arrêtée, 28,8 %</b>']])}`],
        ['La panne qui a rendu le système plus solide', 'Le service d’identification est tombé en plein traitement. Chaque lot est maintenant isolé : un échec est noté, le reste continue.', `<strong>Trois groupes, un même flux</strong>${lignes(['Groupe Kafka', 'Lus', 'Sérère couvert'], [['AfroScope', '500', 'Oui'], ['AfroLID', '500', 'Non'], ['CommonLingua', '500', 'Non']])}`]],
      flux: [['Lire', '137 fichiers, aucune perte', 'NiFi'], ['Transformer', 'Un identifiant par contenu', 'Python'], ['Identifier', 'La langue, segment par segment', 'AfroScope, Kafka'], ['Décider', 'Six règles, un motif par refus', 'Airflow'], ['Contrôler', 'Arrêt si trop de rejets', 'Airflow, SQLite']],
      code: ['L’ordre des règles compte', 'Python', `# relus avant bruts : en cas de doublon, la version relue gagne
ordre_qualite = {"checked": 0, "raw": 1}
paires_triees = sorted(
    paires, key=lambda x: ordre_qualite.get(x[0]["qualite"], 2)
)

for seg, lid_res in paires_triees:
    motif = None
    if not seg["texte"].strip():
        motif = "texte_vide"
    elif seg["longueur_caracteres"] < 2:
        motif = "texte_trop_court"
    elif seg["speaker"] in ("inter_segment_gap", "excluded_region"):
        motif = "segment_technique_non_parole"
    elif seg["identifiant"] in vus:
        motif = "doublon_raw_dune_version_checked"
    elif lid_res["concordance"] is False:
        motif = "langue_non_confirmee_par_afroscope"`],
      choix: [['Un seul détecteur, assumé', 'Deux des trois outils ne connaissent pas le sérère : 0 % de concordance sur 300 textes de test. Les lancer sur tout le corpus aurait coûté du calcul sans rien apprendre.'], ['Garder la version relue', '2 090 doublons viennent de fichiers présents deux fois. Sans règle, le corpus aurait gonflé artificiellement.'], ['Dire les limites', 'Plus de la moitié des segments mélangent sérère et français. Une partie des refus vient de l’outil, pas du corpus. Le rapport l’écrit.']],
      suite: ['Lancer le pipeline chaque nuit et alerter quand un taux bouge.', 'Tester les règles automatiquement à chaque changement.', 'Comparer un modèle entraîné avant et après le tri.'], police: 'Young Serif' },

    { id: 'sunudiag', nom: 'SunuDiag', type: 'Intelligence artificielle et santé', pitch: 'Un pré-diagnostic du paludisme, du modèle jusqu’à l’application en ligne.', lien: ['https://sunudiag-hivx.onrender.com', 'Ouvrir l’application en ligne'],
      note: 'Projet de Master individuel. Les pourcentages viennent du vrai modèle, calculés à l’avance sur une grille de valeurs. Les données d’entraînement sont synthétiques.',
      faits: [['Cadre', 'Master 1, projet individuel'], ['Mon rôle', 'Modèle, API, interface, mise en ligne'], ['Outils', 'scikit-learn, FastAPI, Docker, Render']],
      titre: 'Un modèle dans un notebook n’aide personne',
      pb: 'En cours, un modèle s’arrête souvent à son score. Pour servir, il lui faut une porte d’entrée, des garde-fous et une adresse. Et sur un sujet de santé, il doit dire clairement ce qu’il n’est pas.',
      rep: 'SunuDiag met une forêt aléatoire derrière une API qui refuse les valeurs impossibles, puis derrière une page simple à remplir. Le tout tient dans un conteneur, en ligne chez Render.',
      essai: 'Montez la température, changez de saison et regardez la probabilité bouger.',
      res: [['En ligne', 'le modèle, l’API et l’interface dans un seul conteneur'], ['0,66', 'de score AUC, écrit dans la documentation'], ['10 000', 'patients synthétiques pour l’entraînement']],
      ecrans: [
        ['L’API refuse l’impossible', 'Une température de 60 °C ou un âge négatif ne parviennent jamais au modèle.', `<strong>Valeurs acceptées</strong>${lignes(['Mesure', 'De', 'À'], [['Température', '34 °C', '43 °C'], ['Âge', '0', '120 ans'], ['Hémoglobine', '4', '20 g/dL'], ['Glycémie', '2', '25 mmol/L']])}`],
        ['Un score modeste, et dit comme tel', 'Une AUC de 0,66 sépare un peu mieux que le hasard. Assez pour apprendre à mettre un modèle en service, pas pour soigner.', `<strong>Où se situe le modèle</strong>${barres([['Hasard', 50, '0,50'], ['SunuDiag', 66, '0,66'], ['Parfait', 100, '1,00']])}`],
        ['La réponse contient son avertissement', 'Chaque résultat renvoyé par l’API porte la mise en garde. Une autre application qui l’utiliserait la recevrait aussi.', `<div class="e-mail"><small>Réponse de l’API</small><p><b>probabilite_paludisme</b> 0,65</p><p><b>pre_diagnostic</b> A ORIENTER</p><p><b>avertissement</b> Ne remplace pas un avis médical.</p></div>`]],
      flux: [['Données', '10 000 cas synthétiques', 'NumPy, pandas'], ['Modèle', 'Forêt aléatoire', 'scikit-learn'], ['API', 'Valeurs contrôlées', 'FastAPI, Pydantic'], ['Interface', 'Formulaire et jauge', 'HTML, JavaScript'], ['En ligne', 'Un seul conteneur', 'Docker, Render']],
      code: ['Le contrat d’entrée protège le modèle', 'Python', `class Patient(BaseModel):
    """Le contrat d'interface : ce que l'API accepte en entrée."""
    age: int = Field(ge=0, le=120, description="Âge en années")
    glycemie: float = Field(ge=2.0, le=25.0, description="Glycémie (mmol/L)")
    hemoglobine: float = Field(ge=4.0, le=20.0, description="Hémoglobine (g/dL)")
    fievre: float = Field(ge=34.0, le=43.0, description="Température (°C)")
    saison: int = Field(ge=0, le=1, description="1 = saison des pluies")


@app.post("/predict")
def predict(patient: Patient):
    donnees = pd.DataFrame([patient.model_dump()])[FEATURES]
    proba = float(modele.predict_proba(donnees)[0, 1])
    return {
        "probabilite_paludisme": round(proba, 3),
        "pre_diagnostic": "A ORIENTER" if proba >= 0.5 else "risque faible",
        "avertissement": "Ne remplace pas un avis médical.",
    }`],
      choix: [['Orienter, jamais conclure', 'L’application dit « à orienter » ou « risque faible ». Le mot « malade » n’apparaît nulle part.'], ['Charger le modèle une seule fois', 'Au démarrage du serveur, pas à chaque demande. La réponse arrive tout de suite.'], ['Les dépendances avant le code', 'Dans le conteneur, cet ordre évite de tout réinstaller à chaque modification.']],
      suite: ['Entraîner sur des données de terrain, avec des soignants.', 'Régler le seuil selon le coût d’un cas manqué.', 'Traduire l’interface en wolof.'], police: 'Bricolage Grotesque' },

    { id: 'hpc', nom: 'Huit cœurs', type: 'Calcul haute performance', pitch: 'De 35,66 à 7,22 secondes, sur la même machine.',
      note: 'Projet individuel de calcul parallèle. Les 72 temps affichés sont mes mesures sur un Mac M3 à huit cœurs.',
      faits: [['Cadre', 'Master 1, projet individuel'], ['Mon rôle', 'Programmes, mesures, analyse'], ['Outils', 'Java, FJComp, Fork/Join, Bash']],
      titre: 'Pourquoi huit cœurs ne vont pas huit fois plus vite',
      pb: 'Calculer le cinquantième nombre de Fibonacci sans raccourci demande des milliards d’appels. Répartir ce travail semble simple. En pratique, trop peu de morceaux laissent des cœurs sans travail, trop de morceaux coûtent plus cher à gérer qu’à calculer.',
      rep: 'J’ai mesuré 72 combinaisons de fils et de profondeur de découpage, puis trois façons de distribuer un produit de matrices de 17 milliards de multiplications. J’ai enfin comparé les mesures à la loi d’Amdahl.',
      essai: 'Touchez une case du tableau : la course se rejoue avec le temps mesuré. Chaque couleur est une part du travail.',
      res: [['4,94×', 'la meilleure accélération, à 20 fils'], ['72', 'configurations chronométrées'], ['8,06×', 'le maximum théorique selon Amdahl']],
      ecrans: [
        ['Trois façons de partager une matrice', 'Quand chaque ligne coûte le même prix, le partage le plus simple gagne. Les méthodes plus fines paient leur coordination.', `<strong>Accélération maximale</strong>${barres([['Statique', 94, '4,72'], ['Par lots', 93, '4,65'], ['Guidée', 90.6, '4,53']])}`],
        ['Au-delà de huit fils, on ne gagne plus rien', 'L’accélération plafonne et l’efficacité s’effondre : les fils se partagent les mêmes cœurs.', `<strong>Efficacité par fil</strong>${barres([['4 fils', 88, '88 %'], ['8 fils', 59, '59 %'], ['12 fils', 39, '39 %'], ['30 fils', 16, '16 %']])}`],
        ['Des portions vérifiées à la main', 'J’ai recalculé les premières portions de la méthode guidée et les ai comparées à ce que le programme affiche.', `<strong>8 fils, taille minimale 1</strong>${lignes(['Portion', 'À la main', 'Affichée'], [['1', '512', '512'], ['2', '448', '448'], ['3', '392', '392'], ['4', '343', '343'], ['5', '300', '300']])}`]],
      flux: [['Référence', 'Un seul fil', 'Java'], ['Découpage', 'Tâches qui se divisent', 'Fork/Join'], ['Mesure', '72 lancements enchaînés', 'Bash'], ['Contrôle', 'Résultats identiques', 'Java'], ['Analyse', 'Efficacité, loi d’Amdahl', 'Rapport']],
      code: ['Des portions qui rétrécissent', 'Java', `public synchronized LoopRange loopGetRange() {
    if (curLoop >= endLoop) return null;

    LoopRange range = new LoopRange();
    range.start = curLoop + 1;

    int step = (endLoop - curLoop + 1) / numThreads;
    curLoop += (step > minSize) ? step : minSize;

    range.end = (curLoop < endLoop) ? curLoop : endLoop;
    return range;
}`],
      choix: [['Vérifier avant d’accélérer', 'Chaque version parallèle doit rendre exactement le résultat séquentiel. Un programme rapide et faux ne vaut rien.'], ['Tout mesurer', 'Un script lance les 72 combinaisons. Le meilleur réglage, 20 fils et une profondeur de 7, vient des mesures, pas d’une intuition.'], ['Expliquer les écarts', 'À quatre fils, la mesure dépasse la prédiction : 3,52 contre 2,92. Les caches et les cœurs inégaux du M3 l’expliquent en partie.']],
      suite: ['Répéter chaque mesure et afficher la dispersion.', 'Refaire l’expérience sur une machine à cœurs identiques.', 'Porter le produit de matrices sur carte graphique.'], police: 'Big Shoulders Display' },

    { id: 'scoring', nom: 'Scoring', type: 'MLOps', pitch: 'Un modèle de crédit, et toute la chaîne qui le met en service.',
      note: 'Travaux pratiques de MLOps : première partie individuelle, seconde en binôme. Le score affiché est celui du vrai modèle, entraîné sur 500 lignes synthétiques.',
      faits: [['Cadre', 'Master 1, individuel puis en binôme'], ['Mon rôle', 'Modèle, API, chaîne, déploiement'], ['Outils', 'GitLab CI, Docker, Kubernetes, MLflow, DVC']],
      titre: 'Le modèle est la plus petite partie du travail',
      pb: 'Une régression logistique tient en deux lignes. La garder en service demande bien plus : savoir quelles données l’ont produite, tester chaque changement, bloquer une image vulnérable, voir venir la dérive et limiter les accès.',
      rep: 'J’ai construit cette chaîne autour d’un modèle volontairement simple. Les données sont versionnées, chaque entraînement est tracé, et une version ne passe que si les tests puis le scan de sécurité sont au vert.',
      essai: 'Poussez une version, réglez une demande, puis essayez de supprimer un pod avec le compte « stagiaire ».',
      res: [['0,892', 'de précision, mesurée sur les données d’entraînement'], ['3', 'étapes automatiques à chaque envoi'], ['0 sur 5', 'colonne en dérive dans le rapport']],
      ecrans: [
        ['Surveiller la dérive', 'Le rapport compare les nouvelles données à celles de l’entraînement, colonne par colonne.', `<strong>Rapport de dérive Evidently</strong><div class="e-g"><div><b>5</b><span>colonnes</span></div><div><b>0</b><span>en dérive</span></div><div><b>0,5</b><span>seuil</span></div></div><p>Aucune dérive détectée.</p>`],
        ['Une donnée fraîche au moment du calcul', 'Le score bancaire est lu dans Redis à chaque demande. Il peut changer sans réentraîner le modèle.', `<strong>Magasin de variables</strong>${lignes(['Clé', 'Valeur'], [['client:1234:score_bancaire', '0,71']])}<p>L’API complète la demande, puis interroge le modèle.</p>`],
        ['Lire sans pouvoir casser', 'Le rôle « lecture seule » laisse voir les pods et les services. Le reste est refusé.', `<strong>Compte stagiaire</strong>${lignes(['Action', 'Réponse'], [['Lire les pods', 'Oui'], ['Lire les services', 'Oui'], ['Créer un pod', 'Non'], ['Supprimer un pod', 'Non']])}`]],
      flux: [['Données', 'Versionnées', 'DVC'], ['Entraînement', 'Chaque essai tracé', 'MLflow'], ['Chaîne', 'Test, build, scan', 'GitLab CI, Trivy'], ['Service', 'API en conteneur', 'FastAPI, Kubernetes'], ['Suivi', 'Compteurs et dérive', 'Prometheus, Evidently']],
      code: ['Une faille critique arrête tout', 'GitLab CI', `stages: [test, build, scan]

test:
  stage: test
  image: python:3.13-slim
  script:
    - pip install poetry
    - poetry install --no-root
    - poetry run pytest -v

scan:
  stage: scan
  image:
    name: aquasec/trivy:latest
    entrypoint: [""]
  script:
    - trivy image --severity CRITICAL --ignore-unfixed
      --exit-code 1 $CI_REGISTRY_IMAGE:1.0`],
      choix: [['Un modèle simple, exprès', 'Le sujet est la chaîne. Une régression logistique laisse voir chaque pièce sans se perdre dans l’algorithme.'], ['Bloquer sur le critique seulement', 'Le scan arrête les failles critiques qui ont un correctif. Plus sévère, il aurait bloqué chaque envoi pour des alertes sans solution.'], ['Le moindre droit', 'Le compte de consultation ne peut rien créer ni supprimer, même par erreur.']],
      suite: ['Mesurer le modèle sur des données qu’il n’a jamais vues.', 'Appliquer à l’API la même mise à l’échelle qu’à l’entraînement.', 'Réentraîner automatiquement quand la dérive apparaît.'], police: 'Syne' },

    { id: 'football', nom: 'Football', type: 'Big Data', pitch: 'Imaginer la plateforme qui suit un match en direct, puis la faire parler avec Spark.',
      note: 'Projet final du cours Big Data. Joueurs, matchs et relevés sont générés : 12 500 enregistrements fictifs. Les résultats sont ceux du traitement Spark.',
      faits: [['Cadre', 'Master 1, projet final Big Data'], ['Mon rôle', 'Architecture, données, analyses'], ['Outils', 'PySpark, Redis, MongoDB, Cassandra, Neo4j']],
      titre: 'Un match produit quatre sortes de données',
      pb: 'Le score doit s’afficher tout de suite. Les capteurs envoient 25 positions par seconde et par joueur. Un gardien et un attaquant n’ont pas les mêmes statistiques. Et une passe est une relation, pas une ligne. Aucune base ne fait bien ces quatre choses.',
      rep: 'Le projet donne à chaque donnée la base qui lui convient, relie le tout par Kafka, puis lance six analyses Spark : buteurs, distances, événements, affluence, vitesses, réactions des supporters.',
      essai: 'Passez d’une analyse à l’autre. Chaque ballon est un but, chaque point jaune un spectateur sur la tribune.',
      res: [['12 500', 'enregistrements générés, répartis en six jeux de données'], ['6', 'analyses dans un seul traitement Spark'], ['4', 'bases, chacune pour ce qu’elle fait le mieux']],
      ecrans: [
        ['À chaque donnée sa base', 'Le choix se fait sur l’usage : lire vite, écrire beaucoup, varier la forme ou suivre des liens.', `<strong>Répartition retenue</strong>${lignes(['Donnée', 'Base'], [['Scores en direct', 'Redis'], ['Fiches des joueurs', 'MongoDB'], ['Positions GPS', 'Cassandra'], ['Réseau de passes', 'Neo4j']])}`],
        ['Qui court le plus ?', 'Les moyennes se tiennent. Sur ces données simulées, les défenseurs passent devant d’un demi-kilomètre.', `<strong>Distance moyenne par match</strong>${barres(D.foot.poste.map(([a, k]) => [a, k / 10.6 * 100, vir(k) + ' km']))}`],
        ['Quand un résultat est trop beau', '140 buts pour 110 tirs cadrés : impossible sur un vrai terrain. Le rapport l’explique par le tirage au hasard des données.', `<strong>Événements générés</strong>${barres([['Buts', 100, '140'], ['Non cadrés', 94, '132'], ['Fautes', 93.6, '131'], ['Tirs cadrés', 78.6, '110']])}`]],
      flux: [['Sources', 'Capteurs, arbitre, supporters', 'JSON'], ['Transport', 'Un flux par type', 'Kafka'], ['Stockage', 'Quatre bases, une archive', 'NoSQL, HDFS'], ['Analyse', 'Six traitements', 'Spark'], ['Accès', 'Applications et tableaux', 'API REST']],
      code: ['Les meilleurs buteurs', 'PySpark', `df_buts = (
    df_stats.filter(F.col("buts").isNotNull())
    .groupBy("joueur_id")
    .agg(F.sum("buts").alias("total_buts"))
    .join(
        df_joueurs.select("joueur_id", "nom", "poste", "equipe_id"),
        "joueur_id",
    )
    .orderBy(F.desc("total_buts"))
    .limit(10)
)`],
      choix: [['La disponibilité d’abord', 'Un supporter préfère un score en retard de deux secondes à une page qui ne répond pas.'], ['Archiver en colonnes', 'Pour connaître une vitesse maximale, on ne lit que la colonne des vitesses. Parquet sert à cela.'], ['Dire ce qui manque', 'Spark tournait sur une seule machine et le graphe des passes n’a pas été alimenté. Le rapport le signale.']],
      suite: ['Passer du poste local à un vrai groupe de machines.', 'Remplacer le hasard par des matchs réels.', 'Alimenter le graphe des passes dans Neo4j.'], police: 'Anton' },

    { id: 'debruitage', nom: 'Débruitage', type: 'Traitement du signal', pitch: 'Neuf secondes de voix noyées dans le souffle, rendues claires par une transformée de Fourier.',
      note: 'Mini-projet de traitement numérique du signal. Le spectre est celui de l’enregistrement étudié. La mélodie que l’on écoute est synthétisée ici pour la démonstration.',
      faits: [['Cadre', 'Master 1, mini-projet'], ['Mon rôle', 'Analyse, filtre, vérification'], ['Outils', 'Python, NumPy, Matplotlib']],
      titre: 'Le bruit s’entend partout, mais il n’habite qu’un endroit',
      pb: 'À l’oreille, la voix et le souffle sont mêlés. Impossible de couper l’un sans l’autre en regardant l’onde.',
      rep: 'La transformée de Fourier range le son par fréquences. Là, tout s’éclaire : la voix tient sous 4 000 Hz, le souffle occupe le reste. Il suffit d’effacer cette moitié, puis de revenir au son.',
      essai: 'Lancez l’écoute, puis baissez la fréquence de coupure jusqu’à 4 000 Hz. Le souffle s’en va, la mélodie reste.',
      res: [['4 000 Hz', 'la frontière entre la voix et le souffle'], ['144 000', 'échantillons traités d’un seul coup'], ['0', 'perte sous la coupure']],
      ecrans: [
        ['Avant et après', 'L’énergie au-dessus de 4 000 Hz passe d’un plateau net à presque rien. Au-dessous, les deux courbes sont identiques.', `<strong>Énergie moyenne, en décibels</strong>${lignes(['Bande', 'Avant', 'Après'], [['0 à 500 Hz', '53,4', '53,4'], ['1 000 à 1 500 Hz', '36,4', '36,4'], ['5 000 à 5 500 Hz', '43,5', '−49,4']])}`],
        ['Pourquoi 4 000 Hz', 'C’est la limite de la voix au téléphone, et l’endroit exact où le spectre change de forme.', `<strong>Lecture du spectre</strong>${barres([['Voix', 50, '0 à 4 000'], ['Souffle', 50, '4 000 à 8 000']])}`],
        ['Le retour au son', 'La transformée inverse rend un signal de même durée, exporté dans un nouveau fichier.', `<strong>newson.wav</strong>${lignes(['Mesure', 'Valeur'], [['Durée', '9 secondes'], ['Fréquence', '16 000 Hz'], ['Échantillons', '144 000']])}`]],
      flux: [['Charger', 'Le son, en nombres', 'soundfile'], ['Décomposer', 'En fréquences', 'FFT'], ['Observer', 'Où est le bruit', 'Matplotlib'], ['Effacer', 'Tout au-dessus de la coupure', 'NumPy'], ['Recomposer', 'Un son propre', 'FFT inverse']],
      code: ['Tout le filtre', 'Python', `spectre = np.fft.fft(signal)
frequences = np.fft.fftfreq(len(signal), 1 / fe)

freq_max = 4000  # fréquence maximale de la voix
indices_a_garder = np.abs(frequences) <= freq_max

spectre_filtre = spectre.copy()
spectre_filtre[~indices_a_garder] = 0

signal_filtre = np.real(np.fft.ifft(spectre_filtre))
sf.write("newson.wav", signal_filtre, fe)`],
      choix: [['Regarder avant de couper', 'Le seuil vient du spectre affiché, pas d’une valeur trouvée au hasard.'], ['Garder les deux signes', 'Une transformée est symétrique. Filtrer sur la valeur absolue évite de déformer le son.'], ['Écouter pour conclure', 'Le graphique convainc l’œil. Seule l’oreille valide le résultat.']],
      suite: ['Adoucir la coupure pour éviter les échos.', 'Traiter un bruit mêlé aux fréquences de la voix.', 'Filtrer en direct, pendant l’enregistrement.'], police: 'Righteous' },
  ];
  window.ETUDES_MOTIFS = { SEG, oct };
})();
