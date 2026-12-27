const K = require('./kalem'), path = require('path'); const { PEN, ink, blob, shape, dot, swipe, line, arrow, at, r, fill, white } = K;
const { fr, yaz } = require('./sayfa'); const { Sayfa, kose, box } = require('./yardim');
const C = { F: PEN.red, G: PEN.purple, V: '#2b8fd6', d: '#e07010', g: '#2c8f3e' };
const S = (k, n = '') => `<b style="color:${C[k]}">${k}${n && `<sub>${n}</sub>`}</b>`;
const Fk = S('F', 'k'), G = S('G'), Vb = S('V', 'b'), ds = S('d', 'sıvı'), dc = S('d', 'cisim'), g = S('g');
const MAVI = '#2b8fd6', tas = '#8c96b8';
const cisim = (x, y, w, h, c, o = .5) => shape(box(x, y, w, h), c, 2.8, { o });
let p; const pg = [], bitir = () => pg.push([p.a, p.t]);

// ---------- 1 ----------
p = new Sayfa(19); p.kapak('9. sınıf fizik · 3. ünite: Akışkanlar', 'Kaldırma kuvveti', PEN.red, 610, 66);
p.y(46, 188, 700, 'Sıvılar ve gazlar, içlerindeki cismi yukarı iter. Bu itmeye <b>kaldırma kuvveti</b> denir. Denizin içinde arkadaşını kolayca kaldırabilmenin sebebi budur.', 'big').c(swipe(521, 191, 164, 22, PEN.yellow, .5));
p.H(46, 268, 'Nasıl ölçülür?', PEN.orange);
const dina = (x, y, uz, n) => { p.c(line(x - 34, y, x + 34, y, 4.6, PEN.ink, .5), line(x, y, x, y + 12, 2.4, PEN.ink, .4), shape(box(x - 13, y + 12, 26, 84), PEN.yellow, 2.6, { o: .42 })); for (let i = 0; i < 6; i++) p.c(line(x - 7, y + 26 + i * 11, x + 3, y + 26 + i * 11, 1.4, PEN.ink, .2)); p.c(line(x - 10, y + 26 + n * 5.5, x + 10, y + 26 + n * 5.5, 3.6, PEN.red, .3), line(x, y + 96, x, y + uz, 2.2, PEN.ink, .6)); };
p.kap(224, 480, 128, 112, 24);
dina(112, 324, 180, 10); dina(288, 324, 204, 6);
p.c(cisim(90, 504, 44, 44, tas), cisim(266, 528, 44, 44, tas));
p.y(140, 372, 60, '<b>10 N</b>', '', 'font-size:18px').y(316, 372, 60, '<b>6 N</b>', '', 'font-size:18px').y(72, 600, 80, 'havada', 'lab c').y(248, 600, 80, 'suda', 'lab c');
p.y(404, 318, 344, 'Cismi dinamometreye as, önce havada sonra suda tart. Suda daha küçük bir değer okursun. <u>Aradaki fark kaldırma kuvvetidir.</u>');
p.y(404, 392, 344, `${Fk} = 10 N − 6 N = <b>4 N</b>`, 'm', 'font-size:22px');
p.not(400, 446, 350, 82, `<b>Dikkat:</b> cisim suda hafiflemez, ağırlığı ${G} hâlâ 10 N’dur. Su yukarı doğru ittiği için dinamometre daha az gösterir.`, PEN.purple);
p.y(404, 552, 344, 'Suda okunan değere <b>görünür ağırlık</b> da denir.');
p.H(46, 646, 'Bu kuvvet nereden gelir?', PEN.teal);
p.kap(70, 700, 296, 250, 34); p.c(cisim(158, 800, 108, 92, PEN.orange, .45));
[178, 212, 246].forEach(x => { p.ok(x, 772, x, 795, 3.4, C.G, 8); p.ok(x, 942, x, 898, 5, C.F, 11); });
[[822, 16], [848, 21], [874, 26]].forEach(([y, l]) => { p.ok(152 - l, y, 152, y, 2.6, tas, 7); p.ok(272 + l, y, 272, y, 2.6, tas, 7); });
p.y(76, 750, 90, 'üstte<br>basınç küçük', 'lab').y(270, 906, 86, 'altta<br>basınç büyük', 'lab');
p.no(416, 712, 1, PEN.purple).y(440, 702, 310, 'Sıvı basıncı derine indikçe artar.');
p.no(416, 758, 2, PEN.red).y(440, 748, 310, 'Cismin altı üstünden daha derindedir. Bu yüzden alttan yukarı iten kuvvet daha büyüktür.');
p.no(416, 824, 3, PEN.teal).y(440, 814, 310, 'Yanlardan gelen kuvvetler eşit ve zıttır, birbirini dengeler.');
p.y(404, 872, 346, `Geriye yukarı doğru bir kuvvet kalır:<br>${Fk} = alttan iten − üstten iten`).c(swipe(400, 892, 262, 20, PEN.yellow, .45));
p.y(46, 976, 700, 'Hava da bir akışkandır, o da cisimleri kaldırır. Uçan balonun yükselmesi bundandır. Ama havanın yoğunluğu çok küçük olduğu için çoğu cisimde bunu fark etmeyiz.');
bitir();

