const fs = require('fs'), path = require('path');
const K = require('./kalem'); const { PEN, ink, blob, shape, dot, swipe, line, arrow, at, O, r, seed, fill, white } = K;
const F = path.join(path.dirname(require.resolve('@fontsource-variable/shantell-sans/package.json')), 'files');
const ff = (n, u) => `@font-face{font-family:S;font-weight:300 800;src:url(file://${F}/shantell-sans-${n}-full-normal.woff2);unicode-range:${u}}`;
const G = 18.9;
const svg = g => `<svg viewBox="0 0 794 1123" width="794" height="1123" aria-hidden="true">${g}</svg>`;
const T = (x, y, w, h, c = '', st = '') => `<div class="t ${c}" style="left:${x}px;top:${y}px;width:${w}px;${st}">${h}</div>`;
const page = (n, art, txt) => `<section>${svg(art)}${txt}<div class="t foot" style="left:44px;top:1080px;width:706px"><span>9. sınıf biyoloji · Hücre ve organeller</span><span>${n} / 4</span></div></section>`;
const P = [];

// ---------- 1 ----------
seed(11); {
  let a = '', t = '';
  t += T(46, 40, 500, '9. sınıf biyoloji · 2. tema: Organizasyon', 'small');
  t += `<h1 class="t" style="left:42px;top:58px;width:720px"><span style="color:${PEN.purple}">Hücre</span> <span class="ve">ve</span> <span style="color:${PEN.orange}">organeller</span></h1>`;
  a += ink([[48, 158], [180, 152], [330, 160], [480, 153], [640, 157]], 5, PEN.teal) + ink([[90, 169], [260, 164], [420, 170], [560, 166]], 3.4, PEN.teal);
  t += T(46, 188, 440, '<b>Hücre</b>, canlının en küçük yapı ve görev birimidir. Bakteri tek hücreden oluşur, senin vücudunda ise trilyonlarca hücre birlikte çalışır.', 'big');
  a += swipe(44, 190, 60, 23, PEN.yellow, .5);
  a += at(640, 236, .92, -6, O.cekirdek()) ;
  // ortaklar
  t += T(46, 318, 500, '<h2>Her hücrede bulunan 4 yapı</h2>');
  a += swipe(42, 324, 356, 26, PEN.lime, .5);
  const o = [['Hücre zarı', 'Madde giriş çıkışını denetler.', PEN.pink], ['Sitoplazma', 'İçi dolduran yarı akışkan kısım.', PEN.sky], ['DNA', 'Kalıtım bilgisini taşır.', PEN.purple], ['Ribozom', 'Protein üretir.', PEN.red]];
  o.forEach(([b, c, p], i) => { const x = 46 + i * 180; a += swipe(x - 3, 371, b.length * 9.6 + 8, 21, p, .34); t += T(x, 370, 158, `<b>${b}</b><br>${c}`); });
  // iki hücre
  t += T(46, 466, 330, '<h2>Prokaryot hücre</h2>çekirdeği yok'); a += swipe(42, 472, 210, 26, PEN.teal, .4);
  t += T(430, 466, 330, '<h2>Ökaryot hücre</h2>çekirdeği var'); a += swipe(426, 472, 183, 26, PEN.orange, .42);
  // bakteri
  const bac = (k) => { const w = 122 + k, h = 56 + k, R = 50; return [[-w + R, -h], [0, -h - 2], [w - R, -h], [w - 8, -h * .62], [w, 0], [w - 8, h * .62], [w - R, h], [0, h + 2], [-w + R, h], [-w + 8, h * .62], [-w, 0], [-w + 8, -h * .62]]; };
  let b = '';
  b += ink([[130, 8], [150, -10], [166, 14], [184, -8], [200, 10]], 3.4, PEN.ink);
  [[-80, -62, -88, -84], [-30, -66, -32, -88], [24, -66, 28, -88], [76, -62, 88, -82], [-76, 62, -86, 84], [-20, 66, -22, 88], [40, 66, 46, 86]].forEach(q => b += line(...q, 2.2));
  b += shape(bac(8), PEN.green, 3, { o: .42 }) + shape(bac(-3), PEN.sky, 2, { o: .2 }) + ink(bac(-8), 2.4, PEN.pink, true);
  b += ink([[-48, 4], [-30, -24], [-6, -6], [14, -28], [36, -10], [52, 6], [30, 24], [8, 10], [-14, 28], [-36, 22]], 4.4, PEN.purple, true);
  [[-88, -22], [-78, 20], [-92, 4], [-56, 38], [-60, -36], [78, -24], [90, 6], [74, 30], [60, -38], [10, 42], [-10, -42]].forEach(q => b += dot(...q, 4, PEN.red));
  a += at(182, 634, 1, -5, b);
  t += T(46, 738, 100, 'DNA<br><i>halkasal, sitoplazmada</i>', 'lab'); a += ink([[88, 740], [112, 700], [146, 652]], 1.8);
  t += T(196, 738, 80, 'ribozom', 'lab'); a += ink([[222, 740], [212, 712], [194, 680]], 1.8);
  t += T(296, 738, 90, 'hücre duvarı', 'lab'); a += ink([[330, 740], [312, 712], [296, 676]], 1.8);
  // ökaryot
  let e = shape(blob(0, 0, 150, 100, .025, 14), PEN.sky, 3.2, { o: .2 }) + ink(blob(0, 0, 144, 94, .02, 14), 1.6, PEN.pink, true);
  e += at(-28, -4, .82, 0, O.cekirdek()) + at(80, -42, .58, 24, O.mitokondri()) + at(-104, 34, .5, 70, O.mitokondri()) + at(70, 30, .62, -20, O.golgi()) + at(-88, -48, .5, 0, O.lizozom());
  [[24, 72], [2, 82], [-40, 74], [40, -76], [118, 0], [-58, 62], [0, -82], [108, 40]].forEach(q => e += dot(...q, 4, PEN.red));
  a += at(590, 640, 1, 2, e);
  t += T(430, 752, 120, 'DNA çekirdekte', 'lab'); a += ink([[490, 754], [518, 716], [552, 664]], 1.8);
  t += T(610, 752, 140, 'zarlı organeller', 'lab'); a += ink([[664, 754], [668, 728], [664, 694]], 1.8);
  // tablo
  const y0 = 812, rows = [['', 'Prokaryot', 'Ökaryot'], ['Çekirdek', 'Yok', 'Var'], ['Zarlı organel', 'Yok', 'Var'], ['Ribozom', 'Var', 'Var'], ['DNA', 'Halkasal', 'Doğrusal, çekirdekte'], ['Kim?', 'Bakteriler, arkeler', 'Protistler, bitkiler, mantarlar, hayvanlar']];
  const hs = [28, 28, 28, 28, 28, 28]; let y = y0;
  rows.forEach((q, i) => { q.forEach((c, j) => { const x = [54, 200, 430][j]; t += T(x, y + 4, [140, 220, 310][j], (i == 0 || j == 0) ? `<b>${c}</b>` : c); if (c === 'Yok') a += swipe(x - 4, y + 5, 36, 19, PEN.red, .26); if (c === 'Var') a += swipe(x - 4, y + 5, 34, 19, PEN.green, .3); }); y += hs[i]; if (i < 5) a += line(46, y, 748, y, i ? 1.3 : 2.8, PEN.ink, 1.5); });
  a += line(188, y0 + 2, 188, y - 4, 2, PEN.ink, 2) + line(418, y0 + 2, 418, y - 4, 2, PEN.ink, 2);
  t += T(54, 1004, 690, '<b>Karıştırma:</b> prokaryotun zarlı organeli yoktur ama ribozomu vardır, çünkü o da protein üretmek zorunda.'); a += swipe(50, 1005, 94, 21, PEN.yellow, .55);
  P.push(page(1, a, t));
}
// ---------- 2 ----------
seed(29); {
  let a = '', t = '';
  t += `<h1 class="t h1b" style="left:42px;top:34px;width:720px"><span style="color:${PEN.pink}">Hayvan hücresi</span></h1>`;
  a += ink([[48, 106], [160, 101], [280, 108], [386, 103]], 4.6, PEN.sky);
  t += T(452, 50, 300, 'Her yapının tek bir rengi var. Diğer sayfalarda da aynı renkte, rengi takip et.');
  const a0_ = a, D = 112; a = '';
  const cx = 397, cy = 545;
  const mem = [[397, 268], [500, 280], [590, 345], [622, 440], [612, 545], [628, 650], [575, 760], [480, 822], [380, 815], [280, 826], [200, 755], [172, 650], [184, 545], [170, 440], [212, 345], [298, 290]];
  a += shape(mem, PEN.sky, 4, { o: .16, w: 16 });
  a += ink(mem.map(([x, y]) => [cx + (x - cx) * .965, cy + (y - cy) * .97]), 5, PEN.pink, true);
  // GER: çekirdeği saran yaylar
  const nx = 392, ny = 500;
  const arc = (R, a0, a1, th) => { const A = [], B = []; for (let i = 0; i <= 8; i++) { const q = (a0 + (a1 - a0) * i / 8) * Math.PI / 180, w = 1 + .025 * Math.sin(i * 1.9 + R); A.push([nx + Math.cos(q) * R * w, ny + Math.sin(q) * R * w]); B.unshift([nx + Math.cos(q) * (R + th) * w, ny + Math.sin(q) * (R + th) * w]); } return A.concat(B); };
  [[108, 118, 228], [129, 112, 222], [150, 122, 214]].forEach(([R, a0, a1]) => { a += shape(arc(R, a0, a1, 13), PEN.teal, 2.3, { w: 7, a: 60 }); for (let q = a0 + 5; q < a1 - 2; q += 1100 / R) { const w = q * Math.PI / 180; a += dot(nx + Math.cos(w) * (R + 15), ny + Math.sin(w) * (R + 15), 3.6, PEN.red); } });
  // düz ER
  const tube = p => ink(p, 15, PEN.ink) + ink(p, 10.4, '#fff') + ink(p, 10.4, '#7fd0d6');
  a += tube([[300, 640], [322, 662], [304, 690], [330, 706], [322, 734], [346, 750]]) + tube([[330, 640], [352, 658], [344, 684], [368, 698], [362, 724]]);
  a += at(nx, ny, 1.36, 0, O.cekirdek());
  a += at(508, 632, 1, -32, O.golgi());
  a += at(320, 335, 1, -18, O.mitokondri()) + at(556, 496, .84, 76, O.mitokondri()) + at(440, 752, .95, 12, O.mitokondri());
  a += at(458, 350, 1, 0, O.sentrozom());
  a += at(238, 690, .95, 0, O.lizozom()) + at(560, 385, .72, 40, O.lizozom());
  a += at(552, 735, .92, 0, O.peroksizom()) + at(226, 400, .72, 30, O.peroksizom());
  a += at(400, 300, .56, 0, O.koful()) + at(262, 760, .74, 10, O.koful());
  [[504, 312], [520, 340], [398, 648], [420, 668], [404, 690], [470, 690], [582, 562], [212, 480], [206, 590], [218, 620], [500, 790], [390, 780], [262, 380], [505, 540], [512, 420], [600, 690], [380, 380]].forEach(q => a += dot(...q, 4, PEN.red));
  const lab = (side, y, name, d, c, to, w = 128) => { const x = side == 'l' ? 40 : 652, wd = 118; a += swipe(x - 3, y, name.length * 8.6 + 10, 20, c, .42); t += T(x, y - 1 - D, wd, `<b>${name}</b><br><span>${d}</span>`, 'lb'); const sx = side == 'l' ? Math.max(x + name.length * 8.6 + 12, 108) : x - 9; a += ink([[sx, y + 11], [(sx + to[0]) / 2, (y + 11 + to[1]) / 2 - 5], to], 1.8) + dot(...to, 3.2, PEN.ink); };
  lab('l', 292, 'Mitokondri', 'enerji (ATP) üretir', PEN.orange, [282, 344]);
  lab('l', 396, 'Peroksizom', 'zararlı hidrojen peroksidi parçalar', PEN.yellow, [214, 402]);
  lab('l', 520, 'Granüllü ER', 'üstü ribozomlu; protein taşır', PEN.teal, [232, 520]);
  lab('l', 654, 'Lizozom', 'hücre içi sindirim', PEN.lime, [222, 688]);
  lab('l', 760, 'Koful', 'depo', PEN.sky, [246, 764]);
  lab('r', 292, 'Sentrozom', 'bölünmede iğ ipliği oluşturur', PEN.brown, [484, 340]);
  lab('r', 404, 'Çekirdek', 'hücreyi yönetir, DNA burada', PEN.purple, [446, 462]);
  lab('r', 556, 'Ribozom', 'protein üretir', PEN.red, [584, 562]);
  lab('r', 636, 'Golgi', 'paketler ve salgılar', PEN.pink, [552, 610]);
  lab('r', 762, 'Hücre zarı', 'giriş çıkışı denetler', PEN.pink, [588, 742]);
  a += swipe(290, 853, 116, 20, PEN.teal, .42); t += T(293, 852 - D, 260, '<b>Granülsüz ER</b><br><span>ribozomsuz; yağ (lipit) üretir</span>', 'lb'); a += ink([[338, 850], [332, 800], [340, 752]], 1.8) + dot(340, 750, 3.2, PEN.ink);
  a = a0_ + `<g transform="translate(0 ${-D})">${a}</g>`;
  // proteinin yolu
  t += T(46, 832, 600, '<h2>Bir proteinin yolculuğu</h2>'); a += swipe(42, 838, 316, 26, PEN.yellow, .55);
  const st = [['Ribozom', 'üretir', 'ribozom', .8], ['Granüllü ER', 'taşır', 'er', .52], ['Golgi', 'paketler', 'golgi', .5], ['Hücre zarı', 'dışarı verir', null]];
  st.forEach(([n, d, k, z], i) => { const x = 100 + i * 196; if (k) a += at(x, 948, z * 1.25, 0, O[k]()); else { a += ink([[x - 14, 900], [x - 5, 922], [x - 13, 946], [x - 5, 970], [x - 12, 994]], 7, PEN.pink); a += shape(blob(x - 32, 944, 10, 10, .05, 8), PEN.pink, 2.2) + dot(x + 14, 960, 4.4, PEN.red) + dot(x + 26, 938, 4.4, PEN.red) + dot(x + 36, 962, 4.4, PEN.red); } t += T(x - 80, 1010, 160, `<b>${n}</b><br>${d}`, 'step', 'text-align:center'); if (i < 3) a += arrow([[x + 66, 950], [x + 90, 942], [x + 112, 948]], 3, PEN.ink, 11); });
  P.push(page(2, a, t));
}
// ---------- 3 ----------
seed(41); {
  let a = '', t = '';
  t += `<h1 class="t h1b" style="left:42px;top:34px;width:720px"><span style="color:${PEN.teal}">Organeller</span> <span class="alt">zar sayısına göre</span></h1>`;
  a += ink([[48, 106], [140, 101], [282, 107]], 4.6, PEN.orange);
  const grp = (y, n, d, c, w) => { a += swipe(42, y + 6, w, 27, c, .42); t += T(46, y, 700, `<h2>${n} <small>${d}</small></h2>`); };
  O.iskelet = () => line(-46, -24, 40, 26, 4.4, PEN.purple) + line(-36, 32, 42, -32, 4.4, PEN.teal) + line(-50, 6, 48, -4, 4.4, PEN.red) + line(-10, -42, 8, 42, 4.4, PEN.orange);
  const it = (x, y, k, z, name, body, c, rot = 0, w = 236) => { a += at(x + 52, y + 50, z, rot, O[k]()); a += swipe(x + 116, y - 1, name.length * 8.7 + 10, 19, c, .42); t += T(x + 120, y, w, `<b>${name}</b><br>${body}`); };
  const note = (x, y, w, h, html, c) => { t += T(x + 16, y + 11, w - 30, html); a += ink([[x + 8, y], [x + w / 2, y - 4], [x + w - 8, y], [x + w, y + h / 2], [x + w - 7, y + h], [x + w / 2, y + h + 3], [x + 8, y + h], [x, y + h / 2]], 2.6, c, true); };
  grp(118, 'Zarsız', '', PEN.red, 88);
  it(40, 166, 'ribozom', 1.35, 'Ribozom', 'Protein üretir. Prokaryot ökaryot demeden <u>bütün hücrelerde</u> vardır.', PEN.red);
  it(400, 166, 'sentrozom', 1, 'Sentrozom', 'Bölünmede iğ ipliklerini oluşturur. Hayvan hücresinde vardır, <u>gelişmiş bitkide yoktur</u>.', PEN.brown);
  it(40, 274, 'iskelet', 1, 'Hücre iskeleti', 'İpliksi proteinlerdir. Hücreye şekil verir, organelleri yerinde tutar.', '#aab2d2');
  note(418, 278, 334, 62, '<b>Akılda kalsın:</b> prokaryot hücrede bulunan tek organel ribozomdur.', PEN.red);
  grp(390, 'Tek zarlı', '', PEN.teal, 118);
  it(40, 440, 'er', .66, 'Endoplazmik retikulum', 'Hücrenin yol ağı, madde taşır.<br>Granüllü: protein<br>Granülsüz: yağ (lipit)', PEN.teal);
  it(400, 440, 'golgi', .6, 'Golgi', 'Gelen maddeyi işler, paketler ve salgılar. Salgı yapan hücrelerde sayısı çoktur.', PEN.pink, -6);
  it(40, 552, 'lizozom', 1.45, 'Lizozom', 'Sindirim enzimi dolu kese. Büyük besinleri ve yıpranan organelleri parçalar.', PEN.lime);
  it(400, 552, 'peroksizom', 1.5, 'Peroksizom', 'Zararlı hidrojen peroksidi (H<sub>2</sub>O<sub>2</sub>) katalaz enzimiyle su ve oksijene ayırır.', PEN.yellow);
  it(40, 664, 'koful', 1.2, 'Koful', 'Su, besin ve atık deposu. Bitki hücresinde <u>büyük ve az</u>, hayvan hücresinde <u>küçük</u>.', PEN.sky);
  a += at(478, 712, 1.35, 10, O.koful()) + at(640, 706, .42, 0, O.koful()) + at(668, 722, .36, 40, O.koful()) + at(646, 732, .3, 0, O.koful());
  t += T(536, 702, 80, 'bitkide', 'lab') + T(690, 702, 80, 'hayvanda', 'lab');
  grp(768, 'Çift zarlı', 'kendi DNA’sı vardır', PEN.orange, 130);
  it(40, 818, 'mitokondri', .9, 'Mitokondri', 'Oksijenli solunumla <u>ATP</u> üretir. Kas gibi çok enerji harcayan hücrelerde sayısı fazladır.', PEN.orange, -14);
  it(400, 818, 'kloroplast', .84, 'Kloroplast', 'Yeşil rengi klorofilden gelir. Işıkla <u>fotosentez</u> yapar, besin ve oksijen üretir.', PEN.green, -10);
  it(40, 940, 'cekirdek', .84, 'Çekirdek', 'DNA’yı saklar ve hücreyi yönetir. Zarındaki porlardan madde geçer.', PEN.purple);
  note(418, 944, 334, 81, '<b>Bunu da bil:</b> mitokondri ve kloroplastın kendi ribozomu vardır. Proteinlerinin bir kısmını kendileri üretirler.', PEN.orange);
  P.push(page(3, a, t));
}
// ---------- 4 ----------
seed(58); {
  let a = '', t = '';
  t += `<h1 class="t h1b" style="left:42px;top:34px;width:720px"><span style="color:${PEN.green}">Bitki</span> <span class="ve">mi,</span> <span style="color:${PEN.pink}">hayvan</span> <span class="ve">mı?</span></h1>`;
  a += ink([[48, 106], [180, 101], [330, 108], [470, 103]], 4.6, PEN.yellow);
  const box = k => [[-170 + k, -128 + k], [-60, -132 + k], [60, -127 + k], [168 - k, -130 + k], [174 - k, -40], [170 - k, 50], [172 - k, 126 - k], [50, 131 - k], [-70, 127 - k], [-172 + k, 129 - k], [-175 + k, 30], [-171 + k, -50]];
  let b = shape(box(0), PEN.green, 3.4, { o: .5 }) + shape(box(14), PEN.lime, 2.2, { o: .16, w: 14 });
  b += ink(box(17), 2.4, PEN.pink, true);
  b += shape([[-62, -84], [20, -96], [104, -84], [118, -20], [106, 52], [40, 72], [-40, 62], [-66, 0]], PEN.sky, 2.8, { o: .3, w: 13 });
  b += at(-108, -44, .62, 0, O.cekirdek()) + at(-102, 76, .66, 14, O.kloroplast()) + at(134, -92, .1, 0, '') + at(6, 91, .44, 0, O.kloroplast()) + at(98, 84, .52, -6, O.kloroplast()) + at(-24, 90, .1, 0, '') + at(134, 22, .5, 88, O.mitokondri()) + at(-118, 20, .44, -10, O.golgi());
  a += at(236, 288, 1, 0, b);
  t += T(216, 264, 150, '<b>büyük koful</b>');
  t += T(46, 434, 130, 'hücre duvarı', 'lab'); a += ink([[92, 436], [94, 426], [98, 416]], 1.8);
  t += T(186, 434, 110, 'hücre zarı', 'lab'); a += ink([[214, 436], [208, 420], [204, 402]], 1.8);
  t += T(310, 434, 120, 'kloroplast', 'lab'); a += ink([[344, 436], [340, 420], [334, 380]], 1.8);
  // karşılaştırma
  const rows = [['', 'Bitki', 'Hayvan'], ['Hücre duvarı', 1, 0], ['Kloroplast', 1, 0], ['Sentrozom', 0, 1], ['Koful', 'büyük', 'küçük'], ['Mitokondri', 1, 1], ['Şekli', 'köşeli', 'yuvarlak']];
  let y = 158;
  rows.forEach((q, i) => { q.forEach((c, j) => { const x = [452, 594, 680][j]; if (c === 1) a += ink([[x + 4, y + 16], [x + 10, y + 23], [x + 25, y + 6]], 4, PEN.green); else if (c === 0) a += line(x + 5, y + 7, x + 20, y + 22, 3.8, PEN.red, 1) + line(x + 21, y + 7, x + 5, y + 22, 3.8, PEN.red, 1); else t += T(x, y + 5, 130, i == 0 || j == 0 ? `<b>${c}</b>` : c); }); y += 36; if (i < 6) a += line(446, y - 2, 752, y - 2, i ? 1.3 : 2.8, PEN.ink, 1.5); });
  a += line(582, 160, 582, 404, 2, PEN.ink, 2);
  t += T(452, 414, 300, 'Gelişmiş bitki hücresi ile hayvan hücresinin genel karşılaştırmasıdır.', 'lab');
  // Tuzaklar
  t += T(46, 492, 600, '<h2>Yazılıda en çok karışanlar</h2>'); a += swipe(42, 498, 356, 26, PEN.red, .3);
  const tr = ['Bitki hücresinde <u>mitokondri de vardır</u>. Kloroplast besin üretir, mitokondri ise ATP.', 'Her bitki hücresinde kloroplast <u>bulunmaz</u>. Kök hücresi ışık görmez, yeşil değildir.', 'Hücre duvarı zarın yerine geçmez. Bitkide <u>ikisi de</u> vardır: dışta duvar, içte zar.'];
  tr.forEach((q, i) => { const yy = 540 + i * 44; a += [0, 60, 120].map(d => { const q = d * Math.PI / 180, X = Math.cos(q) * 9, Y = Math.sin(q) * 9; return line(61 - X, yy + 10 - Y, 61 + X, yy + 10 + Y, 3.6, [PEN.green, PEN.orange, PEN.purple][i], .6); }).join(''); t += T(88, yy, 650, q); });
  // sorular
  t += T(46, 698, 600, '<h2>Kendini dene</h2>'); a += swipe(42, 704, 170, 26, PEN.purple, .36);
  const qs = ['Kalp kası hücresinde hangi organelin sayısının fazla olmasını beklersin? Neden?', 'Hem bakteride hem insan hücresinde bulunan, protein üreten yapı hangisidir?', 'Tükürük bezi hücresinde üretilen bir enzim, hücre dışına çıkana kadar sırayla hangi yapılardan geçer?', 'Mikroskopta köşeli, hücre duvarı olan ama kloroplastı olmayan bir hücre görüyorsun. Bu bir bitki hücresi olabilir mi?', 'Hücreye alınan büyük bir besini parçalayan organel çalışmazsa ne olur?'];
  let yy = 746; qs.forEach((q, i) => { a += ink(blob(60, yy + 11, 12, 12, .05, 9), 2.6, [PEN.red, PEN.orange, PEN.green, PEN.teal, PEN.purple][i], true); t += T(54, yy + 1, 20, `<b>${i + 1}</b>`) + T(88, yy, 656, q); yy += i == 3 || i == 2 ? 50 : 32; });
  a += line(46, 968, 748, 968, 1.6, PEN.ink, 2);
  t += T(46, 978, 702, '<b>Cevaplar</b> 1. Mitokondri, çünkü kalp sürekli çalışır ve çok ATP harcar. 2. Ribozom. 3. Ribozom, granüllü ER, Golgi, hücre zarı. 4. Evet, örneğin soğan zarı hücresi ya da kök hücresi. 5. Lizozom görev yapmazsa besin sindirilemez ve hücrede birikir.', 'ans', 'transform:rotate(180deg)');
  P.push(page(4, a, t));
}
const css = `${ff('latin', 'U+0000-00FF,U+0131,U+2000-206F')}${ff('latin-ext', 'U+0100-0130,U+0132-02BA,U+1E00-1EFF')}
@page{size:210mm 297mm;margin:0}*{box-sizing:border-box;margin:0;padding:0}html{-webkit-print-color-adjust:exact}
body{font:440 14.6px/${G}px S;font-variation-settings:'BNCE' 9,'INFM' 45,'SPAC' 0;color:${PEN.ink};width:794px}
section{position:relative;width:794px;height:1122.5px;overflow:hidden;break-after:page;background:#fff linear-gradient(#dcebf5 .8px,transparent .8px) 0 0/${G}px ${G}px;background-image:linear-gradient(#e3eef6 .8px,transparent .8px),linear-gradient(90deg,#e3eef6 .8px,transparent .8px)}
section:last-child{break-after:auto}svg{position:absolute;inset:0}.t{position:absolute}b{font-weight:760}
h1{white-space:nowrap;font-size:69px;line-height:92px;font-weight:800;letter-spacing:-1px;font-variation-settings:'BNCE' 22,'INFM' 60,'SPAC' 0}
h1.h1b{font-size:47px;line-height:66px}.ve{font-size:.62em;color:${PEN.ink}}.alt{font-size:.5em;color:${PEN.ink};font-weight:560;letter-spacing:0}
h2{font-size:23px;line-height:38px;font-weight:760}h2 small{font-size:16px;font-weight:460;margin-left:16px}
.big{font-size:18px;line-height:28.4px}.small{font-size:14px}.lab{font-size:13.4px;line-height:17px}.lab i{font-style:normal}.lb{line-height:19px}.lb span{font-size:13.2px;line-height:16.5px;display:block;margin-top:2px}
.step{font-size:13.6px}.ans{font-size:12.4px;line-height:17px}.foot{display:flex;justify-content:space-between;font-size:12px;color:#5b648f}
u{text-decoration:underline;text-decoration-color:${PEN.red};text-decoration-thickness:2.2px;text-underline-offset:3px}sub{font-size:.7em;line-height:0}`;
fs.writeFileSync(path.join(__dirname, '../hucre.html'), `<!doctype html><html lang="tr"><head><meta charset="utf-8"><title>Hücre ve Organeller Ders Notu | 9. Sınıf Biyoloji</title><style>${css}</style></head><body>${P.join('')}</body></html>`);
