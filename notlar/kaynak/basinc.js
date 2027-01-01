const K = require('./kalem'), path = require('path'); const { PEN, ink, blob, shape, dot, swipe, line, arrow, at, r, seed, fill, white } = K;
const { T, fr, yaz } = require('./sayfa');
// Her büyüklüğün rengi bütün notta aynı
const C = { P: PEN.purple, F: PEN.red, A: '#2b8fd6', h: '#0f8f98', d: '#e07010', g: '#2c8f3e' };
const S = (k, n = '') => `<b style="color:${C[k]}">${k}${n && `<sub>${n}</sub>`}</b>`;
// Kenarları eşit aralıkla böler: köşe keskin kalır, çizgi elle çizilmiş gibi hafif oynar
const kose = (p, z = false, j = .5) => { const o = []; for (let i = 0; i < p.length - (z ? 0 : 1); i++) { const v = p[i], w = p[(i + 1) % p.length], n = Math.max(2, Math.round(Math.hypot(w[0] - v[0], w[1] - v[1]) / 9)); for (let q = 0; q < n; q++) { const e = q ? j : 0; o.push([v[0] + (w[0] - v[0]) * q / n + r(-e, e), v[1] + (w[1] - v[1]) * q / n + r(-e, e)]); } } if (!z) o.push(p[p.length - 1]); return o; };
const box = (x, y, w, h, j = .7) => kose([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], true, Math.min(j, .8));
const pg = []; let a, t;
const start = n => { seed(n); a = t = ''; };
const H = (x, y, s, c, o = .42) => { a += swipe(x - 4, y + 6, s.length * 12.9 + 12, 26, c, o); t += T(x, y, 700, `<h2>${s}</h2>`); };
const title = (h, c, w) => { t += `<h1 class="t h1b" style="left:42px;top:34px;width:720px"><span style="color:${c}">${h}</span></h1>`; a += ink([[48, 106], [w * .35, 101], [w * .7, 108], [w, 103]], 4.6, PEN.yellow); };
const note = (x, y, w, h, html, c) => { t += T(x + 16, y + 11, w - 30, html); a += ink([[x + 8, y], [x + w / 2, y - 4], [x + w - 8, y], [x + w, y + h / 2], [x + w - 7, y + h], [x + w / 2, y + h + 3], [x + 8, y + h], [x, y + h / 2]], 2.6, c, true); };
const lab = (x, y, w, h, to, from) => { t += T(x, y, w, h, 'lab'); if (to) a += ink([from, [(from[0] + to[0]) / 2 + 2, (from[1] + to[1]) / 2 - 3], to], 1.8); };