// ---------- 2 ----------
p = new Sayfa(31); p.baslik('Neye bağlı, neye değil?', MAVI, 560);
p.y(74, 140, 330, `${Fk} = ${Vb} · ${ds} · ${g}`, 'f', 'font-size:35px').c(ink([[50, 136], [210, 130], [382, 136], [390, 172], [383, 208], [210, 212], [51, 208], [43, 172]], 3, C.F, true));
[[Fk, 'kaldırma kuvveti (N)'], [Vb, 'cismin batan hacmi (m³)'], [ds, 'sıvının yoğunluğu (kg/m³)'], [g, 'yer çekimi ivmesi, 10 N/kg alınır']].forEach(([k, n], i) => p.y(414, 130 + i * 25, 60, k).y(474, 130 + i * 25, 280, n));
const cift = (y, h, renk, no, soz, ciz) => { p.H(46, y, h, renk); ciz(y + 48); p.y(430, y + 52, 322, soz); };
cift(236, 'Batan hacim artarsa artar', PEN.sky, 1, `Cismin ne kadarı suyun içindeyse o kadar itilir. Yarısı batmışken kuvvet ${Fk} ise tamamı batınca <b>2 katı</b> olur.<br><br>${Vb} cismin bütün hacmi değil, <u>sadece batan kısmıdır</u>.`, y => {
  p.kap(60, y + 14, 150, 128, 44).kap(238, y + 14, 150, 128, 44); p.c(cisim(110, y + 33, 50, 50, PEN.orange), cisim(288, y + 78, 50, 50, PEN.orange), line(60, y + 58, 210, y + 58, 2.4, MAVI, 1));
  p.ok(135, y + 122, 135, y + 90, 4, C.F, 9).ok(352, y + 134, 352, y + 70, 4, C.F, 14); });
cift(442, 'Sıvı yoğunsa artar', PEN.orange, 2, `Tuzlu su, tatlı sudan daha yoğundur. Aynı yumurta tatlı suda dibe batar, bol tuzlu suda yüzer.<br><br>Denizde yüzmek havuzda yüzmekten bu yüzden daha kolaydır.`, y => {
  p.kap(60, y + 14, 150, 128, 34).kap(238, y + 14, 150, 128, 34, PEN.teal, .42); const yum = (a, b) => shape(blob(a, b, 27, 20, .015, 12), '#f3c79b', 2.8, { o: .6 });
  p.c(yum(135, y + 119), yum(313, y + 46)); for (let i = 0; i < 16; i++) p.c(dot(r(250, 376), y + r(74, 134), 2, '#fff'));
  p.y(60, y + 146, 150, 'tatlı su', 'lab c').y(238, y + 146, 150, 'tuzlu su', 'lab c'); });
