/* Premier écran : le logo planté dans les dunes, le nom debout dans le sable, un grand soleil.
   Le jour se lève à l'arrivée ; le curseur ou le doigt déplace le soleil et trace un sillon dans le sable ; le défilement fait tomber la nuit.
   Le logo occupe exactement la place donnée par CADRE (torch.js) : le film 3D (hero3d.js) le reprend au même endroit. */
import { NOM } from './nom-data.js';
import { trait, tige, etoile, coupe, tete } from './signe3d.js';
const mix = (a, b, v) => a + (b - a) * v, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = (v) => { v = clamp(v); return v * v * (3 - 2 * v); };
const F = 3.17, OEIL = .76, DEMI = Math.tan(Math.PI / 12) * 3000; // focale, hauteur de l'œil, demi-hauteur du cadre de hero3d
const Z_LOGO = 22;

// ---- relief : la même fonction en JavaScript (poser les lettres) et en GLSL (dessiner le sable) ----
const sm = (a, b, v) => ease((v - a) / (b - a));
function crete(x, d, l, a, b, k) { const c = Math.cos(a), s = Math.sin(a), q = (x * c + d * s) / l + .32 * Math.sin((d * c - x * s) / l * 1.9 + b) + .13 * Math.sin((d * c - x * s) / l * 4.3 + b * 2.7) + b, n = Math.floor(q), t = q - n, e = t < .7 ? t / .7 : (1 - t) / .3; return e * (.45 + .55 * e * (2 - e)) * (.62 + .38 * Math.sin(n * 2.4 + k)); }
function relief(x, d, M) {
  const g = Math.exp(-((x - M[0]) ** 2 / 34 + (d - M[1]) ** 2 / 20));
  return .035 * Math.sin(x * .55 + d * .4 + 1) * sm(2, 5, d) + .05 * Math.sin(x * .21 - d * .5) * (1 - .75 * Math.exp(-((d - 8) ** 2) / 40))
    + sm(13, 34, d) * 1.5 * crete(x, d, 15, 1.05, .35, 1) + sm(30, 90, d) * 4.6 * crete(x, d, 47, 1.3, .1, 2.2) + sm(90, 260, d) * 11 * crete(x, d, 130, 1.42, .62, .4)
    + sm(.42, 1.0, Math.abs(x + .5) / d) * sm(5, 12, d) * .9 + M[2] * g;
}
const SOL = `
  uniform vec3 uM;
  float crete(float x, float d, float l, float a, float b, float k){ float c=cos(a), s=sin(a), w=(d*c-x*s)/l, q=(x*c+d*s)/l+.32*sin(w*1.9+b)+.13*sin(w*4.3+b*2.7)+b, n=floor(q), t=q-n, e=t<.7?t/.7:(1.-t)/.3; return e*(.45+.55*e*(2.-e))*(.62+.38*sin(n*2.4+k)); }
  float relief(vec2 p){ float x=p.x, d=p.y; float g=exp(-((x-uM.x)*(x-uM.x)/34.+(d-uM.y)*(d-uM.y)/20.));
    float h=.035*sin(x*.55+d*.4+1.)*smoothstep(2.,5.,d)+.05*sin(x*.21-d*.5)*(1.-.75*exp(-(d-8.)*(d-8.)/40.));
    if(d>13.) h+=smoothstep(13.,34.,d)*1.5*crete(x,d,15.,1.05,.35,1.);
    if(d>30.) h+=smoothstep(30.,90.,d)*4.6*crete(x,d,47.,1.3,.1,2.2);
    if(d>90.) h+=smoothstep(90.,260.,d)*11.*crete(x,d,130.,1.42,.62,.4);
    return h+smoothstep(.42,1.,abs(x+.5)/d)*smoothstep(5.,12.,d)*.9+uM.z*g; }`;