// ---------- 1 ----------
start(17);
t += T(46, 40, 500, '9. sınıf fizik · 3. ünite: Akışkanlar', 'small') + `<h1 class="t" style="left:42px;top:58px;width:500px"><span style="color:${C.P}">Basınç</span></h1>`;
a += ink([[48, 158], [130, 152], [220, 160], [330, 154]], 5, PEN.teal) + ink([[80, 169], [180, 164], [280, 169]], 3.4, PEN.teal);
t += T(46, 190, 420, '<b>Basınç</b>, birim yüzeye dik etki eden kuvvettir. Raptiyeye bastığında kuvvet iki uçta da aynıdır. Ama sivri uçta alan çok küçüktür, o yüzden basınç çok büyür ve raptiye duvara girer.', 'big'); a += swipe(43, 193, 64, 22, PEN.yellow, .5);
// raptiye
a += arrow([[486, 206], [510, 203], [534, 205]], 6, C.F, 15);
a += shape(box(690, 92, 44, 226, 2), PEN.brown, 3, { a: 80, o: .3 });
a += shape([[596, 198], [640, 200], [706, 205], [640, 210], [596, 212]], '#aab2d2', 2.2, { o: .5 });
a += shape([[570, 180], [594, 186], [597, 205], [594, 224], [570, 230]], PEN.red, 2.6) + shape(blob(562, 205, 13, 48, .02, 12), PEN.red, 3, { o: .5 });
lab(492, 268, 120, 'geniş baş:<br><b>küçük basınç</b>', [556, 256], [538, 270]); lab(608, 122, 90, 'sivri uç:<br><b>büyük basınç</b>', [690, 200], [652, 160]);
// formül
H(46, 344, 'Formül', PEN.purple, .36);
t += T(66, 394, 220, `${S('P')} = ${fr(S('F'), S('A'))}`, 'f');
a += ink([[50, 392], [150, 386], [246, 392], [254, 444], [247, 498], [150, 503], [52, 498], [44, 444]], 3, C.P, true);
[['P', 'basınç', 'pascal (Pa)'], ['F', 'yüzeye dik kuvvet', 'newton (N)'], ['A', 'kuvvetin etki ettiği alan', 'metrekare (m²)']].forEach(([k, n, u], i) => { const y = 388 + i * 30; t += T(296, y, 20, S(k), '', 'font-size:19px') + T(326, y, 220, n) + T(560, y, 180, u); a += line(290, y + 25, 748, y + 25, 1.2, PEN.ink, 1); });
t += T(296, 482, 450, '1 Pa, 1 metrekareye 1 newton düşmesi demektir: 1 Pa = 1 N/m²');
// tuğla
H(46, 534, 'Aynı tuğla, iki farklı basınç', PEN.orange);
a += shape(box(62, 709, 150, 37), PEN.orange, 3, { o: .5 }) + shape(box(300, 596, 37, 150), PEN.orange, 3, { o: .5, a: 60 });
a += line(46, 749, 390, 749, 4, PEN.ink, 1);
for (let i = 0; i < 6; i++) a += arrow([[74 + i * 25, 754], [74.5 + i * 25, 761], [74 + i * 25, 769]], 2.6, C.P, 6);
for (let i = 0; i < 3; i++) a += arrow([[307 + i * 11.5, 754], [307.5 + i * 11.5, 778], [307 + i * 11.5, 804]], 3, C.P, 7);
t += T(62, 684, 150, 'yatık', 'lab c') + T(344, 660, 60, 'dik', 'lab');
t += T(440, 576, 310, `Tuğlanın ağırlığı 20 N. Yatırsan da diksen de ${S('F')} değişmez, değişen ${S('A')}.`);
t += T(440, 630, 320, `<b>Yatık:</b> ${S('P')} = ${fr('20 N', '0,02 m²')} = 1000 Pa`, 'm') + T(440, 690, 320, `<b>Dik:</b> ${S('P')} = ${fr('20 N', '0,005 m²')} = 4000 Pa`, 'm');
t += T(440, 758, 310, 'Alan 4 kat küçüldü, basınç 4 kat büyüdü.'); a += swipe(437, 758, 292, 20, PEN.yellow, .45);
// grafikler
H(46, 828, 'Basıncı ne değiştirir?', PEN.lime, .5);
const ax = (x, y, l, m) => { a += arrow([[x, y], [x + .6, y - 45], [x, y - 92]], 2.6) + arrow([[x, y], [x + 55, y + .6], [x + 112, y]], 2.6); t += T(x - 20, y - 98, 16, S('P')) + T(x + 116, y - 12, 16, S(l)); a += ink(m.map(([p, q]) => [x + p, y - q]), 4.4, C[l]); };
ax(70, 984, 'F', [[2, 2], [48, 40], [96, 80]]); ax(430, 984, 'A', [[14, 84], [22, 54], [40, 31], [66, 19], [98, 13]]);
t += T(212, 890, 180, `${S('F')} artarsa ${S('P')} artar.<br>Doğru orantı.`) + T(572, 890, 180, `${S('A')} artarsa ${S('P')} azalır.<br>Ters orantı.`);
t += T(46, 1012, 340, '<b>Basıncı artıranlar:</b> bıçağın keskin ağzı, çivi ucu, krampon dişi') + T(406, 1012, 346, '<b>Basıncı azaltanlar:</b> kayak, iş makinesi paleti, geniş çanta askısı');
pg.push([a, t]);