p.H(46, 660, 'Taşan sıvının ağırlığına eşittir', PEN.lime, .5);
p.kap(70, 722, 150, 150, 20); p.c(white(box(213, 736, 16, 9)), line(216, 738, 250, 748, 3.6, PEN.ink, .5), line(218, 750, 246, 758, 3.6, PEN.ink, .5));
p.c(cisim(118, 790, 54, 54, PEN.brown), ink([[250, 754], [262, 766], [265, 790], [264, 820]], 5, '#7cc4f2')); p.kap(236, 812, 84, 60, 26);
p.y(244, 880, 90, 'taşan su', 'lab').y(74, 880, 150, 'ağzına kadar dolu', 'lab');
p.y(430, 712, 322, `Ağzına kadar dolu kaba cisim bırakırsan batan hacim kadar su taşar. <u>Taşan suyun ağırlığı, kaldırma kuvvetine eşittir.</u> Buna Arşimet ilkesi denir.`);
p.y(430, 806, 322, 'Taşan su 4 N geliyorsa, cismi iten kuvvet de 4 N’dur.');
p.not(46, 926, 340, 104, `<b>Örnek:</b> Hacmi 0,002 m³ olan taş suya tamamen batıyor. Su için ${S('d')} = 1000 kg/m³<br>${Fk} = 0,002 · 1000 · 10 = <b>20 N</b>`, PEN.orange);
p.not(412, 926, 340, 104, `<b>Tamamı batmışsa şunlar etkilemez:</b><br>cismin ağırlığı ve yapıldığı madde,<br>bulunduğu derinlik,<br>kaptaki toplam su miktarı`, PEN.red);
bitir();

// ---------- 3 ----------
p = new Sayfa(43); p.baslik('Yüzer mi, batar mı?', PEN.green, 480);
p.y(46, 126, 700, `Cismin yoğunluğunu sıvınınkiyle karşılaştır. <b style="color:${C.F}">Kırmızı ok</b> kaldırma kuvveti, <b style="color:${C.G}">mor ok</b> ağırlık.`);
const dur = [['Yüzer', PEN.lime, PEN.yellow, `${dc} &lt; ${ds}`, `${Fk} = ${G}`, 'Bir kısmı dışarıda kalır.'], ['Askıda kalır', PEN.sky, PEN.pink, `${dc} = ${ds}`, `${Fk} = ${G}`, 'Tamamı batar, bırakılan yerde durur.'], ['Batar', PEN.red, tas, `${dc} &gt; ${ds}`, `${Fk} &lt; ${G}`, 'Dibe iner, tabana oturur.']];
dur.forEach(([n, c, o, yo, ku, soz], i) => { const x = 56 + i * 242, y = 212, cy = [y + 28, y + 90, y + 165][i];
  p.H(x - 6, 158, n, c); p.kap(x, y, 196, 218, 52); p.c(cisim(x + 72, cy, 52, 52, o, .55)); if (i == 0) p.c(line(x, y + 52, x + 196, y + 52, 2.4, MAVI, 1));
  const m = x + 98; p.ok(m - 40, cy + 40, m - 40, cy + 40 - (i == 2 ? 34 : 54), 5, C.F, 11); p.ok(m + 40, cy - (i == 2 ? 18 : 2), m + 40, cy + 52, 5, C.G, 11);
  p.y(x, 442, 200, yo, 'm c', 'font-size:20px').y(x, 474, 200, ku, 'm c', 'font-size:20px').y(x - 6, 512, 210, soz, 'c'); });
