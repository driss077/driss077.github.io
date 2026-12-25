/* Signature animée d'Idrissa Diassé : quatre scènes à l'encre qui finissent toutes sur le signe et le nom. */
(function () {
'use strict';
const S = [[248.0, 150.0, 8.0], [252.1, 149.1, 9.0], [256.3, 148.2, 10.1], [260.4, 147.3, 11.1], [264.6, 146.3, 12.1], [268.7, 145.4, 13.1], [272.9, 144.5, 14.1], [277.0, 143.7, 15.0], [281.2, 142.8, 15.9], [285.3, 141.9, 16.8], [289.5, 141.1, 17.6], [293.6, 140.2, 18.3], [297.8, 139.4, 19.0], [302.0, 138.6, 19.5], [306.1, 137.8, 20.0], [310.3, 137.1, 20.3], [314.5, 136.3, 20.7], [318.6, 135.7, 20.9], [322.8, 135.1, 21.2], [327.0, 134.5, 21.4], [331.2, 134.1, 21.7], [335.4, 133.8, 21.9], [339.7, 133.6, 22.3], [343.9, 133.4, 22.6], [348.1, 133.4, 23.1], [352.3, 133.4, 23.5], [356.6, 133.5, 24.1], [360.8, 133.6, 24.6], [365.1, 133.7, 25.2], [369.3, 133.9, 25.8], [373.5, 134.2, 26.4], [377.8, 134.4, 27.0], [382.0, 134.7, 27.6], [386.2, 135.1, 28.3], [390.4, 135.5, 29.0], [394.6, 136.0, 29.8], [398.8, 136.5, 30.5], [403.0, 137.1, 31.4], [407.2, 137.8, 32.2], [411.3, 138.7, 33.2], [415.4, 139.6, 34.1], [419.5, 140.6, 35.2], [423.6, 141.8, 36.3], [427.6, 143.1, 37.5], [431.6, 144.5, 38.7], [435.5, 146.0, 40.1], [439.4, 147.7, 41.5], [443.2, 149.5, 43.0], [447.0, 151.3, 44.5], [450.7, 153.3, 46.2], [454.4, 155.4, 47.9], [458.0, 157.6, 49.7], [461.6, 159.8, 51.5], [465.1, 162.1, 53.4], [468.6, 164.5, 55.3], [472.1, 166.9, 57.3], [475.5, 169.5, 59.3], [478.8, 172.0, 61.3], [482.1, 174.7, 63.3], [485.4, 177.4, 65.3], [488.6, 180.2, 67.3], [491.7, 183.0, 69.3], [494.8, 185.9, 71.3], [497.8, 188.9, 73.2], [500.7, 192.0, 75.1], [503.5, 195.1, 77.0], [506.3, 198.3, 78.8], [508.9, 201.6, 80.6], [511.5, 204.9, 82.3], [514.0, 208.3, 84.0], [516.4, 211.8, 85.6], [518.7, 215.4, 87.2], [520.9, 219.0, 88.7], [522.9, 222.6, 90.1], [524.9, 226.4, 91.5], [526.8, 230.1, 92.8], [528.7, 234.0, 94.1], [530.4, 237.8, 95.4], [532.0, 241.7, 96.6], [533.6, 245.6, 97.8], [535.1, 249.6, 98.9], [536.5, 253.6, 100.0], [537.8, 257.6, 101.1], [539.0, 261.7, 102.1], [540.2, 265.7, 103.1], [541.3, 269.8, 104.1], [542.3, 273.9, 105.0], [543.2, 278.1, 105.8], [544.1, 282.2, 106.6], [544.8, 286.4, 107.4], [545.5, 290.5, 108.1], [546.1, 294.7, 108.7], [546.6, 298.9, 109.3], [547.0, 303.1, 109.8], [547.3, 307.4, 110.3], [547.5, 311.6, 110.6], [547.6, 315.8, 111.0], [547.6, 320.0, 111.2], [547.5, 324.3, 111.4], [547.3, 328.5, 111.5], [547.0, 332.7, 111.5], [546.6, 336.9, 111.5], [546.1, 341.1, 111.4], [545.5, 345.3, 111.2], [544.8, 349.5, 111.0], [544.1, 353.6, 110.7], [543.3, 357.8, 110.3], [542.3, 361.9, 109.9], [541.3, 366.0, 109.5], [540.3, 370.1, 109.0], [539.1, 374.2, 108.4], [537.9, 378.3, 107.8], [536.7, 382.3, 107.2], [535.3, 386.3, 106.5], [533.9, 390.3, 105.8], [532.4, 394.3, 105.1], [530.9, 398.2, 104.3], [529.3, 402.1, 103.5], [527.6, 406.0, 102.6], [525.9, 409.9, 101.7], [524.1, 413.7, 100.8], [522.2, 417.5, 99.9], [520.3, 421.3, 98.9], [518.3, 425.0, 98.0], [516.2, 428.7, 96.9], [514.1, 432.4, 95.9], [511.9, 436.0, 94.8], [509.6, 439.6, 93.7], [507.3, 443.1, 92.6], [504.9, 446.6, 91.4], [502.4, 450.0, 90.2], [499.8, 453.4, 89.0], [497.2, 456.7, 87.7], [494.6, 460.0, 86.3], [491.8, 463.2, 85.0], [489.0, 466.4, 83.5], [486.2, 469.5, 82.1], [483.3, 472.6, 80.6], [480.3, 475.6, 79.1], [477.3, 478.6, 77.6], [474.3, 481.6, 76.1], [471.2, 484.5, 74.5], [468.0, 487.3, 72.9], [464.9, 490.1, 71.3], [461.7, 492.9, 69.7], [458.4, 495.6, 68.2], [455.1, 498.3, 66.6], [451.8, 501.0, 65.0], [448.5, 503.6, 63.4], [445.1, 506.1, 61.8], [441.7, 508.7, 60.3], [438.3, 511.1, 58.8], [434.8, 513.6, 57.2], [431.3, 516.0, 55.8], [427.8, 518.3, 54.3], [424.2, 520.6, 52.9], [420.7, 522.9, 51.5], [417.0, 525.1, 50.2], [413.4, 527.3, 48.8], [409.7, 529.4, 47.6], [406.0, 531.5, 46.3], [402.3, 533.5, 45.2], [398.5, 535.4, 44.0], [394.7, 537.3, 42.9], [390.9, 539.1, 41.8], [387.1, 540.9, 40.7], [383.2, 542.6, 39.7], [379.3, 544.2, 38.7], [375.3, 545.7, 37.7], [371.4, 547.2, 36.8], [367.4, 548.7, 35.9], [363.4, 550.1, 35.0], [359.4, 551.4, 34.1], [355.3, 552.7, 33.3], [351.2, 553.9, 32.5], [347.2, 555.0, 31.7], [343.1, 556.1, 30.9], [339.0, 557.2, 30.2], [334.9, 558.1, 29.5], [330.7, 559.1, 28.9], [326.6, 560.0, 28.3], [322.4, 560.8, 27.7], [318.3, 561.6, 27.1], [314.1, 562.3, 26.6], [309.9, 563.0, 26.1], [305.7, 563.7, 25.7], [301.5, 564.3, 25.2], [297.3, 564.8, 24.9], [293.1, 565.3, 24.6], [288.9, 565.7, 24.3], [284.7, 566.1, 24.1], [280.4, 566.4, 24.0], [276.2, 566.7, 23.9], [272.0, 566.9, 23.8], [267.7, 567.0, 23.9], [263.5, 567.1, 23.9], [259.3, 567.1, 24.1], [255.0, 567.1, 24.3], [250.8, 567.0, 24.5], [246.6, 566.8, 24.7], [242.3, 566.6, 25.0], [238.1, 566.3, 25.3], [233.9, 565.9, 25.7], [229.7, 565.5, 26.0], [225.5, 565.0, 26.4], [221.3, 564.5, 26.8], [217.1, 563.9, 27.1], [212.9, 563.2, 27.5], [208.7, 562.5, 27.9], [204.6, 561.7, 28.2], [200.4, 560.8, 28.6], [196.3, 559.9, 28.9], [192.2, 558.9, 29.2], [188.1, 557.8, 29.4], [184.0, 556.6, 29.7], [180.0, 555.4, 29.9], [175.9, 554.1, 30.1], [171.9, 552.7, 30.3], [168.0, 551.2, 30.5], [164.0, 549.7, 30.7], [160.1, 548.0, 30.9], [156.3, 546.3, 31.1], [152.4, 544.5, 31.3], [148.6, 542.7, 31.4], [144.9, 540.7, 31.6], [141.2, 538.7, 31.7], [137.5, 536.6, 31.8], [133.8, 534.5, 31.9], [130.2, 532.2, 32.0], [126.7, 529.9, 32.0], [123.2, 527.6, 32.0], [119.7, 525.1, 31.9], [116.3, 522.6, 31.8], [113.0, 520.0, 31.6], [109.7, 517.4, 31.3], [106.5, 514.7, 31.0], [103.3, 511.8, 30.6], [100.2, 508.9, 30.0], [97.3, 506.0, 29.4], [94.4, 502.9, 28.7], [91.6, 499.7, 27.9], [88.9, 496.5, 27.0], [86.3, 493.2, 26.0], [83.9, 489.7, 24.9], [81.5, 486.2, 23.7], [79.3, 482.7, 22.5], [77.1, 479.0, 21.2], [75.0, 475.4, 19.8], [73.0, 471.7, 18.4], [71.0, 467.9, 16.9], [69.1, 464.1, 15.5], [67.2, 460.3, 14.0], [65.3, 456.5, 12.5], [63.4, 452.7, 10.9], [61.6, 448.9, 9.4], [59.7, 445.1, 7.9], [57.8, 441.3, 6.4], [55.9, 437.6, 5.0], [53.9, 433.8, 3.5], [52.0, 430.0, 2.0]];
const CORPS = "M248.9 153.9C253.1 153.5 265.9 152.3 274.3 151.4C282.8 150.6 291.3 149.7 299.6 148.7C307.9 147.7 316.1 146.2 324.2 145.6C332.3 144.9 340.1 144.6 348.2 144.9C356.3 145.2 364.7 146.2 372.8 147.3C380.8 148.4 389.1 149.6 396.7 151.6C404.3 153.6 411.6 155.9 418.3 159.1C425.0 162.4 431.0 166.5 436.8 171.1C442.5 175.8 447.9 181.5 452.8 187.2C457.7 192.9 462.3 199.2 466.2 205.3C470.1 211.3 473.3 217.6 476.1 223.6C478.8 229.6 480.8 235.4 482.6 241.4C484.5 247.5 486.0 253.7 487.3 260.0C488.6 266.4 489.7 273.0 490.5 279.4C491.3 285.8 491.8 292.3 492.1 298.5C492.3 304.7 492.3 310.6 492.1 316.5C491.9 322.4 491.5 328.0 490.8 334.1C490.2 340.1 489.4 346.4 488.2 352.7C487.1 359.1 485.8 365.8 484.2 372.3C482.6 378.8 480.7 385.5 478.6 391.9C476.5 398.4 474.2 404.7 471.6 411.0C469.0 417.2 466.3 423.2 463.0 429.3C459.8 435.5 456.2 441.6 452.2 447.8C448.2 454.0 443.7 460.3 439.0 466.4C434.3 472.5 429.2 478.6 423.9 484.3C418.6 490.1 412.9 495.8 407.0 501.1C401.2 506.3 395.0 511.3 388.6 515.8C382.2 520.3 375.5 524.4 368.5 528.2C361.5 531.9 354.2 535.3 346.7 538.3C339.3 541.3 328.8 544.5 323.7 546.1C318.5 547.8 317.8 547.8 315.8 548.3C313.8 548.8 312.5 549.1 311.8 549.2L315.3 552.1L320.5 555.9L325.9 559.8L343.3 571.7C343.9 571.6 344.9 571.5 347.0 571.1C349.1 570.7 349.9 570.7 355.8 569.5C361.6 568.2 373.4 565.7 382.2 563.3C390.9 560.9 399.8 558.1 408.5 555.1C417.1 552.0 425.8 548.4 434.3 544.8C442.8 541.1 451.2 537.2 459.5 533.0C467.8 528.8 476.1 524.4 484.3 519.4C492.4 514.5 500.6 509.4 508.4 503.5C516.3 497.6 524.2 491.2 531.5 484.1C538.7 477.0 545.8 469.1 552.1 461.1C558.5 453.0 564.3 444.3 569.5 435.6C574.8 426.8 579.5 417.7 583.6 408.3C587.8 399.0 591.5 389.4 594.4 379.3C597.4 369.3 599.9 358.9 601.3 348.2C602.8 337.4 603.5 326.0 603.0 315.1C602.6 304.2 601.1 293.1 598.9 282.6C596.7 272.1 593.6 261.9 589.9 252.0C586.2 242.2 581.9 232.6 576.7 223.4C571.6 214.1 565.8 204.9 559.1 196.5C552.4 188.1 544.5 179.9 536.5 173.0C528.5 166.1 519.6 160.3 511.0 155.1C502.3 149.9 493.4 145.7 484.4 141.8C475.5 137.8 466.4 134.4 457.1 131.5C447.9 128.6 438.2 126.1 428.9 124.4C419.5 122.7 410.0 121.9 401.0 121.4C391.9 120.8 383.1 120.9 374.3 121.0C365.5 121.1 356.9 121.2 348.0 121.8C339.2 122.4 330.1 123.2 321.4 124.6C312.8 126.0 304.3 127.9 296.0 130.1C287.6 132.3 279.5 135.0 271.4 137.7C263.2 140.3 251.2 144.7 247.1 146.1ZM129.3 512.3C128.7 511.9 129.5 512.7 125.9 509.9C122.3 507.2 113.6 500.8 107.8 495.7C102.1 490.7 96.7 485.6 91.4 479.7C86.1 473.9 81.1 467.3 76.0 460.6C70.9 454.0 64.5 445.1 60.7 439.9C56.8 434.7 54.2 431.3 52.9 429.5L51.1 430.5C52.1 433.9 55.0 443.4 57.3 451.0C59.6 458.6 61.8 467.7 64.9 476.0C68.0 484.3 71.2 493.1 75.9 500.9C80.6 508.8 86.6 516.5 93.0 523.1C99.3 529.7 110.4 537.7 114.1 540.7C117.8 543.8 115.2 541.4 115.4 541.6L117.9 537.4L120.5 532.6L123.0 527.7L125.2 522.7L127.4 517.5L129.3 512.3ZM150 318C190 312 224 298 254 276C246 340 244 402 250 456C256 508 278 540 326 572C276 578 226 600 178 644C160 616 126 598 82 592C124 560 144 520 149 466C154 412 154 364 150 318Z";
const TIGE = "M150 318C190 312 224 298 254 276C246 340 244 402 250 456C256 508 278 540 326 572C276 578 226 600 178 644C160 616 126 598 82 592C124 560 144 520 149 466C154 412 154 364 150 318Z";
const ETOILE = "M222 14C224 92 246 130 326 142C252 158 222 196 200 286C194 206 168 172 74 182C156 158 194 116 222 14Z";
const ASTRE = [208, 156], COUPE = 10;
const N = S.length - 1;
const clamp = (v) => Math.max(0, Math.min(1, v));
const ease = (v) => { v = clamp(v); return v < .5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2; };
const back = (v) => { v = clamp(v) - 1; return 1 + 2.7 * v * v * v + 1.7 * v * v; };
const mix = (a, b, v) => a + (b - a) * v;
const at = (p) => { const f = clamp(p) * N, i = Math.min(N - 1, Math.floor(f)), k = f - i; return [0, 1, 2].map((j) => mix(S[i][j], S[i + 1][j], k)); };
// Papier, encre, rouge : la signature se fait à l'encre sur une page
const C = { noir: '#EEEADC', craie: '#14110F', clair: '#D9402A', brume: '#5C5247', bleu: '#B5A98F' };
const CX = 327, corps = new Path2D(CORPS), pTige = new Path2D(TIGE), pEtoile = new Path2D(ETOILE);
const hasard = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const sortie = (v) => 1 - Math.pow(1 - clamp(v), 3);
const rond = (g, x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, Math.max(0, r), 0, Math.PI * 2); g.fill(); };
const essai = document.createElement('canvas').getContext('2d');
const dedans = (x, y) => essai.isPointInPath(corps, x, y);
const dansTete = (x, y) => essai.isPointInPath(pEtoile, x, y);
// L'étoile, centrée en x, y ; k = 1 : sa taille dans le logo
const astre = (g, x, y, k, c = C.clair, r = 0) => { if (k <= 0) return; g.save(); g.translate(x, y); g.rotate(r); g.scale(k, k); g.translate(-ASTRE[0], -ASTRE[1]); g.fillStyle = c; g.fill(pEtoile); g.restore(); };
// Ordre d'écriture, de 0 à 1 : le trait jusqu'à RU, la main se lève, la tige à partir de TI
const RU = .7, TI = .8, HT = 276, BT = 644;
const surAxe = (x, y) => { if (essai.isPointInPath(pTige, x, y)) return TI + (1 - TI) * clamp((y - HT) / (BT - HT)); let m = 1e9, k = 0; S.forEach((s, i) => { const d = Math.hypot(s[0] - x, s[1] - y); if (d < m) { m = d; k = i; } }); return k / N * RU; };
const plume = (q) => { if (q <= RU) return at(q / RU); const f = at(1), h = [205, 296, 60]; if (q < TI) { const k = ease((q - RU) / (TI - RU)); return [mix(f[0], h[0], k), mix(f[1], h[1], k) - Math.sin(k * Math.PI) * 60, 20]; } const k = (q - TI) / (1 - TI); return [mix(205, 178, k), mix(296, 636, k), 60]; };
// Le signe écrit jusqu'à q : la tige coupe le trait au passage
function signe(g, q) {
  const a = clamp(q / RU), b = clamp((q - TI) / (1 - TI)); g.fillStyle = C.craie;
  if (a > .002) {
    const f = a * N, L = [], R = [];
    for (let i = 0; i < f + 1; i++) { const u = Math.min(i, f) / N, c = at(u), m = at(u - .006), n = at(u + .006), d = Math.hypot(n[0] - m[0], n[1] - m[1]) || 1, w = c[2] / 2 * (a < 1 ? Math.pow(clamp((f - u * N) / 24), .7) : 1), x = -(n[1] - m[1]) / d * w, y = (n[0] - m[0]) / d * w; L.push([c[0] + x, c[1] + y]); R.push([c[0] - x, c[1] - y]); }
    g.beginPath(); L.concat(R.reverse()).forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); g.fill();
  }
  if (b > 0) { g.save(); g.beginPath(); g.rect(0, 200, 700, mix(HT, BT + 2, b) - 200); g.clip(); g.lineJoin = 'miter'; g.miterLimit = 6; g.strokeStyle = C.noir; g.lineWidth = COUPE * 2; g.stroke(pTige); g.fillStyle = C.craie; g.fill(pTige); g.restore(); }
}
const logo = (g, a = 1) => { g.globalAlpha = a; g.fillStyle = C.craie; g.fill(corps); astre(g, ...ASTRE, 1); g.globalAlpha = 1; };
// Prépare la toile carrée ; le dessin se fait ensuite dans le repère du signe
function cadre(g, cote, f = 0) {
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.fillStyle = C.noir; g.fillRect(0, 0, cote, cote);
  const k = cote / 1080 * mix(1.1, .98, f); g.setTransform(k, 0, 0, k, cote / 2 - CX * k, cote / 2 - mix(329, 416, f) * k);
}
// « Idrissa Diassé » en tracés : [gauche, droite, contour]
const LETTRES = [[0, 211, "M15 0Q0 0 0 -11Q0 -20 13 -23L36 -27Q57 -31 64 -38Q70 -45 70 -66V-654Q70 -675 64 -682Q57 -689 36 -693L13 -697Q0 -700 0 -709Q0 -720 15 -720H196Q211 -720 211 -709Q211 -700 198 -697L175 -693Q154 -689 148 -682Q141 -675 141 -654V-66Q141 -45 148 -38Q154 -31 175 -27L198 -23Q211 -20 211 -11Q211 0 196 0Z"], [222, 644, "M373 9Q329 9 294 -22Q260 -52 241 -106Q222 -161 222 -233Q222 -317 248 -380Q274 -444 320 -480Q366 -516 424 -516Q438 -516 452 -514Q466 -511 479 -505Q495 -497 495 -512V-640Q495 -658 489 -665Q484 -672 470 -673L444 -676Q433 -678 433 -688Q433 -698 444 -700Q476 -706 495 -714Q515 -722 528 -730Q544 -740 552 -740Q563 -740 563 -724V-95Q563 -53 584 -53Q597 -53 608 -70Q619 -88 619 -130Q619 -146 632 -146Q644 -146 644 -129Q644 -56 619 -24Q594 9 562 9Q533 9 518 -10Q503 -30 498 -57Q497 -65 491 -66Q485 -66 480 -58Q452 -19 429 -5Q406 9 373 9ZM395 -37Q421 -37 443 -54Q466 -72 480 -102Q495 -132 495 -169V-394Q495 -439 474 -465Q454 -491 421 -491Q365 -491 330 -426Q296 -360 296 -247Q296 -144 322 -90Q349 -37 395 -37Z"], [644, 947, "M783 -446Q824 -516 882 -516Q915 -516 931 -496Q947 -477 947 -453Q947 -434 937 -422Q928 -410 908 -410Q892 -410 884 -418Q877 -425 872 -435Q868 -445 862 -452Q856 -460 842 -460Q824 -460 808 -438Q792 -417 781 -381Q771 -345 771 -299V-67Q771 -46 777 -37Q784 -28 805 -26L832 -23Q843 -21 843 -12Q843 0 828 0H659Q644 0 644 -11Q644 -20 657 -23L669 -25Q690 -29 696 -38Q703 -46 703 -67V-403Q703 -421 697 -428Q692 -434 678 -436L657 -439Q644 -440 644 -450Q644 -458 660 -461Q691 -466 707 -477Q724 -488 742 -504Q751 -513 757 -513Q766 -513 766 -501V-447Q766 -440 772 -438Q778 -437 783 -446Z"], [942, 1139, "M1041 -605Q1020 -605 1005 -620Q991 -635 991 -658Q991 -681 1005 -696Q1020 -710 1041 -710Q1062 -710 1076 -696Q1090 -681 1090 -658Q1090 -635 1076 -620Q1062 -605 1041 -605ZM957 0Q942 0 942 -11Q942 -20 955 -23L967 -25Q992 -29 999 -38Q1006 -46 1006 -67V-403Q1006 -421 1000 -428Q995 -434 981 -436L960 -439Q947 -440 947 -450Q947 -458 963 -461Q994 -466 1013 -477Q1032 -488 1050 -504Q1059 -513 1065 -513Q1074 -513 1074 -501V-67Q1074 -46 1080 -37Q1086 -28 1103 -26L1128 -23Q1139 -21 1139 -12Q1139 0 1124 0Z"], [1158, 1410, "M1261 9Q1238 9 1212 4Q1186 -2 1170 -10Q1161 -15 1161 -27L1158 -139Q1158 -156 1171 -156Q1182 -156 1186 -140Q1203 -69 1227 -43Q1252 -17 1287 -17Q1316 -17 1335 -40Q1354 -62 1354 -102Q1354 -142 1332 -173Q1310 -204 1258 -241Q1206 -276 1182 -312Q1158 -347 1158 -389Q1158 -446 1198 -481Q1238 -516 1304 -516Q1324 -516 1343 -512Q1362 -507 1377 -497Q1386 -491 1386 -481L1388 -371Q1388 -356 1376 -356Q1369 -356 1366 -360Q1363 -365 1361 -372Q1341 -437 1321 -462Q1301 -488 1272 -488Q1246 -488 1229 -470Q1212 -452 1212 -425Q1212 -390 1233 -364Q1254 -338 1309 -300Q1359 -264 1384 -222Q1410 -181 1410 -132Q1410 -68 1369 -30Q1328 9 1261 9Z"], [1446, 1698, "M1549 9Q1526 9 1500 4Q1474 -2 1458 -10Q1449 -15 1449 -27L1446 -139Q1446 -156 1459 -156Q1470 -156 1474 -140Q1491 -69 1515 -43Q1540 -17 1575 -17Q1604 -17 1623 -40Q1642 -62 1642 -102Q1642 -142 1620 -173Q1598 -204 1546 -241Q1494 -276 1470 -312Q1446 -347 1446 -389Q1446 -446 1486 -481Q1526 -516 1592 -516Q1612 -516 1631 -512Q1650 -507 1665 -497Q1674 -491 1674 -481L1676 -371Q1676 -356 1664 -356Q1657 -356 1654 -360Q1651 -365 1649 -372Q1629 -437 1609 -462Q1589 -488 1560 -488Q1534 -488 1517 -470Q1500 -452 1500 -425Q1500 -390 1521 -364Q1542 -338 1597 -300Q1647 -264 1672 -222Q1698 -181 1698 -132Q1698 -68 1657 -30Q1616 9 1549 9Z"], [1730, 2100, "M1826 9Q1784 9 1757 -18Q1730 -44 1730 -88Q1730 -131 1757 -170Q1784 -208 1831 -239Q1878 -270 1938 -289Q1951 -293 1951 -306V-397Q1951 -445 1936 -466Q1921 -486 1895 -486Q1870 -486 1850 -464Q1829 -441 1820 -388Q1815 -356 1799 -342Q1782 -327 1765 -327Q1737 -327 1737 -355Q1737 -384 1754 -412Q1770 -441 1797 -464Q1824 -488 1856 -502Q1888 -516 1920 -516Q2019 -516 2019 -401V-95Q2019 -53 2040 -53Q2053 -53 2064 -70Q2075 -88 2075 -130Q2075 -146 2088 -146Q2100 -146 2100 -129Q2100 -56 2075 -24Q2049 9 2017 9Q1993 9 1979 -10Q1965 -30 1960 -57Q1959 -67 1952 -68Q1944 -68 1937 -58Q1913 -25 1888 -8Q1863 9 1826 9ZM1853 -37Q1879 -37 1901 -56Q1923 -74 1937 -105Q1951 -136 1951 -175V-248Q1951 -267 1930 -259Q1869 -237 1836 -198Q1802 -160 1802 -106Q1802 -37 1853 -37Z"], [2254, 2725, "M2269 0Q2254 0 2254 -11Q2254 -20 2267 -23L2290 -27Q2324 -33 2324 -66V-654Q2324 -675 2317 -682Q2311 -689 2290 -693L2267 -697Q2254 -700 2254 -709Q2254 -720 2269 -720H2471Q2549 -720 2606 -674Q2663 -629 2694 -547Q2725 -465 2725 -357Q2725 -248 2692 -168Q2660 -88 2601 -44Q2542 0 2461 0ZM2465 -26Q2554 -26 2600 -111Q2647 -196 2647 -357Q2647 -517 2602 -606Q2558 -694 2471 -694Q2395 -694 2395 -621V-99Q2395 -59 2411 -42Q2428 -26 2465 -26Z"], [2760, 2957, "M2859 -605Q2838 -605 2823 -620Q2809 -635 2809 -658Q2809 -681 2823 -696Q2838 -710 2859 -710Q2880 -710 2894 -696Q2908 -681 2908 -658Q2908 -635 2894 -620Q2880 -605 2859 -605ZM2775 0Q2760 0 2760 -11Q2760 -20 2773 -23L2785 -25Q2810 -29 2817 -38Q2824 -46 2824 -67V-403Q2824 -421 2818 -428Q2813 -434 2799 -436L2778 -439Q2765 -440 2765 -450Q2765 -458 2781 -461Q2812 -466 2831 -477Q2850 -488 2868 -504Q2877 -513 2883 -513Q2892 -513 2892 -501V-67Q2892 -46 2898 -37Q2904 -28 2921 -26L2946 -23Q2957 -21 2957 -12Q2957 0 2942 0Z"], [2972, 3342, "M3068 9Q3026 9 2999 -18Q2972 -44 2972 -88Q2972 -131 2999 -170Q3026 -208 3073 -239Q3120 -270 3180 -289Q3193 -293 3193 -306V-397Q3193 -445 3178 -466Q3163 -486 3137 -486Q3112 -486 3091 -464Q3071 -441 3062 -388Q3057 -356 3040 -342Q3024 -327 3007 -327Q2979 -327 2979 -355Q2979 -384 2995 -412Q3012 -441 3039 -464Q3066 -488 3098 -502Q3130 -516 3162 -516Q3261 -516 3261 -401V-95Q3261 -53 3282 -53Q3295 -53 3306 -70Q3317 -88 3317 -130Q3317 -146 3330 -146Q3342 -146 3342 -129Q3342 -56 3316 -24Q3291 9 3259 9Q3235 9 3221 -10Q3207 -30 3202 -57Q3201 -67 3193 -68Q3186 -68 3179 -58Q3155 -25 3130 -8Q3105 9 3068 9ZM3095 -37Q3121 -37 3143 -56Q3165 -74 3179 -105Q3193 -136 3193 -175V-248Q3193 -267 3172 -259Q3111 -237 3077 -198Q3044 -160 3044 -106Q3044 -37 3095 -37Z"], [3355, 3607, "M3458 9Q3435 9 3409 4Q3383 -2 3367 -10Q3358 -15 3358 -27L3355 -139Q3355 -156 3368 -156Q3379 -156 3383 -140Q3400 -69 3424 -43Q3449 -17 3484 -17Q3513 -17 3532 -40Q3551 -62 3551 -102Q3551 -142 3529 -173Q3507 -204 3455 -241Q3403 -276 3379 -312Q3355 -347 3355 -389Q3355 -446 3395 -481Q3435 -516 3501 -516Q3521 -516 3540 -512Q3559 -507 3574 -497Q3583 -491 3583 -481L3585 -371Q3585 -356 3573 -356Q3566 -356 3563 -360Q3560 -365 3558 -372Q3538 -437 3518 -462Q3498 -488 3469 -488Q3443 -488 3426 -470Q3409 -452 3409 -425Q3409 -390 3430 -364Q3451 -338 3506 -300Q3556 -264 3581 -222Q3607 -181 3607 -132Q3607 -68 3566 -30Q3525 9 3458 9Z"], [3643, 3895, "M3746 9Q3723 9 3697 4Q3671 -2 3655 -10Q3646 -15 3646 -27L3643 -139Q3643 -156 3656 -156Q3667 -156 3671 -140Q3688 -69 3713 -43Q3737 -17 3772 -17Q3801 -17 3820 -40Q3839 -62 3839 -102Q3839 -142 3817 -173Q3795 -204 3743 -241Q3691 -276 3667 -312Q3643 -347 3643 -389Q3643 -446 3683 -481Q3723 -516 3789 -516Q3809 -516 3828 -512Q3847 -507 3862 -497Q3871 -491 3871 -481L3873 -371Q3873 -356 3861 -356Q3854 -356 3851 -360Q3848 -365 3846 -372Q3826 -437 3806 -462Q3786 -488 3757 -488Q3731 -488 3714 -470Q3697 -452 3697 -425Q3697 -390 3718 -364Q3739 -338 3794 -300Q3844 -264 3870 -222Q3895 -181 3895 -132Q3895 -68 3854 -30Q3813 9 3746 9Z"], [3926, 4233, "M4095 9Q4047 9 4009 -23Q3971 -55 3949 -114Q3926 -172 3926 -249Q3926 -328 3949 -388Q3972 -448 4012 -482Q4052 -516 4101 -516Q4160 -516 4197 -468Q4233 -419 4233 -310Q4233 -277 4208 -277H4018Q3998 -277 3998 -254Q3998 -148 4029 -95Q4060 -42 4108 -42Q4146 -42 4170 -69Q4194 -96 4209 -160Q4212 -171 4222 -171Q4234 -171 4231 -151Q4215 -62 4180 -26Q4145 9 4095 9ZM4015 -302H4116Q4164 -302 4164 -352Q4164 -417 4148 -454Q4132 -491 4100 -491Q4061 -491 4035 -446Q4008 -401 4000 -318Q3998 -302 4015 -302ZM4004 -586Q3987 -579 3981 -590Q3974 -601 3990 -612L4134 -724Q4144 -732 4153 -736Q4162 -740 4175 -740Q4193 -740 4203 -730Q4213 -719 4213 -707Q4213 -694 4207 -684Q4200 -675 4182 -667Z"]].map(([a, b, d]) => ({ a, b, m: (a + b) / 2, p: new Path2D(d) }));
const NE = .13, NY = 812, NL = LETTRES[LETTRES.length - 1].b * NE, NX = CX - NL / 2, SUITE = 1900;
const lettre = (g, l, c = C.craie, z = 1) => { g.save(); g.translate(NX + l.m * NE, NY); g.scale(NE * z, NE * z); g.translate(-l.m, 0); g.fillStyle = c; g.fill(l.p); g.restore(); };
const ANIMS = {};
ANIMS.donnees = () => {
// Données : un flux de points se range pour former le signe
const DUREE = 4200;
const grains = [];
for (let y = 16, j = 0; y < 644; y += 9, j++) for (let x = 40 + (j % 2) * 5; x < 612; x += 10) {
  const tete = dansTete(x, y);
  if (tete || dedans(x, y)) { const n = grains.length; grains.push({ x, y, tete, p: tete ? 0 : surAxe(x, y), a: hasard(n), b: hasard(n + 5000), c: hasard(n + 9000) }); }
}
function scene(g, t) {
  const fin = clamp((t - 3350) / 500);
  for (const q of grains) {
    const rang = Math.round(q.b * 30), ly = -130 + rang * 31, lx = -1250 + q.a * 1150 + t * (.42 + (rang % 5) * .06);
    const e = ease((t - 850 - q.p * 1250 - q.c * 260) / 950), tour = Math.sin(e * Math.PI) * (40 + 70 * q.c);
    const x = mix(lx, q.x, e) + tour * .5, y = mix(ly, q.y, e) - tour, s = mix(4 + 3 * q.c, 11, ease((e - .75) / .25));
    if (x < -170 || x > 840) continue;
    g.globalAlpha = mix(.35 + .5 * q.c, 1, e) * (1 - clamp((fin - .5) * 2));
    g.fillStyle = q.tete ? C.clair : e > .96 ? C.craie : q.c > .8 ? C.clair : q.c > .35 ? C.brume : C.bleu;
    const l = mix(s * (1 + 5 * q.a), s, e); g.fillRect(x - l / 2, y - s / 2, l, s);
  }
  g.globalAlpha = 1;
  if (fin > 0) {
    logo(g, clamp(fin * 2));
  }
}
// Le nom s'assemble grain par grain
const poudre = [];
LETTRES.forEach((l, i) => { for (let y = -960; y < 230; y += 46) for (let x = l.a; x < l.b; x += 46) if (essai.isPointInPath(l.p, x + 23, y + 23)) { const n = poudre.length; poudre.push({ x: NX + x * NE, y: NY + y * NE, i, a: hasard(n + 200), b: hasard(n + 4000) }); } });
function nom(g, u) {
  const net = clamp((u - 1450) / 300);
  for (const q of poudre) {
    const e = ease((u - 200 - q.i * 45 - q.b * 160) / 620); if (!e) continue;
    const x = mix(q.x - 420 - 300 * q.a, q.x, e), y = mix(NY - 90 + Math.round(q.b * 8) * 16, q.y, e), s = 5.2, w = mix(s * (2 + 6 * q.a), s, e);
    g.globalAlpha = Math.min(1, e * 3) * (1 - clamp(net * 2 - 1)); g.fillStyle = e > .97 ? C.craie : q.a > .6 ? C.brume : q.a > .25 ? C.clair : C.bleu; g.fillRect(x, y, w, s);
  }
  g.globalAlpha = clamp(net * 2); LETTRES.forEach((l) => lettre(g, l)); g.globalAlpha = 1;
}
const TOTAL = DUREE + SUITE;
// Une image complète à l'instant t : la scène, puis le signe qui fait place au nom
function image(g, t, cote) {
  if (t < DUREE) { cadre(g, cote); scene(g, t); return; }
  const u = t - DUREE; cadre(g, cote, ease(u / 700)); logo(g);
  if (u < SUITE) nom(g, u); else LETTRES.forEach((l) => lettre(g, l));
}
return { image, TOTAL };
};
ANIMS.reseau = () => {
// Réseau : des neurones se relient, le signal passe, la forme s'allume
const DUREE = 4400;
const noeuds = [], liens = [];
for (let i = 0; i < 5200 && noeuds.length < 110; i++) {
  const x = 45 + hasard(i) * 560, y = 130 + hasard(i + 7777) * 510;
  if (dedans(x, y) && noeuds.every((m) => Math.hypot(m.x - x, m.y - y) > 31)) noeuds.push({ x, y, p: surAxe(x, y), k: hasard(i + 333) });
}
noeuds.forEach((a, i) => noeuds.forEach((b, j) => {
  if (j <= i || Math.hypot(a.x - b.x, a.y - b.y) > 82 || Math.abs(a.p - b.p) > .17) return;
  if (dedans((a.x + b.x) / 2, (a.y + b.y) / 2)) liens.push(a.p < b.p ? [a, b] : [b, a]);
}));
function scene(g, t) {
  const onde = ease((t - 1500) / 1500) * 1.12 - .06, plein = ease((t - 2350) / 1150), tete = back((t - 3300) / 420);
  g.lineCap = 'round';
  for (const [a, b] of liens) {
    const e = sortie((t - 500 - a.p * 800) / 420); if (!e || plein > b.p + .02) continue;
    const vif = Math.max(0, 1 - Math.abs(a.p - onde) / .09);
    g.globalAlpha = .55 + .45 * vif; g.strokeStyle = vif > .1 ? C.brume : C.bleu; g.lineWidth = 2 + 2.5 * vif;
    g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(mix(a.x, b.x, e), mix(a.y, b.y, e)); g.stroke();
    if (vif > .1) { const k = clamp((onde - a.p + .09) / .18); rond(g, mix(a.x, b.x, k), mix(a.y, b.y, k), 4.5, C.craie); }
  }
  g.globalAlpha = 1;
  for (const n of noeuds) {
    const e = back((t - n.p * 850 - n.k * 200) / 340); if (t < n.p * 850 + n.k * 200 || plein > n.p + .02) continue;
    const vif = Math.max(0, 1 - Math.abs(n.p - onde) / .08);
    rond(g, n.x, n.y, (6 + 4 * n.k + 7 * vif) * e, vif > .15 ? C.craie : onde > n.p ? C.brume : C.clair);
  }
  if (plein > 0) { signe(g, plein); }
  if (t > 3300) {
    const o = clamp((t - 3340) / 700);
    if (o < 1) { g.globalAlpha = (1 - o) * .9; g.strokeStyle = C.clair; g.lineWidth = 5 * (1 - o) + 1; g.beginPath(); g.arc(ASTRE[0], ASTRE[1], 80 + 110 * sortie(o), 0, Math.PI * 2); g.stroke(); g.globalAlpha = 1; }
    astre(g, ...ASTRE, tete);
  }
}
// Un neurone par lettre : le signal passe et chaque neurone devient sa lettre
function nom(g, u) {
  const Y = NY - 30, c = LETTRES.map((l) => NX + l.m * NE);
  LETTRES.forEach((l, i) => {
    const pose = back((u - 200 - i * 28) / 300), eveil = u - 650 - i * 60, e = eveil > 0 ? back(eveil / 340) : 0, fil = sortie((u - 300 - i * 28) / 250);
    if (i && fil && eveil < 0) { g.strokeStyle = C.bleu; g.lineWidth = 2.5; g.beginPath(); g.moveTo(c[i - 1], Y); g.lineTo(mix(c[i - 1], c[i], fil), Y); g.stroke(); }
    if (eveil <= 0) { if (u > 200 + i * 28) rond(g, c[i], Y, 7 * pose, eveil > -90 ? C.craie : C.clair); }
    else { const h = clamp(eveil / 500); if (h < 1) { g.globalAlpha = (1 - h) * .8; g.strokeStyle = C.clair; g.lineWidth = 2; g.beginPath(); g.arc(c[i], Y, 10 + 34 * sortie(h), 0, Math.PI * 2); g.stroke(); g.globalAlpha = 1; } lettre(g, l, eveil < 160 ? C.brume : C.craie, Math.max(0, e)); }
  });
}
const TOTAL = DUREE + SUITE;
// Une image complète à l'instant t : la scène, puis le signe qui fait place au nom
function image(g, t, cote) {
  if (t < DUREE) { cadre(g, cote); scene(g, t); return; }
  const u = t - DUREE; cadre(g, cote, ease(u / 700)); logo(g);
  if (u < SUITE) nom(g, u); else LETTRES.forEach((l) => lettre(g, l));
}
return { image, TOTAL };
};
ANIMS.robot = () => {
// Robot : un bras articulé trace le signe, pose l'étoile et se retire
const DUREE = 4900;
const L1 = 400, L2 = 376;
function bras(bx, by, x, y) {
  let dx = x - bx, dy = y - by; const d = Math.min(L1 + L2 - 1, Math.hypot(dx, dy)), a = Math.atan2(dy, dx);
  const c = Math.acos(clamp(((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d) + 1) / 2) * 2 - 1);
  return [bx + L1 * Math.cos(a + c), by + L1 * Math.sin(a + c)];
}
function membres(g, bx, by, px, py) {
  const [cx, cy] = bras(bx, by, px, py);
  const segment = (ax, ay, zx, zy, w) => {
    g.lineCap = 'round'; g.strokeStyle = C.noir; g.lineWidth = w + 12; g.beginPath(); g.moveTo(ax, ay); g.lineTo(zx, zy); g.stroke();
    g.strokeStyle = C.bleu; g.lineWidth = w; g.stroke();
    g.strokeStyle = C.clair; g.lineWidth = 4; g.beginPath(); g.moveTo(mix(ax, zx, .2), mix(ay, zy, .2)); g.lineTo(mix(ax, zx, .8), mix(ay, zy, .8)); g.stroke();
  };
  segment(bx, by, cx, cy, 44); segment(cx, cy, px, py, 30);
  for (const [jx, jy, jr] of [[bx, by, 46], [cx, cy, 32]]) { rond(g, jx, jy, jr + 6, C.noir); rond(g, jx, jy, jr, C.brume); rond(g, jx, jy, jr * .42, C.noir); }
}
function scene(g, t) {
  const entre = sortie(t / 750), sort = ease((t - 3950) / 850), p = ease((t - 750) / 2250);
  const d = plume(p), f = plume(1), pose = ease((t - 3050) / 420), leve = sortie((t - 3560) / 420);
  let x = d[0], y = d[1];
  if (t > 3000) { x = mix(f[0], ASTRE[0], pose); y = mix(f[1], ASTRE[1], pose) - Math.sin(pose * Math.PI) * 46; }
  const bx = 452, by = 790 + 620 * (1 - entre) + 700 * sort;
  const px = t < 750 ? mix(560, x, entre) : mix(x, 470, leve), py = t < 750 ? mix(900, y, entre) : mix(y, 210, leve) + 700 * sort;
  if (p > 0) signe(g, p);
  const lache = clamp((t - 3470) / 220);
  if (t > 3470) astre(g, ...ASTRE, mix(.36, 1, back(lache)));
  if (sort < 1) {
    membres(g, bx, by, px, py);
    if (t < 3470) { rond(g, px, py, 30, C.noir); astre(g, px, py, .36, C.clair, t / 700); }
    else { rond(g, px, py, 24, C.noir); rond(g, px, py, 17, C.brume); }
  }
}
// Le bras revient et écrit le nom de gauche à droite
function nom(g, u) {
  const vient = sortie((u - 100) / 450), p = ease((u - 500) / 850), part = ease((u - 1350) / 500), x = mix(NX - 8, NX + NL + 8, p);
  const y = NY - 34 + Math.sin(p * Math.PI * 22) * 26 * Math.min(1, Math.sin(p * Math.PI) * 6), bas = 620 * (1 - vient) + 700 * part;
  if (p > 0) { g.save(); g.beginPath(); g.rect(NX - 40, NY - 130, x - NX + 40, 190); g.clip(); LETTRES.forEach((l) => lettre(g, l)); g.restore(); }
  if (u > 100 && part < 1) { membres(g, 452, 1180 + bas, x, y + bas); rond(g, x, y + bas, 23, C.noir); astre(g, x, y + bas, .24, C.clair, u / 500); }
}
const TOTAL = DUREE + SUITE;
// Une image complète à l'instant t : la scène, puis le signe qui fait place au nom
function image(g, t, cote) {
  if (t < DUREE) { cadre(g, cote); scene(g, t); return; }
  const u = t - DUREE; cadre(g, cote, ease(u / 700)); logo(g);
  if (u < SUITE) nom(g, u); else LETTRES.forEach((l) => lettre(g, l));
}
return { image, TOTAL };
};
ANIMS.code = () => {
// Code : un écran de caractères se compile en signe, le curseur devient l'étoile
const DUREE = 4300;
const SIGNES = '01{}()<>=/;[]+*&|01const';
const LX = 13, LY = 20, cases = [];
for (let j = 0; j < 49; j++) for (let i = 0; i < 75; i++) {
  const x = -152 + i * LX, y = -154 + j * LY, n = j * 75 + i;
  cases.push({ x, y, i, j, n, ok: dedans(x + LX / 2, y + LY / 2), mot: hasard(n * .37 + Math.floor(i / 7) + j * 13) > .3 && hasard(Math.floor(i / 5) + j * 91) > .28 });
}
function scene(g, t) {
  const frappe = t / 1100 * 49, scan = mix(-200, 860, ease((t - 1000) / 1300)), efface = clamp((t - 1900) / 700), plein = ease((t - 2700) / 650);
  g.font = '600 17px "Geist Mono", Menlo, Consolas, monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (const c of cases) {
    const avance = frappe - c.j - c.i / 75; if (avance < 0) continue;
    const vu = c.y < scan, tic = Math.floor(t / 90 + hasard(c.n) * 9), fixe = vu && c.ok;
    if (!fixe && (!c.mot || efface >= 1) || t > 3400) continue;
    const s = SIGNES[Math.floor(hasard(c.n + (fixe ? 0 : tic * 17)) * SIGNES.length)];
    const eclat = clamp(1 - Math.abs(c.y - scan) / 60);
    g.globalAlpha = fixe ? 1 : (.5 + .5 * eclat) * (1 - efface);
    g.fillStyle = fixe ? (eclat > .2 ? C.clair : C.craie) : eclat > .2 ? C.brume : C.bleu;
    g.fillText(s, c.x + LX / 2, c.y + LY / 2);
  }
  g.globalAlpha = 1;
  if (t > 1000 && t < 2300) { g.fillStyle = C.clair; g.fillRect(-152, scan, 975, 3); }
  if (plein > 0) { g.save(); g.beginPath(); for (const c of cases) if (c.ok) { const w = LX * plein + 1, h = LY * plein + 1; g.rect(c.x + (LX - w) / 2, c.y + (LY - h) / 2, w, h); } g.fillStyle = C.craie; g.globalAlpha = 1 - clamp((t - 3400) / 150); g.fill(); g.restore(); }
  const net = clamp((t - 3250) / 300);
  if (net > 0) { g.globalAlpha = clamp(net * 2); g.fillStyle = C.craie; g.fill(corps); g.globalAlpha = 1; }
  // curseur
  const va = ease((t - 2250) / 500), m = back((t - 3400) / 450), cligne = t > 2750 && t < 3400 && Math.floor((t - 2750) / 160) % 2 === 1;
  if (!cligne) {
    const l = Math.max(0, Math.floor(frappe)), kx = t < 1100 ? -152 + (frappe % 1) * 975 : 823, ky = t < 1100 ? -144 + l * LY : 816;
    const x = t < 2250 ? kx : mix(kx, ASTRE[0], va), y = t < 2250 ? ky : mix(ky, ASTRE[1], va), w = mix(7, 22, va), h = mix(10, 42, va);
    if (t < 3400) { g.fillStyle = C.clair; g.fillRect(x - w, y - h, 2 * w, 2 * h); } else astre(g, ...ASTRE, Math.max(0, m), C.clair, (1 - m) * .8);
  }
}
// Le nom est tapé au clavier : chaque lettre hésite entre deux signes avant de se fixer
function nom(g, u) {
  const v = (u - 350) / 65, n = Math.floor(v); g.font = '600 70px "Geist Mono", Menlo, Consolas, monospace'; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  LETTRES.forEach((l, i) => {
    if (i > n) return;
    if (v - i < 2.4) { g.fillStyle = C.clair; g.fillText(SIGNES[Math.floor(hasard(i * 7 + Math.floor(u / 45)) * SIGNES.length)], NX + l.m * NE, NY); } else lettre(g, l);
  });
  const fini = n >= LETTRES.length, l = LETTRES[Math.max(0, Math.min(n, LETTRES.length - 1))];
  if (u > 150 && u < 1800 && !(fini && Math.floor((u - 1200) / 150) % 2 !== 0)) { g.fillStyle = C.clair; g.fillRect(NX + (n < 0 ? 0 : l.b * NE + 10), NY - 80, 34, 92); }
}
const TOTAL = DUREE + SUITE;
// Une image complète à l'instant t : la scène, puis le signe qui fait place au nom
function image(g, t, cote) {
  if (t < DUREE) { cadre(g, cote); scene(g, t); return; }
  const u = t - DUREE; cadre(g, cote, ease(u / 700)); logo(g);
  if (u < SUITE) nom(g, u); else LETTRES.forEach((l) => lettre(g, l));
}
return { image, TOTAL };
};
  /* Interface : une seule animation à la fois, arrêtée hors de l'écran, image finale fixe en mouvement réduit */
  const sec = document.getElementById('signature'); if (!sec) return;
  const toile = sec.querySelector('canvas'), g = toile.getContext('2d'), choix = [...sec.querySelectorAll('[data-anim]')], texte = sec.querySelector('[data-anim-texte]');
  const calme = matchMedia('(prefers-reduced-motion: reduce)'), pretes = {}, COTE = toile.width;
  let nom = 'code', raf = 0, vue = false, attente = true;
  const scene = () => pretes[nom] || (pretes[nom] = ANIMS[nom]());
  function jouer() {
    cancelAnimationFrame(raf); attente = false;
    const s = scene();
    if (calme.matches) { s.image(g, s.TOTAL, COTE); return; }
    let t = 0, avant = performance.now();
    const pas = (n) => {
      t += Math.min(60, Math.max(0, n - avant)); avant = n;
      if (vue) s.image(g, Math.min(t, s.TOTAL), COTE);
      if (t < s.TOTAL) raf = requestAnimationFrame(pas);
    };
    raf = requestAnimationFrame(pas);
  }
  function choisir(b) {
    nom = b.dataset.anim; choix.forEach((c) => c.setAttribute('aria-pressed', c === b));
    texte.textContent = b.dataset.texte; toile.setAttribute('aria-label', b.dataset.texte); jouer();
  }
  choix.forEach((b) => b.addEventListener('click', () => choisir(b)));
  sec.querySelector('[data-rejouer]').addEventListener('click', jouer);
  new IntersectionObserver((es) => { vue = es[0].isIntersecting; if (vue && attente) jouer(); }, { threshold: .35 }).observe(toile);
})();