// ---------- 2 ----------
start(23); title('Sıvı basıncı', C.h, 330);
const water = p => fill(p, PEN.sky, { o: .3, w: 12, a: -12, shift: 0 });
a += water(kose([[74, 178], [345, 178], [345, 420], [74, 420]], true)) + ink([[74, 176], [120, 172], [165, 179], [210, 173], [255, 179], [300, 173], [344, 177]], 3, '#2b8fd6');
a += ink(kose([[72, 146], [74, 421], [345, 421], [347, 146]]), 4.4);
[[212, 26], [272, 56], [332, 88], [392, 120]].forEach(([y, l]) => { a += arrow([[80 + l, y], [80 + l / 2, y + .5], [81, y]], 3.6, C.P, 10) + arrow([[339 - l, y], [339 - l / 2, y + .5], [338, y]], 3.6, C.P, 10); });
a += arrow([[372, 300], [372.6, 240], [372, 178]], 2.4, C.h, 9) + arrow([[372, 300], [372.6, 360], [372, 420]], 2.4, C.h, 9); t += T(380, 286, 20, S('h'), '', 'font-size:22px');
t += T(74, 432, 290, 'Derine indikçe basınç artar: oklar uzuyor.', 'lab c');
t += T(440, 136, 300, `${S('P')} = ${S('h')} · ${S('d')} · ${S('g')}`, 'f', 'font-size:40px'); a += ink([[430, 134], [580, 129], [736, 134], [744, 168], [737, 203], [580, 207], [431, 203], [423, 168]], 3, C.P, true);
[['h', 'yüzeye olan derinlik (m)'], ['d', 'sıvının yoğunluğu (kg/m³)'], ['g', 'yer çekimi ivmesi, 10 N/kg alınır']].forEach(([k, n], i) => { t += T(430, 222 + i * 28, 20, S(k), '', 'font-size:18px') + T(456, 222 + i * 28, 300, n); });
note(424, 326, 330, 84, `<b>Örnek:</b> 2 m derinlikte suyun basıncı kaçtır? Su için ${S('d')} = 1000 kg/m³<br>${S('P')} = 2 · 1000 · 10 = <b>20 000 Pa</b>`, PEN.orange);
H(46, 474, 'Kabın şekli önemli mi?', PEN.teal);
const kap = [[[60, 536], [61, 664], [150, 664], [151, 536]], [[182, 536], [230, 664], [294, 664], [342, 536]], [[402, 536], [402, 594], [364, 634], [364, 664], [478, 664], [478, 634], [440, 594], [440, 536]]];
const su = [[[60, 556], [61, 664], [150, 664], [151, 556]], [[189.5, 556], [230, 664], [294, 664], [334.5, 556]], [[402, 556], [402, 594], [364, 634], [364, 664], [478, 664], [478, 634], [440, 594], [440, 556]]];
kap.forEach((k, i) => { a += fill(kose(su[i], true), PEN.sky, { o: .34, w: 10, a: -12, shift: 0 }) + line(su[i][0][0], 556, su[i][su[i].length - 1][0], 556, 2.6, '#2b8fd6', 1) + ink(kose(k), 4); const m = [105, 262, 421][i]; a += dot(m, 652, 5.5, C.P); });
for (let x = 50; x < 480; x += 16) a += line(x, 556, x + 7, 556, 1.2, PEN.ink, .3);
t += T(504, 528, 250, `Hayır. Sıvı aynı ve derinlik aynıysa <u>dipteki basınç eşittir</u>. Geniş kapta daha çok su var, ama basınç suyun miktarına değil ${S('h')} değerine bakar.`);
t += T(60, 680, 420, 'Mor noktaların üçünde de basınç aynı.', 'lab c');
t += T(504, 654, 250, 'Barajın duvarı bu yüzden altta kalın yapılır.');
// su cenderesi
H(46, 726, 'Su cenderesi', PEN.red, .3);
a += water(kose([[71, 864], [72, 1010], [397, 1010], [398, 864], [246, 864], [244, 963], [122, 963], [120, 864]], true));
a += ink(kose([[70, 838], [72, 1010], [397, 1010], [398, 838]]), 4.4) + ink(kose([[120, 838], [122, 963], [244, 963], [246, 838]]), 4.4);
a += shape(box(73, 852, 44, 13, .8), '#aab2d2', 2.4, { o: .6 }) + shape(box(249, 852, 146, 13, .8), '#aab2d2', 2.4, { o: .6 });
a += arrow([[95, 800], [95.5, 824], [95, 847]], 4.6, C.F, 11) + arrow([[322, 848], [323, 812], [322, 774]], 9, C.F, 19);
t += T(104, 800, 60, S('F', 1), '', 'font-size:18px') + T(340, 790, 60, S('F', 2), '', 'font-size:22px') + T(84, 876, 40, S('A', 1)) + T(312, 876, 40, S('A', 2));
t += T(440, 736, 312, `Sıvı, üzerine yapılan basıncı <u>her yere aynen iletir</u>. İki pistonda basınç eşittir:`);
t += T(440, 784, 300, `${fr(S('F', 1), S('A', 1))} = ${fr(S('F', 2), S('A', 2))}`, 'm', 'font-size:23px;line-height:60px');
note(424, 866, 330, 122, `<b>Örnek:</b> ${S('A', 1)} = 10 cm², ${S('A', 2)} = 200 cm². Küçük pistona 50 N uygulanıyor.<br>Alan 20 kat büyük, kuvvet de 20 kat büyür:<br>${S('F', 2)} = 50 · 20 = <b>1000 N</b>`, PEN.orange);
t += T(46, 1032, 700, 'Araba kaldıran lift ve hidrolik fren aynı fikirle çalışır: küçük kuvvetle büyük kuvvet elde edilir.');
pg.push([a, t]);