p.c(line(46, 572, 748, 572, 1.6, PEN.ink, 2));
p.H(46, 586, 'Günlük hayatta', PEN.pink, .36);
// gemi
p.c(shape(kose([[62, 690], [212, 690], [190, 728], [84, 728]], true), PEN.red, 2.8, { o: .5 }), shape(box(104, 664, 62, 25), '#dfe6f5', 2.4), shape(box(134, 642, 18, 22), PEN.orange, 2.4));
p.c(fill(kose([[46, 712], [228, 712], [228, 748], [46, 748]], true), PEN.sky, { o: .3, w: 9, a: -8, shift: 0 }), ink([[46, 712], [76, 708], [106, 714], [137, 709], [168, 714], [198, 709], [228, 712]], 2.8, MAVI));
p.y(246, 644, 170, '<b>Gemi</b> çeliktendir ama içi havayla doludur. Bütün olarak yoğunluğu sudan küçük olur ve yüzer.');
// denizaltı
p.c(fill(kose([[430, 636], [580, 636], [580, 748], [430, 748]], true), PEN.sky, { o: .3, w: 10, a: -8, shift: 0 }), shape([[446, 706], [452, 690], [478, 682], [520, 682], [556, 690], [568, 704], [556, 718], [520, 726], [478, 726], [452, 720]], PEN.yellow, 2.8, { o: .6 }), shape(box(494, 664, 26, 18), PEN.yellow, 2.4, { o: .6 }), ...[474, 504, 534].map(x => shape(blob(x, 703, 6, 6, .04, 8), '#dfe6f5', 2)));
p.y(596, 636, 156, '<b>Denizaltı</b> dalmak için tanklarına su alır, ağırlaşır. Çıkarken suyu dışarı atar.');
// balon
p.c(shape([[74, 834], [92, 802], [130, 790], [168, 802], [186, 834], [176, 868], [148, 894], [112, 894], [84, 868]], PEN.orange, 2.8, { o: .5 }), ink([[130, 791], [116, 840], [122, 893]], 1.8), ink([[130, 791], [146, 840], [139, 893]], 1.8), line(114, 896, 120, 918, 1.8), line(147, 896, 141, 918, 1.8), shape(box(117, 918, 27, 20), PEN.brown, 2.6));
p.ok(206, 872, 206, 818, 5, C.F, 12);
p.y(246, 808, 170, '<b>Sıcak hava balonu</b> içindeki hava ısınınca seyrelir. Balon, çevresindeki soğuk havadan daha az yoğun olur ve yükselir.');
// can yeleği
p.c(shape([[462, 806], [486, 798], [494, 822], [505, 834], [516, 822], [524, 798], [548, 806], [556, 850], [552, 916], [505, 921], [458, 916], [454, 850]], PEN.orange, 2.8, { o: .6 }), line(505, 834, 505, 920, 2.4), line(457, 866, 553, 866, 4, PEN.ink, 1), line(458, 892, 552, 892, 4, PEN.ink, 1));
p.y(596, 808, 156, '<b>Can yeleği</b> çok hafiftir ama hacmi büyüktür. Batan hacmi artırır, su seni daha çok iter.');
p.not(46, 968, 706, 62, `<b>Akılda kalsın:</b> yüzen ve askıda kalan cisimde kuvvetler dengededir, ${Fk} = ${G}. Batan cisme de kaldırma kuvveti etki eder, yalnızca ağırlığını dengelemeye yetmez.`, PEN.green);
bitir();