const CIEL = `
  uniform vec3 uS, uL; uniform float uJ, uFin, uT;
  const vec3 NUIT=vec3(.055,.043,.035), ENCRE=vec3(.078,.067,.059), CREME=vec3(.933,.918,.863);
  vec3 trois(vec3 n, vec3 a, vec3 j){ return uJ<.5 ? mix(n,a,smoothstep(0.,1.,uJ*2.)) : mix(a,j,smoothstep(0.,1.,uJ*2.-1.)); }
  float al(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
  float br(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(al(i),al(i+vec2(1,0)),f.x),mix(al(i+vec2(0,1)),al(i+vec2(1,1)),f.x),f.y); }
  vec3 horizon(){ return trois(vec3(.105,.062,.052), vec3(.89,.31,.17), vec3(.972,.80,.61)); }
  vec3 ciel(vec3 d, float net){
    float y=d.y/max(.08,length(d.xz)), g=clamp(y/.42,0.,1.);
    vec3 c=mix(horizon(), trois(NUIT, vec3(.20,.075,.07), vec3(.925,.888,.81)), pow(g,.62));
    float a=acos(clamp(dot(d,uS),-1.,1.)), jour=smoothstep(.04,.4,uJ);
    c=mix(c, trois(c, vec3(.98,.42,.2), vec3(.96,.62,.42)), jour*(.75*exp(-a*a*26.)+.25*exp(-a*3.2)));
    float nu=0.; if(net>.5){ float n=br(vec2(d.x/max(.1,-d.z)*2.2+uT*.012, y*34.))*.6+br(vec2(d.x/max(.1,-d.z)*5.+uT*.02, y*70.+7.))*.4;
    nu=smoothstep(.56,.86,n)*smoothstep(.0,.05,y)*smoothstep(.36,.12,y); }
    float bord=mix(.05, max(fwidth(a)*1.2,.0006), net), R=.118, di=(1.-smoothstep(R-bord,R+bord,a))*jour;
    vec3 so=mix(vec3(.93,.36,.21), vec3(.875,.235,.14), clamp((d.y-uS.y)/R*.5+.5,0.,1.));
    c=mix(c, so, di);
    c=mix(c, mix(c, trois(c, vec3(.97,.46,.26), vec3(.985,.86,.72)), .75), nu*jour*.62);
    return c; }
  vec3 finir(vec3 c, vec2 px){ return mix(c, NUIT, uFin) + (al(px*.0137+fract(uT)*.7)-.5)*.011; }`;

// adoucit les courbes (angles faibles) en gardant les arêtes nettes
function lisse(geo) {
  const p = geo.attributes.position.array, n = geo.attributes.normal.array, v = new Map(), cle = (i) => Math.round(p[i] * 2e4) + ',' + Math.round(p[i + 1] * 2e4) + ',' + Math.round(p[i + 2] * 2e4), f = n.slice();
  for (let i = 0; i < p.length; i += 3) { const k = cle(i); v.has(k) ? v.get(k).push(i) : v.set(k, [i]); }
  for (let i = 0; i < p.length; i += 3) { let x = 0, y = 0, z = 0; for (const j of v.get(cle(i))) if (f[i] * f[j] + f[i + 1] * f[j + 1] + f[i + 2] * f[j + 2] > .8) { x += f[j]; y += f[j + 1]; z += f[j + 2]; } const l = Math.hypot(x, y, z) || 1; n[i] = x / l; n[i + 1] = y / l; n[i + 2] = z / l; }
}