// ---------- 3 ----------
start(37); title('Açık hava basıncı', '#2b8fd6', 440);
t += T(46, 128, 700, 'Üstümüzde kilometrelerce hava var. Bu havanın ağırlığı her yüzeye basınç yapar.', '', 'font-size:16.4px');
H(46, 172, 'Torricelli deneyi', PEN.orange);
// kap + cam boru
const hg = '#8c96b8';
a += fill(kose([[82, 492], [338, 492], [338, 556], [82, 556]], true), hg, { o: .5, w: 9, a: -8, shift: 0 });
a += white(box(192, 236, 36, 292, .3)) + fill(kose([[192, 300], [228, 300], [228, 530], [192, 530]], true), hg, { o: .5, w: 9, a: -8, shift: 0 }) + line(192, 300, 228, 300, 3, PEN.ink, .5);
a += ink([[190, 530], [190, 380], [191, 246], [198, 233], [210, 230], [222, 233], [229, 246], [230, 380], [230, 530]], 3.4);
a += ink(kose([[80, 456], [81, 557], [339, 557], [340, 456]]), 4.4) + line(82, 492, 189, 492, 2.8, PEN.ink, 1) + line(231, 492, 338, 492, 2.8, PEN.ink, 1);
[[108, 0], [140, 0], [170, 0], [292, 0], [320, 0]].forEach(([x]) => a += arrow([[x, 440], [x + .5, 462], [x, 485]], 3.6, '#2b8fd6', 9));
a += arrow([[262, 400], [262.5, 350], [262, 302]], 2.4, C.h, 9) + arrow([[262, 398], [262.5, 440], [262, 488]], 2.4, C.h, 9) + line(236, 300, 268, 300, 1.4, PEN.ink, .5);
t += T(272, 348, 90, '<b>76 cm</b>', '', `font-size:18px;color:${C.h}`);
lab(66, 252, 90, 'boşluk', [206, 266], [116, 261]); lab(60, 416, 130, 'hava bastırır', null); lab(300, 580, 70, 'cıva', [300, 530], [312, 582]);
const adim = [['1', 'Bir ucu kapalı uzun cam boru cıvayla doldurulur.'], ['2', 'Ters çevrilip cıva dolu kaba daldırılır.'], ['3', 'Cıva biraz iner ve deniz kıyısında <u>76 cm’de durur</u>.']];
adim.forEach(([n, s], i) => { const y = 228 + i * 48; a += ink(blob(410, y + 11, 12, 12, .05, 9), 2.6, [PEN.red, PEN.orange, PEN.green][i], true); t += T(404, y + 1, 20, `<b>${n}</b>`) + T(434, y, 320, s); });
t += T(404, 380, 350, '<b>Neden durur?</b> Kaptaki cıvaya bastıran hava, borudaki cıva sütununu dengeler. Yani açık hava basıncı, 76 cm yükseklikteki cıvanın yaptığı basınca eşittir.');
note(398, 484, 356, 81, '<b>1 atm</b> = 76 cm cıva basıncı<br>1 atm = 101 325 Pa<br>Kısaca yaklaşık 100 000 Pa', C.P);
// dağ
H(46, 612, 'Yükseğe çıkınca azalır', PEN.lime, .5);
a += shape(kose([[104, 776], [140, 736], [170, 694], [194, 664], [216, 696], [244, 731], [282, 776]], true), PEN.green, 3.2, { o: .4, w: 12 }) + shape([[170, 687], [194, 664], [215, 688], [204, 693], [193, 685], [181, 695]], '#dfe8f5', 2.4, { o: .5 });
a += line(50, 778, 370, 778, 3.6, PEN.ink, 1);
for (let i = 0; i < 150; i++) { const u = K.rnd(), y = 770 - 120 * u ** 1.9, x = r(54, 368); if (Math.abs(x - 193) > (y - 660) * .78 + 9) a += dot(x, y, 2.3, '#2b8fd6'); }
t += T(46, 788, 340, 'Yükseldikçe üstümüzde daha az hava kalır, basınç düşer. Dağın tepesinde cıva <b>76 cm’den kısadır</b>. Dağ yolunda kapalı cips paketi de bu yüzden şişer.');
// rüzgâr
H(414, 612, 'Rüzgâr nasıl oluşur?', PEN.sky, .5);
a += shape(blob(478, 716, 56, 46, .03, 14), PEN.sky, 2.8, { o: .22 }) + shape(blob(688, 716, 56, 46, .03, 14), PEN.sky, 2.8, { o: .08 });
const hava = (x, y, n, m) => { const k = []; for (let d = 0; k.length < n && d < 4000; d++) { const X = r(-46, 46), Y = r(-36, 36); if ((X / 46) ** 2 + (Y / 36) ** 2 < 1 && k.every(q => Math.hypot(q[0] - X, q[1] - Y) > m)) k.push([X, Y]); } k.forEach(q => a += dot(x + q[0], y + q[1], 2.5, '#2b8fd6')); };
hava(478, 716, 54, 7); hava(688, 716, 12, 15);
[698, 716, 734].forEach((y, i) => a += arrow([[544 - i % 2 * 4, y], [582, y - 3], [624 - i % 2 * 4, y]], 4, C.g, 12));
t += T(418, 650, 120, '<b>yüksek basınç</b>', 'lab c') + T(628, 650, 120, '<b>alçak basınç</b>', 'lab c') + T(540, 668, 88, `<b style="color:${C.g}">rüzgâr</b>`, 'lab c');
t += T(414, 772, 340, 'Açık hava basıncı her yerde aynı değildir. Sıcaklık değişince havanın yoğunluğu da değişir. Hava, <u>yüksek basınçtan alçak basınca</u> akar. Rüzgâr böyle oluşur.');
// günlük
H(46, 874, 'Günlük hayatta', PEN.pink, .36);
a += shape(kose([[70, 944], [80, 1055], [128, 1055], [138, 944]], true), PEN.sky, 2.8, { o: .16 }) + fill(kose([[73, 974], [80, 1054], [128, 1054], [135, 974]], true), PEN.orange, { o: .5, w: 8, shift: 0 }) + line(73, 973, 135, 973, 2.2, PEN.ink, 1);
a += ink([[100, 1044], [112, 980], [122, 926], [142, 912]], 9, PEN.ink) + ink([[100, 1044], [112, 980], [122, 926], [142, 912]], 5, '#ff9fc6') + arrow([[84, 936], [84.5, 950], [84, 967]], 3.2, '#2b8fd6', 8);
t += T(170, 930, 220, '<b>Pipet:</b> İçindeki havayı çekersin, basınç düşer. Dışarıdaki hava bardaktaki sıvıya bastırır ve onu <u>yukarı iter</u>.');
a += line(414, 926, 414, 1058, 5, PEN.ink, 1) + shape([[418, 952], [434, 966], [444, 984], [444, 1000], [434, 1018], [418, 1032]], PEN.red, 2.8, { o: .5 }) + shape(box(445, 984, 20, 16, .6), PEN.red, 2.4, { o: .7 });
[[488, 992, 470], [466, 950, 446], [466, 1034, 446]].forEach(([x, y, z]) => a += arrow([[x + 6, y], [(x + z) / 2 + 3, y + .5], [z + 1, y + (y < 990 ? 9 : y > 1000 ? -9 : 0)]], 3.2, '#2b8fd6', 8));
t += T(510, 930, 242, '<b>Vantuz:</b> Bastırınca altındaki hava çıkar. Dışarıdaki hava onu duvara iter, vantuz da düşmez.');
pg.push([a, t]);