// ---------- 4: Bernoulli ----------
p = new Sayfa(83); p.baslik('Bernoulli ilkesi', PEN.teal, 400);
p.y(46, 126, 700, 'Akan suyun ya da havanın hızı artarsa, çevresine yaptığı basınç azalır. Yavaş akan yerde basınç büyüktür.', '', 'font-size:16.4px;line-height:26px').c(swipe(43, 128, 420, 21, PEN.yellow, .4));
p.H(46, 200, 'Boru daralınca ne olur?', PEN.sky);
{ const ust = [[60, 400], [190, 400], [230, 402], [280, 440], [320, 444], [470, 444], [510, 440], [560, 402], [600, 400], [736, 400]], alt = ust.map(([x, y]) => [x, 940 - y]);
  // düşey tüpler: su yüksekliği basıncı gösterir
  [[130, 300], [395, 392], [668, 304]].forEach(([x, y]) => { const b = x == 395 ? 446 : 402; p.c(fill(box(x - 11, y, 22, b - y + 6, .2), PEN.sky, { o: .36, w: 9, a: -12, shift: 0 }), ink([[x - 13, 272], [x - 13, (272 + b) / 2], [x - 13, b]], 3.4), ink([[x + 13, 272], [x + 13, (272 + b) / 2], [x + 13, b]], 3.4), line(x - 11, y, x + 11, y, 2.6, MAVI, .3)); });
  p.c(fill(K.spline(ust, false, 5).concat(kose([ust[9], alt[9]]), K.spline(alt, false, 5).reverse(), kose([alt[0], ust[0]])), PEN.sky, { o: .36, w: 12, a: -8, shift: 0 }), ink(ust, 4.2), ink(alt, 4.2));
  p.c(...[130, 395, 668].map(x => line(x - 10, x == 395 ? 444 : 400, x + 10, x == 395 ? 444 : 400, 5, '#cfe7f8', 0)));
  p.ok(84, 450, 132, 450, 4, C.F, 10).ok(84, 490, 132, 490, 4, C.F, 10).ok(330, 470, 456, 470, 6, C.F, 15).ok(640, 450, 688, 450, 4, C.F, 10).ok(640, 490, 688, 490, 4, C.F, 10);
  p.y(60, 550, 170, '<b>Geniş yer</b><br>su yavaş, basınç büyük', 'c').y(290, 510, 220, '<b>Dar yer</b><br>su hızlı, basınç küçük', 'c').y(580, 550, 170, '<b>Geniş yer</b><br>su yavaş, basınç büyük', 'c'); }
p.y(420, 296, 200, 'Tüpteki su ne kadar yüksekse basınç o kadar büyük.', 'lab');
p.no(60, 624, 1, PEN.red).y(84, 614, 660, 'Borunun her yerinden aynı sürede <u>aynı miktarda su</u> geçmek zorundadır.');
p.no(60, 658, 2, PEN.orange).y(84, 648, 660, 'Dar yerde bunun olabilmesi için su <u>hızlanır</u>. Hortumun ucunu sıkınca suyun fışkırması gibi.');
p.no(60, 692, 3, PEN.teal).y(84, 682, 660, 'Hızlanan suyun boru duvarına yaptığı <u>basınç azalır</u>.');
p.H(46, 730, 'Günlük hayatta', PEN.pink, .36);
// çatı
p.c(cisim(84, 846, 110, 64, PEN.yellow, .3), shape(kose([[70, 838], [139, 790], [208, 838]], true), PEN.red, 2.8, { o: .5 }), shape(box(126, 874, 26, 36), PEN.brown, 2.2));
p.c(arrow([[58, 806], [136, 772], [226, 790]], 4, MAVI, 12)); p.ok(139, 834, 139, 804, 4.4, C.F, 10);
p.y(46, 924, 200, '<b>Uçan çatı:</b> Fırtınada çatının üstünden hızlı hava geçer, üstteki basınç düşer. İçerideki basınç çatıyı yukarı iter.');
// kağıt
p.c(ink([[306, 836], [340, 818], [390, 812], [450, 820]], 5, '#8c96b8'), ink([[306, 836], [336, 852], [370, 884], [392, 912]], 2, '#aab2d2'), arrow([[300, 806], [350, 786], [440, 788]], 4, MAVI, 12)); p.ok(384, 852, 384, 822, 4.4, C.F, 10);
p.y(290, 924, 200, '<b>Kâğıt deneyi:</b> Kâğıdın üstüne üfle. Üstte hava hızlanır, basınç düşer. Sarkan kâğıt yukarı kalkar.');
// kamyon ve otomobil (üstten)
p.c(shape(box(560, 786, 150, 40), PEN.orange, 2.8, { o: .5 }), shape(box(714, 790, 26, 32), PEN.orange, 2.6), shape([[606, 880], [612, 866], [640, 862], [676, 864], [690, 880], [676, 896], [640, 898], [612, 894]], PEN.lime, 2.8, { o: .6 }), line(628, 866, 628, 894, 2), line(660, 866, 660, 894, 2)); p.ok(546, 844, 730, 844, 4, MAVI, 12).ok(648, 916, 648, 902, 4.4, C.F, 8);
p.y(534, 924, 216, '<b>Yan yana araçlar:</b> Hızlı geçen kamyon ile otomobil arasında hava hızlanır, basınç düşer. Dıştaki hava otomobili kamyona doğru iter.');
p.y(46, 1040, 700, '<b>Dikkat:</b> Uçağın havada kalması yalnızca Bernoulli ilkesiyle açıklanmaz.').c(swipe(43, 1040, 56, 20, PEN.yellow, .5));
bitir();