export function creerDesert(THREE, renderer, { mobile, calme }) {
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(35, 1, .5, 1200); cam.position.set(0, OEIL, 0);
  const U = { uM: { value: new THREE.Vector3() }, uS: { value: new THREE.Vector3(0, .1, -1) }, uL: { value: new THREE.Vector3(0, .3, -1) }, uJ: { value: 0 }, uFin: { value: 0 }, uT: { value: 0 }, uLeve: { value: 0 },
    uA: { value: new THREE.Vector4() }, uB: { value: new THREE.Vector4() }, uZ: { value: new THREE.Vector4() }, tA: { value: null }, tB: { value: null }, tL: { value: null }, uC: { value: new THREE.Vector4() }, uR: { value: 0 }, tT: { value: null }, uK: { value: 1 }, uTr: { value: 1 } };
  const mat = (o) => new THREE.ShaderMaterial({ uniforms: { ...U, ...o.u }, vertexShader: o.v, fragmentShader: o.f, side: o.side ?? THREE.FrontSide, transparent: !!o.tr, depthWrite: o.dw ?? true, depthTest: o.dt ?? true });

  // ---- ciel ----
  const plein = new THREE.PlaneGeometry(2, 2);
  const ciel = new THREE.Mesh(plein, mat({ dw: false, dt: false, u: { uV: { value: new THREE.Vector3() } }, v: 'uniform vec3 uV; varying vec3 d; void main(){ d=vec3(position.x*uV.x,(position.y-uV.z)*uV.y,-1.); gl_Position=vec4(position.xy,.999,1.); }',
    f: CIEL + `varying vec3 d; void main(){ vec3 q=normalize(d), c=ciel(q,1.); vec2 s=d.xy*95., i=floor(s); float h=al(i+3.1), e=smoothstep(.16,.0,length(fract(s)-.5-.5*(vec2(al(i+9.),al(i+17.))-.5)))*step(.86,h); c+=CREME*e*(.35+.65*al(i+1.7))*(.75+.25*sin(uT*1.6+h*90.))*smoothstep(.34,.0,uJ)*smoothstep(0.,.08,d.y); gl_FragColor=vec4(finir(c,gl_FragCoord.xy),1.); }` }));
  ciel.frustumCulled = false; ciel.renderOrder = -10; scene.add(ciel);

  // ---- ombres du nom et du logo : on remonte du sable vers le soleil jusqu'au plan des lettres ; le flou grandit avec la distance ----
  const OMBRE = `
    uniform sampler2D tA, tB, tL; uniform vec4 uA, uB, uZ, uC; uniform float uR, uLeve;
    float monte(float x){ return (1.-smoothstep(0.,1.,clamp((uLeve-x*.55)/.45,0.,1.))); }
    float mot(sampler2D s, vec4 m, float z, float x0, vec3 p){ float o=0.; for(int i=0;i<2;i++){ float k=z-float(i)*.13*m.z, t=(k-p.z)/uL.z; if(t<0.) continue; vec3 h=p+uL*t; vec2 q=vec2((h.x-m.x)/m.z, (h.y-m.y)/m.z); float r=monte(x0+clamp(q.x/2.1,0.,1.)*uZ.w); q.y+=r*.95; vec2 uv=vec2((q.x+.1)/2.4,(q.y+.1)/1.2); if(q.y<r*.95-.03||uv.x<0.||uv.x>1.||uv.y>1.) continue; o=max(o,textureLod(s,uv,clamp(log2(1.+t*1.7/m.z*3.),1.1,7.)).r); } return smoothstep(.12,.88,o); }
    float ombres(vec3 p){ float o=max(mot(tA,uA,uZ.x,0.,p), mot(tB,uB,uZ.y,uZ.z,p));
      vec3 n=vec3(sin(uR),0.,cos(uR)), c=uC.xyz; float t=dot(c-p,n)/dot(uL,n); if(t>0.){ vec3 h=p+uL*t-c; vec2 q=vec2(dot(h,vec3(cos(uR),0.,-sin(uR))),h.y)/uC.w; vec2 uv=q/720.+.5; if(uv.x>0.&&uv.x<1.&&uv.y>0.&&uv.y<1.) o=max(o,smoothstep(.1,.9,textureLod(tL,uv,clamp(log2(1.+t*1.4),0.,6.)).r)*(1.-smoothstep(6.,15.5,t))); }
      return o; }`;

  // ---- sable ----
  const NX = mobile ? 170 : 320, NZ = mobile ? 260 : 400, pos = new Float32Array((NX + 1) * (NZ + 1) * 3), idx = new Uint32Array(NX * NZ * 6);
  for (let j = 0, k = 0; j <= NZ; j++) for (let i = 0; i <= NX; i++, k += 3) { pos[k] = i / NX * 2 - 1; pos[k + 1] = 0; pos[k + 2] = j / NZ; }
  for (let j = 0, k = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const a = j * (NX + 1) + i, c = a + NX + 1; idx.set([a, a + 1, c, c, a + 1, c + 1], k); k += 6; }
  const gs = new THREE.BufferGeometry(); gs.setAttribute('position', new THREE.BufferAttribute(pos, 3)); gs.setIndex(new THREE.BufferAttribute(idx, 1));
  const sable = new THREE.Mesh(gs, mat({ v: SOL + `uniform float uK; uniform vec3 uL; varying vec3 w; varying float a; varying vec2 pe;
      void main(){ float d=1.7*exp(position.z*5.5), x=position.x*d*uK; float h=relief(vec2(x,d)); w=vec3(x,h,-d); float e0=.008*d; pe=vec2(relief(vec2(x+e0,d))-h, relief(vec2(x,d+e0))-h)/e0;
        // une dune peut cacher le soleil à une autre
        a=1.; float s=.25+d*.02; for(int i=0;i<12;i++){ vec3 q=w+uL*s; float e=q.y-relief(vec2(q.x,-q.z)); a=min(a,clamp(.5+e/s*9.,0.,1.)); s*=1.5; }
        gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,
    f: CIEL + OMBRE + `uniform sampler2D tT; uniform float uK, uTr; varying vec3 w; varying float a; varying vec2 pe;
      float trace(vec2 p){ return texture2D(tT, vec2(p.x/(p.y*uK)*.5+.5, 2./p.y)).r; }
      void main(){ vec2 p=vec2(w.x,-w.z); float d=p.y; vec2 g=pe;
        // rides du vent : plus fines près de l'œil, effacées au loin
        float b0=br(p*.7), v=b0*2.6+br(p*2.1+4.)*.9, f1=(p.y*9.5+p.x*2.2+v*2.4), f2=(p.y*3.1-p.x*.9+v*1.7); float k1=exp(-d*.16), k2=smoothstep(60.,8.,d);
        vec2 dv=vec2(br((p+vec2(.05,0.))*.7)-b0, br((p+vec2(0.,.05))*.7)-b0)*52.;
        g+=(vec2(2.2,9.5)+dv*2.4)*cos(f1)*.0135*k1+(vec2(-.9,3.1)+dv*1.7)*cos(f2)*.016*k2;
        float tr=0.; if(d<24.&&uTr>.0){ float q=.004*d+.006; tr=trace(p); g+=vec2(trace(p+vec2(q,0.))-trace(p-vec2(q,0.)), trace(p+vec2(0.,q))-trace(p-vec2(0.,q)))/(2.*q)*.13; }
        vec3 n=normalize(vec3(-g.x,1.,g.y));
        float dir=dot(n,uL), o=ombres(w), lu=smoothstep(-.03,.62,dir)*a*(1.-o);
        vec3 clair=trois(vec3(.17,.125,.105), vec3(.93,.40,.21), vec3(.985,.79,.56)), sombre=trois(vec3(.06,.045,.038), vec3(.20,.062,.05), vec3(.44,.155,.105));
        vec3 c=mix(sombre, clair, pow(max(lu,1e-4),.72));
        c+=vec3(1.,.55,.32)*pow(max(dir,0.),3.)*a*(1.-o)*.35*smoothstep(.2,.7,uJ);
        c=mix(c, sombre*.8, clamp(-tr,0.,1.)*.35);
        // reflet du soleil sur la crête et quelques grains qui brillent
        vec3 V=normalize(w-vec3(0.,${OEIL},0.)); float ra=pow(max(dot(reflect(V,n),uS),0.),7.); c+=trois(vec3(.03),vec3(.5,.16,.06),vec3(.30,.15,.06))*ra*a*(1.-o);
        vec2 gr=floor(p*vec2(210.,130.)); float pa=step(.9975,fract(sin(dot(gr,vec2(12.9898,78.233)))*43758.5453))*exp(-d*.22); c+=vec3(1.,.86,.66)*pa*k1*a*(1.-o)*(.35+.35*sin(uT*2.+gr.x*3.1))*smoothstep(.3,1.,uJ);
        // brume : le sable se perd dans la lumière de l'horizon
        float br_=1.-exp(-max(0.,d-12.)*.0105); vec3 ho=ciel(normalize(vec3(V.x,.012,V.z)),0.); c=mix(c, ho, br_*.93);
        c*=mix(1., smoothstep(1.3,5.5,d)*.38+.62, .55);
        gl_FragColor=vec4(finir(c,gl_FragCoord.xy),1.); }` }));
  sable.frustumCulled = false; scene.add(sable);

  // ---- laque noire : lettres et logo reflètent le ciel, le sable et le soleil ; la nuit, l'encre devient lumière ----
  const VO = 'varying vec3 w, n; varying vec2 vu; void main(){ vu=uv; vec4 q=modelMatrix*vec4(position,1.); w=q.xyz; n=mat3(modelMatrix)*normal; gl_Position=projectionMatrix*viewMatrix*q; }';
  const laque = (t, masque) => mat({ side: THREE.DoubleSide, u: { uType: { value: t }, tM: { value: masque || null } }, v: VO, f: CIEL + `uniform float uType; uniform sampler2D tM; varying vec3 w, n; varying vec2 vu;
      void main(){ ${masque ? 'if(texture2D(tM,vu).g<.5) discard;' : ''} vec3 V=normalize(w-vec3(0.,${OEIL},0.)), N=normalize(n); if(dot(N,V)>0.) N=-N;
        vec3 r=reflect(V,N); float fr=.045+.955*pow(1.-max(dot(-V,N),0.),5.);
        vec3 sab=trois(vec3(.05,.036,.03), vec3(.42,.14,.09), vec3(.80,.47,.30)), env=mix(sab, ciel(normalize(vec3(r.x,abs(r.y)+.01,r.z)),0.), smoothstep(-.12,.1,r.y));
        float cle=max(dot(N,normalize(vec3(-.62,.5,.6))),0.), sol=max(dot(N,uL),0.);
        vec3 nuit=mix(vec3(.36,.29,.25), vec3(.96,.93,.87), pow(cle,.8)), c;
        if(uType>1.5){ // l'étoile s'allume quand le soleil passe derrière elle
          float a=acos(clamp(dot(V,uS),-1.,1.)), dv=(1.-smoothstep(.10,.16,a))*smoothstep(.3,.8,uJ);
          vec3 ro=mix(vec3(.62,.13,.085), vec3(.96,.36,.24), pow(cle,.7)); c=mix(ro, mix(vec3(.99,.80,.62), vec3(1.,.97,.90), pow(cle,.6)), dv)+env*fr*.25; }
        else { vec3 jour=ENCRE*(.42+.5*cle)+env*(fr*.9+.012)+vec3(1.,.5,.3)*pow(sol,2.)*.55; float dn=uType>.5?smoothstep(.42,.05,uJ):0.; c=mix(jour, nuit, dn); if(uType<.5) c=mix(c, ENCRE*.35+env*fr*.5, smoothstep(.3,.0,uJ)); }
        c=mix(c, horizon(), (1.-exp(-max(0.,-w.z-12.)*.0105))*.16*smoothstep(.1,.6,uJ));
        gl_FragColor=vec4(finir(c,gl_FragCoord.xy),1.); }` });
  const encre = laque(0), mots = Object.values(NOM).map((L) => {
    const g = new THREE.Group(); scene.add(g);
    L.forEach((cs) => { // chaque lettre est un volume à part : elles sortent du sable l'une après l'autre
      const formes = [], creux = []; let x0 = 9, x1 = -9;
      for (const [plein, v] of cs) { const pts = []; for (let i = 0; i < v.length; i += 2) { pts.push(new THREE.Vector2(v[i] / 1000, v[i + 1] / 1000)); x0 = Math.min(x0, v[i] / 1000); x1 = Math.max(x1, v[i] / 1000); } if (plein) formes.push(new THREE.Shape(pts)); else creux.push(new THREE.Path(pts)); }
      const gros = formes.reduce((a, b) => (Math.abs(THREE.ShapeUtils.area(a.getPoints())) > Math.abs(THREE.ShapeUtils.area(b.getPoints())) ? a : b)); gros.holes = creux;
      const geo = new THREE.ExtrudeGeometry(formes, { depth: .13, bevelEnabled: true, bevelThickness: .008, bevelSize: .005, bevelOffset: -.004, bevelSegments: 2, curveSegments: 1 }); geo.translate(0, 0, -.138); lisse(geo);
      const m = new THREE.Mesh(geo, encre); m.userData.x = (x0 + x1) / 2; m.frustumCulled = false; g.add(m);
    });
    // silhouette du mot, pour son ombre
    const c = document.createElement('canvas'); c.width = mobile ? 1024 : 2048; c.height = c.width / 2; const x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, c.width, c.height); x.setTransform(c.width / 2.4, 0, 0, -c.height / 1.2, c.width * .1 / 2.4, c.height * (1.1 / 1.2)); x.fillStyle = '#fff';
    L.forEach((cs) => { x.beginPath(); cs.forEach(([, v]) => { for (let i = 0; i < v.length; i += 2) x[i ? 'lineTo' : 'moveTo'](v[i] / 1000, v[i + 1] / 1000); x.closePath(); }); x.fill('evenodd'); });
    const t = new THREE.CanvasTexture(c); t.anisotropy = 8; return { g, t };
  });
  U.tA.value = mots[0].t; U.tB.value = mots[1].t;
  const gl_ = [trait(THREE), tige(THREE), etoile(THREE)], monument = new THREE.Group(); scene.add(monument);
  gl_[1].userData.tracer(1); const mo = [new THREE.Mesh(gl_[0], laque(1, coupe(THREE))), new THREE.Mesh(gl_[1], laque(1)), new THREE.Mesh(gl_[2], laque(2))]; mo[2].position.set(tete[0], tete[1], 14); mo.forEach((m) => { m.frustumCulled = false; monument.add(m); });
  { // silhouette du logo
    const rt = new THREE.WebGLRenderTarget(1024, 1024, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }), s = new THREE.Scene(), b = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }), o = new THREE.OrthographicCamera(-360, 360, 360, -360, -500, 500);
    gl_.forEach((g, i) => { const m = new THREE.Mesh(g, b); if (i === 2) m.position.set(tete[0], tete[1], 0); s.add(m); }); renderer.setRenderTarget(rt); renderer.setClearColor(0, 1); renderer.clear(); renderer.render(s, o); renderer.setRenderTarget(null); renderer.setClearColor(0, 0); U.tL.value = rt.texture;
  }

  // ---- sable porté par le vent ----
  const NP = calme ? 0 : mobile ? 260 : 700, pp = new Float32Array(NP * 3); for (let i = 0; i < NP * 3; i++) pp[i] = Math.random();
  const gp = new THREE.BufferGeometry(); gp.setAttribute('position', new THREE.BufferAttribute(pp, 3));
  const vent = new THREE.Points(gp, mat({ tr: true, dw: false, u: { uPx: { value: 1 } }, v: SOL + `uniform float uT, uK, uPx; varying float o; void main(){ float d=mix(3.,20.,position.z*position.z), x=(fract(position.x+uT*(.018+.03*position.y)*4./sqrt(d))*2.-1.)*d*uK*1.1; float y=relief(vec2(x,d))+pow(position.y,2.5)*1.5+.04+.05*sin(uT*1.4+position.x*60.); vec4 q=viewMatrix*vec4(x,y,-d,1.); gl_Position=projectionMatrix*q; gl_PointSize=clamp(uPx*.017/d,1.,5.*uPx/900.); o=(1.-position.y)*.75; }`,
    f: CIEL + 'varying float o; void main(){ float l=length(gl_PointCoord-.5); gl_FragColor=vec4(mix(vec3(1.,.62,.38),vec3(1.,.90,.76),smoothstep(.5,1.,uJ)), smoothstep(.5,.1,l)*o*smoothstep(.12,.7,uJ)*(1.-uFin)); }' }));
  vent.frustumCulled = false; if (NP) scene.add(vent);

  // ---- sillon laissé par le geste, que le vent rebouche ----
  const TR = mobile ? 768 : 1280, opt = { type: THREE.HalfFloatType, format: THREE.RGBAFormat, depthBuffer: false }, peut = renderer.extensions.has('EXT_color_buffer_float') || renderer.extensions.has('EXT_color_buffer_half_float');
  let ra = peut && new THREE.WebGLRenderTarget(TR, TR, opt), rb = peut && new THREE.WebGLRenderTarget(TR, TR, opt); U.uTr.value = peut ? 1 : 0;
  const trs = new THREE.Scene(), trm = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { s: { value: null }, uK: U.uK, a: { value: new THREE.Vector2() }, b: { value: new THREE.Vector2() }, r: { value: .1 }, on: { value: 0 }, use: { value: .999 } }, vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }',
    fragmentShader: `uniform sampler2D s; uniform vec2 a,b; uniform float uK,r,on,use; varying vec2 v; void main(){ float h=texture2D(s,v).r*use; float d=2./max(.02,v.y); vec2 p=vec2((v.x*2.-1.)*d*uK,d), e=b-a; float t=clamp(dot(p-a,e)/max(1e-6,dot(e,e)),0.,1.), l=length(p-a-e*t)/r;
      float f=-exp(-l*l)+.5*exp(-(l-1.75)*(l-1.75)/.3); if(on>.5&&l<3.) h=l<1.15?min(h,f):(h<-.06?h:max(h,f)); gl_FragColor=vec4(h,0.,0.,1.); }` }); { const q = new THREE.Mesh(plein, trm); q.frustumCulled = false; trs.add(q); }
  const file = []; let der = null;
  const auSol = (nx, ny) => { let d = OEIL * F / Math.max(.03, hor - ny); for (let i = 0; i < 3; i++) d = (OEIL - relief(nx * asp / F * d, d, M)) * F / Math.max(.03, hor - ny); return d > 1.6 && d < 24 && ny < hor - .06 ? [nx * asp / F * d, d] : null; };
  const trait_ = (nx, ny) => { const p = auSol(nx, ny); if (!p) { der = null; return; } if (der && Math.hypot(p[0] - der[0], p[1] - der[1]) > .015) file.push([der, p]); if (!der || Math.hypot(p[0] - der[0], p[1] - der[1]) > .015) der = p; };
  function sillons(ref) {
    if (!peut) return; const n = Math.max(1, Math.min(6, file.length));
    for (let i = 0; i < n; i++) { const s = file.shift(); trm.uniforms.on.value = s ? 1 : 0; if (s) { trm.uniforms.a.value.set(...s[0]); trm.uniforms.b.value.set(...s[1]); trm.uniforms.r.value = .035 + .013 * s[1][1]; } trm.uniforms.use.value = i ? 1 : ref; trm.uniforms.s.value = ra.texture; renderer.setRenderTarget(rb); renderer.render(trs, cam); [ra, rb] = [rb, ra]; }
    renderer.setRenderTarget(null); U.tT.value = ra.texture; if (file.length > 60) file.splice(0, file.length - 60);
  }

  // ---- mise en place : tout part de l'écran, puis se traduit en mètres de sable ----
  let asp = 1, hor = -.28, M = [0, 0, 0], logo = { x: .4, y: .2 }, posés = [];
  function taille(w, h) {
    asp = w / h; const etroit = asp < .9, tel = etroit; hor = tel ? -.12 : -.3;
    cam.aspect = asp; cam.updateProjectionMatrix(); const P = cam.projectionMatrix.elements; P[0] = F / asp; P[5] = F; P[9] = -hor; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    ciel.material.uniforms.uV.value.set(asp / F, 1 / F, hor); U.uK.value = asp / F * 1.12; vent.material.uniforms.uPx.value = h * renderer.getPixelRatio();
    // le logo, à la place exacte de CADRE
    const demi = DEMI * asp, z = (etroit ? Math.min(.54, demi / 690) : Math.min(1.06, demi / 1230)) * CADRE.e, e = z / DEMI * Z_LOGO / F; logo.x = etroit ? CADRE.mx : CADRE.x; logo.y = (etroit ? CADRE.my : CADRE.y(z)) / DEMI; logo.r = 330 * z / DEMI;
    const X = logo.x * asp / F * Z_LOGO, Y = OEIL + (logo.y - hor) / F * Z_LOGO; monument.position.set(X, Y, -Z_LOGO); monument.scale.setScalar(e);
    M = [X, Z_LOGO, 0]; M[2] = Y - 331 * e + .05 * 660 * e - relief(X, Z_LOGO, M); U.uM.value.set(...M); U.uC.value.set(X, Y, -Z_LOGO, e);
    // le nom : une ligne sur grand écran, deux rangs sur téléphone
    const pad = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--pad')) || Math.max(20, Math.min(56, w * .04)), util = w - 2 * pad; let em, L;
    if (tel) { em = Math.min(util / 2.12, h * .175); L = [[pad, .815 * h, em], [w - pad - 1.95 * em, .94 * h, em]]; }
    else { em = Math.min(util / 4.2, h * .36); const g = Math.max(pad, (w - 4.2 * em) / 2); L = [[g, .862 * h, em], [w - g - 1.955 * em, .862 * h, em]]; }
    posés = L.map(([x, y, em], i) => { const nx = x / w * 2 - 1, ny = 1 - y / h * 2, s = em / h * 2; let d = OEIL * F / (hor - ny), b = 0; for (let k = 0; k < 4; k++) { b = 0; for (let q = 0; q < 8; q++) for (const a of [0, .5]) b += relief((nx + s * 2 / asp * q / 7) * asp / F * (d - a), d - a, M) / 16; b += .012; d = (OEIL - b) * F / (hor - ny); }
      const e = s * d / F, X = nx * asp / F * d; mots[i].g.position.set(X, b, -d); mots[i].g.scale.setScalar(e); (i ? U.uB : U.uA).value.set(X, b, e, 0); return d; });
    U.uZ.value.set(-posés[0], -posés[1], tel ? .25 : .5, tel ? .75 : .5); der = null;
    if (peut) for (const r of [ra, rb]) { renderer.setRenderTarget(r); renderer.setClearColor(0, 1); renderer.clear(); renderer.setRenderTarget(null); renderer.setClearColor(0, 0); }
  }

  // ---- le temps qui passe ----
  let jour = calme ? 1 : 0, leve = calme ? 1 : 0, sx = null, sy = 0, cibleX = null, cibleY = 0, dernier = -1e9, t0 = 0, geste = 0;
  const viser = (nx, ny, now) => { cibleX = clamp(nx, asp < .9 ? -.7 : -.22, asp < .9 ? .8 : .86); cibleY = clamp(ny, hor + .03, .5); dernier = now; };
  function image(now, dt, { cu, yaw, rx, ry, part }) {
    if (part && !calme) { if (!t0) t0 = now; const k = (now - t0) / 1000; jour = ease(k / 3.4); leve = clamp((k - .7) / 2.9); }
    const nuit = ease((cu - .06) / .34), J = jour * (1 - nuit), repos = now - dernier > 5000;
    const dx = logo.x + (asp < .9 ? .26 : .115), dy = logo.y - logo.r * (asp < .9 ? .42 : .1), der_ = calme ? 0 : Math.sin(now / 5200) * (asp < .9 ? .3 : .1);
    const vx = cibleX !== null && !repos ? cibleX : dx + der_, vy = cibleX !== null && !repos ? cibleY : dy + (calme ? 0 : Math.sin(now / 7100) * .04);
    const k = 1 - Math.pow(repos ? .985 : .94, dt / 16.67); if (sx === null) { sx = dx; sy = dy; } sx += (vx - sx) * k; sy += (vy - sy) * k;
    const bas = (1 - ease(jour * 1.05)) + nuit, y = mix(sy, hor - .5, clamp(bas));
    U.uS.value.set(sx * asp / F, (y - hor) / F, -1).normalize();
    const az = Math.atan(sx * asp / F) * 1.25, el = clamp(.155 + (y - hor) * .3, .12, .5); U.uL.value.set(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el));
    U.uJ.value = J; U.uFin.value = ease((cu - .36) / .16); U.uT.value = calme ? 0 : now / 1000; U.uLeve.value = leve; U.uR.value = yaw;
    monument.rotation.set(rx, yaw, 0); 
    mots.forEach((m, i) => m.g.children.forEach((l) => { const x = (i ? U.uZ.value.z : 0) + l.userData.x / 2.1 * U.uZ.value.w; l.position.y = -(1 - ease((leve - x * .55) / .45)) * .95; }));
    // sans curseur, une première courbe se trace toute seule pour montrer que le sable répond
    if (!calme && t0 && geste < 1 && now - t0 > 3000) { geste = Math.min(1, (now - t0 - 3000) / 2200); if (dernier < t0) { const g = ease(geste), tel = asp < .9; trait_(mix(-.75, .8, g), (tel ? -.52 : -.86) + Math.sin(g * 7.5) * (tel ? .05 : .055)); } }
    sillons(Math.pow(.9988, dt / 16.67));
    renderer.render(scene, cam);
    return J;
  }
  return { taille, image, pointe: (nx, ny, now) => { viser(nx, ny, now); if (!calme) trait_(nx, ny); }, leve: () => { der = null; } };
}