// ---------- 4 ----------
start(53); title('Toparla ve dene', PEN.green, 420);
[['Basınç', `${S('P')} = ${fr(S('F'), S('A'))}`, 'Kuvvet büyür, alan küçülürse artar.', PEN.purple], ['Sıvı basıncı', `${S('P')} = ${S('h')} · ${S('d')} · ${S('g')}`, 'Derinlik ve yoğunlukla artar.', PEN.teal], ['Açık hava basıncı', '1 atm = 76 cm cıva', 'Yükseğe çıktıkça azalır.', PEN.sky]].forEach(([n, f, d, c], i) => {
  const x = 46 + i * 240; a += swipe(x - 3, 137, n.length * 8.8 + 10, 20, c, .42); t += T(x, 136, 220, `<b>${n}</b>`) + T(x, 164, 222, f, 'm', `font-size:${i == 2 ? 19 : 23}px;line-height:58px`) + T(x, 230, 214, d); if (i) a += line(x - 16, 138, x - 16, 262, 1.8, PEN.ink, 2);
});
H(46, 296, 'Yazılıda en çok karışanlar', PEN.red, .3);
['<b>Kuvvet ile basınç aynı şey değildir.</b> Kuvvetin birimi newton, basıncın birimi pascaldır.', '<b>Alanı metrekareye çevir.</b> 1 m² = 10 000 cm², yani 50 cm² = 0,005 m².', `<b>${S('h')} dipten değil yüzeyden ölçülür.</b> Yüzeye yakın noktada sıvı basıncı küçüktür.`, '<b>Su cenderesinde eşit olan basınçtır.</b> Büyük pistonda kuvvet daha büyüktür.'].forEach((q, i) => {
  const y = 346 + i * 33, c = [PEN.green, PEN.orange, PEN.purple, PEN.teal][i]; a += [0, 60, 120].map(d => { const z = d * Math.PI / 180, X = Math.cos(z) * 9, Y = Math.sin(z) * 9; return line(61 - X, y + 10 - Y, 61 + X, y + 10 + Y, 3.6, c, .6); }).join(''); t += T(88, y, 664, q); });