// ---------- 5 ----------
p = new Sayfa(61); p.baslik('Toparla ve dene', PEN.purple, 420);
[['Tartarak bul', `${Fk} = havada − suda`, 'İki dinamometre değerinin farkı.', PEN.orange, 18], ['Formülle bul', `${Fk} = ${Vb} · ${ds} · ${g}`, 'Batan hacim ve sıvı yoğunluğu.', PEN.sky, 20], ['Bernoulli', 'hız artar, basınç azalır', 'Boru daralınca su hızlanır.', PEN.teal, 17]].forEach(([n, f, d, c, z], i) => { const x = 46 + i * 240; p.c(swipe(x - 3, 137, n.length * 8.8 + 10, 20, c, .45)).y(x, 136, 220, `<b>${n}</b>`).y(x, 166, 222, f, 'm', `font-size:${z}px;line-height:50px`).y(x, 222, 216, d); if (i) p.c(line(x - 16, 138, x - 16, 248, 1.8, PEN.ink, 2)); });
p.H(46, 280, 'Yazılıda en çok karışanlar', PEN.red, .3);
[`<b>Ağır olan daha çok itilmez.</b> Aynı hacimde iki cisim tamamen batmışsa ${Fk} eşittir.`, `<b>Derine inmek kuvveti artırmaz.</b> Tamamı batan cisimde batan hacim hep aynıdır.`, `<b>Batan cisme de kuvvet etki eder.</b> Bu kuvvet yalnızca ağırlıktan küçüktür.`, `<b>Yoğunlukları karıştırma.</b> Formüldeki yoğunluk cismin değil, sıvının yoğunluğudur.`].forEach((q, i) => p.yildiz(61, 341 + i * 33, [PEN.green, PEN.orange, PEN.purple, PEN.teal][i]).y(88, 331 + i * 33, 664, q));
p.H(46, 478, 'Kendini dene', PEN.purple, .36);
p.sorular(528, [['Bir taş havada 8 N, suyun içinde 5 N geliyor. Taşa etki eden kaldırma kuvveti kaç N’dur?', 1], ['Hacmi 0,003 m³ olan bir cisim suya tamamen batırılıyor. Kaldırma kuvveti kaç N olur? (Suyun yoğunluğu 1000 kg/m³, yer çekimi ivmesi 10 N/kg)', 2], ['Su geniş borudan dar boruya geçiyor. Hızı ve boruya yaptığı basınç nasıl değişir?', 1], ['Ağırlığı 6 N olan bir tahta parçası suda yüzüyor. Kaldırma kuvveti kaç N’dur? Neden?', 1], ['Bir gemi nehirden denize geçiyor. Deniz suyu daha yoğun olduğuna göre geminin batan kısmı artar mı, azalır mı? Kaldırma kuvveti değişir mi?', 2]],
  '1. 8 − 5 = 3 N. 2. 0,003 · 1000 · 10 = 30 N. 3. Hızı artar, basıncı azalır (Bernoulli ilkesi). 4. 6 N. Tahta yüzdüğü için kaldırma kuvveti ağırlığına eşittir. 5. Gemi iki suda da yüzdüğü için kaldırma kuvveti ağırlığına eşittir ve değişmez. Deniz suyu daha yoğun olduğundan aynı kuvvet için daha az hacim yeter, batan kısım azalır.');
console.log('soru sonu', p.son);
bitir();
yaz(path.join(__dirname, '../kaldirma.html'), '9. Sınıf Fizik Kaldırma Kuvveti ve Bernoulli İlkesi Ders Notu', '9. sınıf fizik · Kaldırma kuvveti ve Bernoulli ilkesi', pg);
