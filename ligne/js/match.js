/* Le lecteur : un match entier, sa frise de risque, ses moments à revoir. */
import { $, $$, C, annonce, borne, calme, continu, jour, litMatch, pc, vir } from './outils.js';
import { Terrain } from './terrain.js';

const VITESSES = [1, 2, 4, 8], AVANT = 8, APRES = 8; // un moment se lit 4 s avant et 4 s après
export function ecranMatch(racine, D, [id, depart]) {
  const h = D.matchs.find((q) => q.id === id); if (!h) { location.replace('#/matchs'); return () => {}; }
  const [A, B] = h.equipes; let M = null, T = null, t = 0, joue = false, vit = 1, raf = 0, avant = 0, vu = -1, resume = false, actif = -1, parti = false, filtre = 'tous', tri = 'temps'; const opt = { numeros: true, ecarts: true, cede: true };
  document.title = `${A.nom} ${h.score.join('-')} ${B.nom} · La ligne`;
  racine.innerHTML = `<section class="lecteur">
    <div class="scene">
      <div class="score"><a class="retour" href="#/matchs" aria-label="Tous les matchs"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></a><h1><span><i class="p-dom"></i>${A.nom}</span><b class="sc">0<em>-</em>0</b><span><i class="p-ext"></i>${B.nom}</span></h1><time class="horloge">00:00</time></div>
      <div class="jeu"><canvas role="img" aria-label="Le match vu de dessus. ${A.nom} attaque vers ${innerWidth < 640 ? 'le haut' : 'la droite'}."></canvas><p class="coupure" hidden></p><p class="charge">Chargement du match</p></div>
      <div class="mesures"><div><span>Défend</span><b data-m="def">–</b></div><div><span>Recul</span><b data-m="recul">–</b></div><div><span>Plus grand espace</span><b data-m="espace">–</b></div><div class="m-h"><span>Dernier défenseur à</span><b data-m="hauteur">–</b></div><div class="risque"><span>Risque de tir</span><b data-m="risque">–</b><i><u></u></i></div></div>
    </div>
    <div class="regie">
      <div class="frise"><canvas tabindex="0" role="slider" aria-label="Position dans le match" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"></canvas></div>
      <div class="touches"><button type="button" class="rond" data-a="prec" aria-label="Moment précédent"><svg viewBox="0 0 24 24"><path d="M18 5v14L8 12zM6 5v14"/></svg></button><button type="button" class="rond grand" data-a="lire" aria-label="Lecture"><svg viewBox="0 0 24 24"><path class="i-lire" d="M8 5l11 7-11 7z"/><path class="i-pause" d="M8 5v14M16 5v14"/></svg></button><button type="button" class="rond" data-a="suiv" aria-label="Moment suivant"><svg viewBox="0 0 24 24"><path d="M6 5v14l10-7zM18 5v14"/></svg></button>
        <button type="button" class="puce" data-a="vit" aria-label="Vitesse de lecture">×1</button><button type="button" class="puce" data-a="resume" aria-pressed="false">Moments seuls</button><span class="pousse"></span>
        ${[['numeros', 'Numéros'], ['ecarts', 'Espaces'], ['cede', 'Terrain cédé']].map(([k, n]) => `<button type="button" class="puce opt" data-o="${k}" aria-pressed="true">${n}</button>`).join('')}<button type="button" class="puce" data-a="lien">Copier le lien</button></div>
    </div>
    <aside class="moments"><h2>Moments à revoir</h2><p>La ligne recule à plus de 2,6 m/s pendant au moins une seconde et demie.</p><div class="filtres"><select aria-label="Filtrer"><option value="tous">Les deux équipes</option><option value="0">${A.nom} attaque</option><option value="1">${B.nom} attaque</option><option value="tir">Suivis d’un tir</option></select><select aria-label="Trier"><option value="temps">Dans l’ordre</option><option value="risque">Risque le plus haut</option><option value="cede">Terrain cédé</option></select></div><ol></ol></aside>
  </section>`;
  const e = (s) => $(s, racine), cv = e('.jeu canvas'), fr = e('.frise canvas'), fx = fr.getContext('2d'), ol = e('.moments ol'); let FW = 0, FH = 0, fond = null;

  /* frise */
  const X = (i) => { const m = Math.max(0, M.min(i)), tot = M.fin1 + M.fin2 + 1.5; return (M.per(i) ? M.fin1 + 1.5 + m - 45 : m) / tot * FW; };
  const deX = (px) => { let a = 0, z = M.n - 1; while (a < z) { const k = (a + z) >> 1; if (X(k) < px) a = k + 1; else z = k; } return a; };
  function peintFrise() {
    const d = Math.min(2, devicePixelRatio || 1); FW = fr.clientWidth; FH = fr.clientHeight; fr.width = FW * d; fr.height = FH * d; const o = document.createElement('canvas'); o.width = fr.width; o.height = fr.height; const x = o.getContext('2d'); x.scale(d, d);
    const mil = (FH - 18) / 2 + 2, haut = mil - 8; x.fillStyle = 'rgba(11,18,64,.12)'; x.fillRect(0, mil - .5, FW, 1);
    x.font = '500 12px Archivo'; x.textAlign = 'center'; const tot = M.fin1 + M.fin2 + 1.5; for (const m of [0, 15, 30, 45, 60, 75, 90]) { const px = (m < 45 || m === 45 ? Math.min(m, M.fin1) : M.fin1 + 1.5 + m - 45) / tot * FW; x.fillStyle = 'rgba(11,18,64,.14)'; x.fillRect(px, 4, 1, FH - 22); x.fillStyle = '#565E86'; x.fillText(m + '’', borne(px, 10, FW - 12), FH - 3); }
    const col = new Map(); for (let i = 0; i < M.n; i++) if (M.risque[i] >= 0) { const k = Math.round(X(i) / 2) * 2 + (M.att[i] ? .5 : 0); col.set(k, Math.max(col.get(k) || 0, M.risque[i] / 1000)); }
    col.forEach((v, k) => { const ext = k % 1 !== 0; x.fillStyle = ext ? C.nuit : C.terrain; x.fillRect(Math.floor(k), ext ? mil + 1 : mil - 1 - v * haut * 1.25, 1.6, v * haut * 1.25); });
    M.tirs.forEach((s) => { const px = X(s.i), py = s.e ? mil + haut : mil - haut; x.beginPath(); x.arc(px, py, s.but ? 6 : 3, 0, 6.2832); x.fillStyle = C.alerte; x.fill(); if (s.but) { x.lineWidth = 2; x.strokeStyle = '#fff'; x.stroke(); } }); fond = o; tete();
  }
  function tete() { if (!fond) return; fx.setTransform(1, 0, 0, 1, 0, 0); fx.clearRect(0, 0, fr.width, fr.height); fx.drawImage(fond, 0, 0); const d = fr.width / FW, px = X(Math.floor(t)); fx.setTransform(d, 0, 0, d, 0, 0); fx.fillStyle = C.nuit; fx.fillRect(px - 1, 0, 2, FH - 16); fx.beginPath(); fx.arc(px, 5, 5, 0, 6.2832); fx.fillStyle = C.jaune; fx.fill(); fx.lineWidth = 2; fx.strokeStyle = C.nuit; fx.stroke(); fr.setAttribute('aria-valuenow', Math.round(px / FW * 100)); fr.setAttribute('aria-valuetext', M.horloge(Math.floor(t))); }

  /* affichage */
  const V = Object.fromEntries($$('[data-m]', racine).map((q) => [q.dataset.m, q])), jauge = e('.risque u'); let coupe = 0;
  function affiche() {
    T.match(M, t, opt); const i = Math.floor(t); if (i === vu) return; const saute = vu >= 0 && i === vu + 1 && !continu(M, vu, i); vu = i; tete();
    const sc = [0, 1].map((k) => M.buts.filter((b) => b.e === k && b.i <= i).length); e('.sc').innerHTML = `${sc[0]}<em>-</em>${sc[1]}`; e('.horloge').textContent = M.horloge(i);
    const a = M.att[i], r = M.risque[i], m = M.recul[i] > -9999; V.def.textContent = a < 0 ? '–' : M.equipes[1 - a].nom; V.recul.textContent = m ? vir(M.recul[i] / 10) + ' m/s' : '–'; V.espace.textContent = m ? vir(M.espace[i] / 10, 0) + ' m' : '–'; V.hauteur.textContent = m ? vir(Math.max(0, M.hauteur[i] / 10), 0) + ' m' : '–';
    const li = M.ligne.map((k) => k[i]).filter((k) => k >= 0), sg = a ? -1 : 1, passe = r < 0 && m && a >= 0 && li.length && sg * M.pos[44][i] > 0 && sg * (M.pos[44][i] - li.reduce((u, k) => u + M.pos[k * 2][i], 0) / li.length) > 0; V.risque.textContent = r >= 0 ? pc(r / 1000) : passe ? 'Ligne dépassée' : '–'; V.risque.classList.toggle('mot', !!passe); jauge.style.transform = `scaleX(${r >= 0 ? borne(r / 600, 0, 1) : 0})`;
    const but = M.buts.find((b) => i >= b.i && i < b.i + 6), c = e('.coupure'); if (but) { c.hidden = false; c.className = 'coupure but'; c.textContent = `But ${M.equipes[but.e].nom}${but.nom ? ', ' + but.nom : ''}`; coupe = i + 1; } else if (saute) { c.hidden = false; c.className = 'coupure'; c.textContent = `Reprise à ${M.horloge(i)}`; coupe = i + 4; } else if (i >= coupe || i < coupe - 8) c.hidden = true;
    const n = M.moments.findIndex((q) => i >= q.i - AVANT && i <= q.j + APRES); if (n !== actif) { actif = n; $$('button', ol).forEach((b) => { const on = +b.dataset.n === n; b.setAttribute('aria-current', on); if (on && innerWidth > 1100) b.scrollIntoView({ block: 'nearest', behavior: calme ? 'auto' : 'smooth' }); }); }
  }
  const bLire = e('[data-a=lire]'), etat = () => { bLire.classList.toggle('joue', joue); bLire.setAttribute('aria-label', joue ? 'Pause' : 'Lecture'); };
  function boucle(n) { if (!joue) return; const dt = borne(n - avant, 0, 80); avant = n; t += dt / 1000 * 2 * vit;
    if (resume) { const i = Math.floor(t), q = M.moments.find((k) => i <= k.j + APRES); if (!q) { joue = false; etat(); return; } if (i < q.i - AVANT) t = q.i - AVANT; }
    if (t >= M.n - 1) { t = M.n - 1; joue = false; etat(); } affiche(); if (joue) raf = requestAnimationFrame(boucle); }
  const lire = (v = !joue) => { if (!M) return; if (v && t >= M.n - 1) t = 0; joue = v; etat(); cancelAnimationFrame(raf); if (v) { avant = performance.now(); raf = requestAnimationFrame(boucle); } };
  const va = (i) => { t = borne(i, 0, M.n - 1); vu = -1; coupe = 0; affiche(); }, ouvre = (n) => { const q = M.moments[n]; va(Math.max(0, q.i - AVANT)); lire(!calme); if (innerWidth <= 1100) e('.scene').scrollIntoView({ behavior: calme ? 'auto' : 'smooth' }); };
  function liste() {
    let l = M.moments.map((q, n) => ({ ...q, n })); if (filtre === 'tir') l = l.filter((q) => q.tir != null); else if (filtre !== 'tous') l = l.filter((q) => q.e === +filtre); if (tri !== 'temps') l.sort((a, b) => b[tri] - a[tri]);
    ol.innerHTML = l.map((q) => { const s = q.tir != null ? M.tirs[q.tir] : null; return `<li><button type="button" data-n="${q.n}" aria-current="${q.n === actif}"><span class="mo-t">${M.horloge(q.i)}</span><span class="mo-c"><b>${M.equipes[1 - q.e].nom}</b> cède ${vir(q.cede, 0)} m</span><span class="mo-r">${pc(q.risque)}</span>${s ? `<span class="mo-tir${s.but ? ' but' : ''}">${s.but ? 'But' : 'Tir'}, ${s.nom}</span>` : ''}</button></li>`; }).join('') || '<li class="aide">Aucun moment avec ce filtre.</li>';
  }
  /* commandes */
  const [sf, st] = $$('.filtres select', racine); sf.addEventListener('change', () => { filtre = sf.value; if (M) liste(); }); st.addEventListener('change', () => { tri = st.value; if (M) liste(); });
  ol.addEventListener('click', (v) => { const b = v.target.closest('button'); if (b) ouvre(+b.dataset.n); });
  const pas = (s) => { const i = Math.floor(t) + AVANT, l = M.moments; if (s > 0) { const n = l.findIndex((q) => q.i > i + 1); if (n >= 0) ouvre(n); } else { for (let n = l.length - 1; n >= 0; n--) if (l[n].i < i - 3) { ouvre(n); return; } } };
  e('.touches').addEventListener('click', (v) => { const b = v.target.closest('button'); if (!b || !M) return; const { a, o } = b.dataset;
    if (o) { opt[o] = !opt[o]; b.setAttribute('aria-pressed', opt[o]); T.match(M, t, opt); } else if (a === 'lire') lire(); else if (a === 'prec') pas(-1); else if (a === 'suiv') pas(1); else if (a === 'vit') { vit = VITESSES[(VITESSES.indexOf(vit) + 1) % 4]; b.textContent = '×' + vit; } else if (a === 'resume') { resume = !resume; b.setAttribute('aria-pressed', resume); if (resume) lire(true); }
    else if (a === 'lien') { const u = `${location.origin}${location.pathname}#/match/${id}/${Math.floor(t)}`; history.replaceState(null, '', u); (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(() => annonce('Lien copié, à cet instant du match'), () => annonce('Le lien est dans la barre d’adresse')); } });
  let glisse = false; const vise = (v) => va(deX(borne(v.clientX - fr.getBoundingClientRect().left, 0, FW - 1)));
  fr.addEventListener('pointerdown', (v) => { if (!M) return; glisse = true; fr.setPointerCapture(v.pointerId); vise(v); }); fr.addEventListener('pointermove', (v) => { if (glisse) vise(v); }); ['pointerup', 'pointercancel'].forEach((n) => fr.addEventListener(n, () => { glisse = false; }));
  const clavier = (v) => { if (!M || v.metaKey || v.ctrlKey || v.altKey || /SELECT|INPUT/.test(v.target.tagName)) return; if (v.key === ' ' && v.target.tagName !== 'BUTTON') lire(); else if (v.key === 'ArrowRight') va(Math.floor(t) + (v.shiftKey ? 20 : 2)); else if (v.key === 'ArrowLeft') va(Math.floor(t) - (v.shiftKey ? 20 : 2)); else if (v.key === 'n') pas(1); else if (v.key === 'p') pas(-1); else return; v.preventDefault(); };
  addEventListener('keydown', clavier);

  T = new Terrain(cv, { L: h.longueur, l: h.largeur, hauteurMax: () => (innerWidth < 640 ? Math.max(330, innerHeight - 424) : Math.max(330, innerHeight - 412)), marge: 3 }); T.fond(); const ro = new ResizeObserver(() => { if (M && fr.clientWidth !== FW) peintFrise(); }); ro.observe(fr);
  litMatch(h).then((m) => { if (parti) return; M = m; e('.charge').remove(); T.surTaille = () => T.match(M, t, opt); liste(); peintFrise(); const d = depart === 'm' ? (M.tirs.find((s) => s.im === 24163) || M.tirs.find((s) => s.but) || M.tirs[0]).i - 24 : /^\d+$/.test(depart || '') ? +depart : Math.max(0, (M.moments[0]?.i ?? 0) - AVANT); va(d); document.fonts.ready.then(() => { if (!parti) { peintFrise(); T.match(M, t, opt); } }); if (!calme) lire(true); }).catch(() => { if (!parti) e('.charge').innerHTML = 'Ce match ne se charge pas. Vérifiez la connexion, puis rouvrez-le.'; });
  return () => { parti = true; joue = false; cancelAnimationFrame(raf); removeEventListener('keydown', clavier); ro.disconnect(); T.fin(); };
}