H(46, 494, 'Kendini dene', PEN.purple, .36);
const qs = ['Bir çocuk karda botla batıyor, kayakla batmıyor. Nedenini basınçla açıkla.', '600 N ağırlığındaki Elif iki ayağı üstünde duruyor. Ayakkabı tabanlarının toplam alanı 0,04 m². Elif’in yere yaptığı basınç kaç Pa? Tek ayağını kaldırırsa kaç Pa olur?', 'Biri geniş, biri dar iki kaba aynı yüksekliğe kadar su konuyor. Hangi kabın dibindeki su basıncı daha büyüktür?', 'Bir su cenderesinde küçük pistonun alanı 5 cm², büyük pistonun alanı 100 cm². Küçük pistona 20 N kuvvet uygulanırsa büyük piston kaç N’luk yükü dengeler?', 'Torricelli deneyi yüksek bir dağın tepesinde yapılırsa cıva yine 76 cm’de mi durur? Neden?'];
let yy = 544; qs.forEach((q, i) => { const two = [0, 1, 1, 1, 0][i]; a += ink(blob(60, yy + 11, 12, 12, .05, 9), 2.6, [PEN.red, PEN.orange, PEN.green, PEN.teal, PEN.purple][i], true); t += T(54, yy + 1, 20, `<b>${i + 1}</b>`) + T(88, yy, 660, q); const e = yy + (two ? 38 : 19); a += line(90, e + 30, 746, e + 30, 1, '#9aa3c4', .6); yy = e + 47; });
a += line(46, 942, 748, 942, 1.6, PEN.ink, 2);
t += T(46, 954, 702, `<b>Cevaplar</b> 1. Çocuğun ağırlığı aynı kalır. Kayağın alanı büyük olduğu için kara yaptığı basınç küçülür ve batmaz. 2. İki ayakla 600 / 0,04 = 15 000 Pa. Tek ayakla alan yarıya iner, basınç 2 katına çıkar: 30 000 Pa. 3. Eşittir, çünkü sıvı ve derinlik aynı. 4. Alan 20 kat büyük, kuvvet de 20 kat büyür: 400 N. 5. Hayır, 76 cm’den kısa olur. Dağın tepesinde açık hava basıncı daha küçüktür.`, 'ans', 'transform:rotate(180deg)');
pg.push([a, t]);
yaz(path.join(__dirname, '../basinc.html'), '9. Sınıf Fizik Basınç Ders Notu', '9. sınıf fizik · Basınç', pg);
