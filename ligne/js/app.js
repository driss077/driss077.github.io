/* La ligne : navigation, liste des matchs, installation. Chaque écran est une fonction qui remplit #vue et rend de quoi se fermer. */
import { $, $$, C, annonce, calme, jour, litMatch, nb, pc, vir } from './outils.js';
import { Terrain } from './terrain.js';
import { ecranMatch } from './match.js';
import { ecranEquipes } from './equipes.js';
import { ecranSimulateur } from './simulateur.js';
import { ecranEtude } from './etude.js';

const vue = $('#vue'); let ferme = null, D = null, passage = 0;

export const vignette = (h) => { const w = 200, m = 22, b = (l, s) => l.map((v, k) => v > .04 ? `<rect x="${k * 4}" y="${s > 0 ? m - v * 32 : m + 1}" width="3" height="${(v * 32).toFixed(1)}" rx="1"/>` : '').join(''); return `<svg class="vignette" viewBox="0 0 ${w} 44" preserveAspectRatio="none" aria-hidden="true"><g class="dom">${b(h.vignette[0], 1)}</g><g class="ext">${b(h.vignette[1], -1)}</g></svg>`; };

function ecranMatchs(racine) {
  const eq = [...D.equipes].sort((a, b) => a.nom.localeCompare(b.nom)), R = D.resultats.mesures.recul.cinq;
  racine.innerHTML = `<section class="une">
    <div class="une__txt"><h1>Revoir un match depuis la défense.</h1><p>Vingt matchs professionnels rejoués vus de dessus. La ligne défensive en jaune, le risque de tir calculé deux fois par seconde, et les moments où elle recule trop vite.</p><p class="actions"><a class="bouton jaune" href="#/match/2006363/m">Voir ce but</a><a class="bouton creux" href="#/simulateur">Déplacer une défense</a></p></div>
    <a class="une__jeu" href="#/match/2006363/m" aria-label="Ouvrir Melbourne Victory contre Central Coast"><canvas></canvas></a>
  </section>
  <section class="page">
    <div class="liste-t"><h2>Les matchs</h2><label class="choix"><span>Équipe</span><select><option value="">Toutes</option>${eq.map((q) => `<option value="${q.id}">${q.nom}</option>`).join('')}</select></label></div>
    <p class="aide">Les barres montrent le risque de tir au fil du match : équipe à domicile vers le haut, équipe à l’extérieur vers le bas.</p>
    <ol class="matchs">${D.matchs.map((h) => `<li data-e="${h.equipes.map((q) => q.id).join(' ')}"><a href="#/match/${h.id}"><span class="m-date">${jour(h.date, { day: 'numeric', month: 'short', year: 'numeric' })}<small>${h.ville}</small></span><span class="m-eq"><b><i class="p-dom"></i>${h.equipes[0].nom}</b><b><i class="p-ext"></i>${h.equipes[1].nom}</b></span><span class="m-sc"><b>${h.score[0]}</b><b>${h.score[1]}</b></span>${vignette(h)}<span class="m-nb"><b>${h.moments[0] + h.moments[1]}</b> moments à revoir</span></a></li>`).join('')}</ol>
    <p class="aide bas">Championnat d’Australie 2024-2025, données ouvertes de SkillCorner.</p>
  </section>`;
  const sel = $('select', racine); sel.addEventListener('change', () => $$('.matchs li', racine).forEach((l) => { l.hidden = sel.value && !l.dataset.e.split(' ').includes(sel.value); }));
  // la une : le but de Fornaroli, en boucle
  const T = new Terrain($('canvas', racine), { hauteurMax: () => Math.max(320, innerHeight * .62), marge: 3 }); T.fond(); let M = null, id = 0, t = 0, deb = 0, fin = 0, avant = 0, vu = true;
  const image = (n) => { id = requestAnimationFrame(image); if (!vu) { avant = n; return; } t += Math.min(80, n - avant) / 1000 * 1.7; avant = n; if (t > fin + 2) t = deb; T.match(M, Math.min(t, fin)); };
  T.surTaille = () => M && T.match(M, Math.min(t, fin)); const io = new IntersectionObserver((e) => { vu = e[0].isIntersecting; }); io.observe($('canvas', racine));
  let parti = false; litMatch(D.matchs.find((h) => h.id === '2006363')).then((m) => { if (parti) return; M = m; fin = m.tirs.find((s) => s.im === 24163).i; deb = fin - 22; t = calme ? fin - 5 : deb; T.match(M, t); if (!calme) { avant = performance.now(); id = requestAnimationFrame(image); } }).catch(() => {});
  return () => { parti = true; cancelAnimationFrame(id); io.disconnect(); T.fin(); };
}

const ECRANS = { matchs: ['Matchs', ecranMatchs], match: ['Match', ecranMatch], equipes: ['Équipes', ecranEquipes], simulateur: ['Simulateur', ecranSimulateur], etude: ['Étude', ecranEtude] };
async function route() {
  const n = ++passage, [nom = 'matchs', ...reste] = location.hash.replace(/^#\/?/, '').split('/'), [titre, ecran] = ECRANS[nom] || ECRANS.matchs;
  if (!D) { try { const r = await fetch('app-donnees.json'); if (!r.ok) throw 0; D = await r.json(); } catch { vue.innerHTML = '<section class="page vide"><h2>Les données ne se chargent pas.</h2><p>Vérifiez la connexion, puis réessayez.</p><button class="bouton" type="button">Réessayer</button></section>'; $('button', vue).onclick = route; return; } if (n !== passage) return; }
  if (ferme) { ferme(); ferme = null; } vue.innerHTML = ''; vue.dataset.ecran = ECRANS[nom] ? nom : 'matchs'; document.title = `${titre} · La ligne`; scrollTo(0, 0);
  $$('.menu a').forEach((a) => { const on = a.hash.slice(2) === (nom === 'match' ? 'matchs' : ECRANS[nom] ? nom : 'matchs'); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  ferme = ecran(vue, D, reste); if (n > 1) vue.focus({ preventScroll: true });
}
addEventListener('hashchange', route); route();
$('.saut').addEventListener('click', (e) => { e.preventDefault(); vue.focus(); });

/* installation */
let invite = null; const bi = $('.installer');
addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); invite = e; bi.hidden = false; });
bi.addEventListener('click', async () => { if (!invite) return; invite.prompt(); await invite.userChoice; invite = null; bi.hidden = true; });
addEventListener('appinstalled', () => { bi.hidden = true; annonce('La ligne est installée'); });
if ('serviceWorker' in navigator && isSecureContext) navigator.serviceWorker.register('sw.js').catch(() => {});
