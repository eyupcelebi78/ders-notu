const K = require('./kalem'), path = require('path'); const { PEN, ink, blob, shape, dot, swipe, line, arrow, at, r, fill } = K;
const { yaz } = require('./sayfa'); const { Sayfa, kose, box } = require('./yardim'); const { RENK, molekul, katman, EL, GRUP } = require('./kimya');
const MAVI = '#2b8fd6', GRI = '#aab2d2'; const f = s => s.replace(/(\d+)/g, '<sub>$1</sub>');
const b = (c, s) => `<b style="color:${c}">${s}</b>`;
let p; const pg = [], bitir = () => pg.push([p.a, p.t]);
const cekirdek = (x, y, k, n = 6) => { let o = ''; const yer = [[0, 0], [14, 3], [-13, 5], [5, -13], [-8, -11], [7, 14], [-6, 16], [18, -10], [-20, -6], [20, 14], [-19, 17], [-1, -24]]; yer.slice(0, n * 2).reverse().forEach(([a, c], i) => o += shape(blob(x + a * k, y + c * k, 9 * k, 9 * k, .03, 9), i % 2 ? PEN.red : GRI, 1.8, { o: .75, w: 5 })); return o; };

// ---------- 1 ----------
p = new Sayfa(15); p.kapak('7. sınıf fen bilimleri · 5. ünite', 'Maddenin doğasına yolculuk', PEN.purple, 640, 48);
p.y(46, 186, 700, 'Etrafındaki her şey <b>atom</b> denen çok küçük taneciklerden oluşur. Bu nota atomdan başlayıp element, bileşik ve karışımlara kadar gidiyoruz.', 'big').c(swipe(214, 189, 54, 22, PEN.yellow, .5));
p.H(46, 262, 'Atomun içinde ne var?', PEN.sky);
p.c(katman(200, 456, 74, 2, .5, MAVI, 6.5), katman(200, 456, 130, 4, .35, MAVI, 6.5), cekirdek(200, 456, 1.05));
p.et(46, 324, 100, '<b>çekirdek</b>', [184, 432], [102, 342]).et(300, 324, 100, '<b>katman</b>', [276, 350], [312, 342]);
p.y(120, 596, 170, 'karbon atomu', 'lab c');
[['', 'Yükü', 'Yeri'], [b(PEN.red, 'Proton'), 'artı (+)', 'çekirdekte'], [b('#6b7499', 'Nötron'), 'yüksüz', 'çekirdekte'], [b(MAVI, 'Elektron'), 'eksi (−)', 'katmanlarda']].forEach((q, i) => { const y = 316 + i * 32; q.forEach((c, j) => p.y([400, 510, 620][j], y, 130, i ? c : `<b>${c}</b>`)); if (i < 3) p.c(line(394, y + 25, 748, y + 25, i ? 1.2 : 2.6, PEN.ink, 1)); });
p.y(400, 462, 350, '<b>Atomun kimliği proton sayısıdır.</b> 6 protonlu her atom karbondur, 8 protonlu her atom oksijendir.').c(swipe(397, 462, 262, 20, PEN.yellow, .45));
p.y(400, 536, 350, 'Nötr atomda proton ve elektron sayısı eşittir. Elektronun yeri tam bilinemez, yalnızca bulunma olasılığının yüksek olduğu bölge söylenebilir.');
p.H(46, 640, 'Atom fikri zamanla değişti', PEN.orange);
const zx = i => 104 + (i % 3) * 246, zy = i => 750 + Math.floor(i / 3) * 142;
const ciz = [(x, y) => shape(blob(x, y, 15, 15, .06, 8), PEN.brown, 2.6), (x, y) => shape(blob(x, y, 34, 34, .015, 12), PEN.orange, 3), (x, y) => shape(blob(x, y, 34, 34, .015, 12), PEN.pink, 3, { o: .35 }) + [[-14, -10], [8, -16], [18, 6], [-4, 6], [-18, 12], [6, 20]].map(([a, c]) => dot(x + a, y + c, 4.4, MAVI)).join(''),
  (x, y) => dot(x, y, 7, PEN.red) + [[-26, -14], [22, -22], [28, 14], [-14, 26]].map(([a, c]) => dot(x + a, y + c, 4.4, MAVI)).join('') + ink(blob(x, y, 36, 36, .02, 12), 1.4, GRI, true), (x, y) => dot(x, y, 7, PEN.red) + katman(x, y, 20, 2, .4, MAVI, 4) + katman(x, y, 36, 4, 1, MAVI, 4), (x, y) => { let o = dot(x, y, 6, PEN.red); for (let i = 0; i < 90; i++) { const q = r(0, 6.28), R = 9 + 30 * K.rnd() ** 1.4; o += dot(x + R * Math.cos(q), y + R * Math.sin(q), 1.7, MAVI); } return o; }];
[['Demokritos', 'Madde bölünemeyen taneciklerden oluşur.'], ['Dalton', 'Atom içi dolu bir küredir.'], ['Thomson', 'Elektronlar artı yüklü kürenin içine dağılmıştır.'], ['Rutherford', 'Ortada küçük bir çekirdek vardır.'], ['Bohr', 'Elektronlar belirli katmanlarda döner.'], ['Bugün', 'Elektronlar bir bulut gibi çekirdeğin çevresindedir.']].forEach(([n, d], i) => { const x = zx(i), y = zy(i); p.c(ciz[i](x, y)).y(x + 46, y - 34, 126, `<b>${i + 1}. ${n}</b><br>${d}`, '', 'font-size:13.6px;line-height:18px'); if (i % 3 < 2) p.c(line(x + 178, y - 34, x + 178, y + 50, 1.4, GRI, 1)); });
p.y(46, 984, 700, '<b>Bilimsel bilgi değişebilir.</b> Yeni deneyler yapıldıkça atom modeli de yenilendi.').c(swipe(43, 984, 192, 20, PEN.lime, .5));
bitir();

// ---------- 2 ----------
p = new Sayfa(25); p.baslik('Molekül, element, bileşik', PEN.teal, 600);
p.y(46, 124, 700, 'Atomlar bir araya gelince <b>molekül</b> oluşur. Bu atomlar aynı da olabilir, farklı da.', '', 'font-size:16px').c(swipe(251, 125, 74, 20, PEN.yellow, .5));
p.H(46, 160, 'Aynı cins atomlar', PEN.sky).H(416, 160, 'Farklı cins atomlar', PEN.orange);
molekul(p, 116, 262, [['O', -21, 0, 25], ['O', 21, 0, 25]]); molekul(p, 266, 262, [['N', -21, 0, 24], ['N', 21, 0, 24]]);
molekul(p, 480, 256, [['H', -30, 24, 16], ['H', 30, 24, 16], ['O', 0, 0, 26]]); molekul(p, 652, 262, [['O', -46, 0, 24], ['O', 46, 0, 24], ['C', 0, 0, 25]]);
[[66, 'oksijen'], [216, 'azot'], [430, 'su'], [602, 'karbondioksit']].forEach(([x, n]) => p.y(x, 308, 100, n, 'c'));
p.c(line(394, 170, 394, 334, 1.8, PEN.ink, 2));
p.H(46, 346, 'Element', PEN.sky).H(416, 346, 'Bileşik', PEN.orange);
p.y(46, 394, 330, 'Tek cins atomdan oluşan saf maddedir. <b>Sembolle</b> gösterilir.<br>Demir (Fe), bakır (Cu), oksijen (O)').y(416, 394, 336, 'Farklı cins atomlardan oluşan saf maddedir. <b>Formülle</b> gösterilir.<br>Su (H<sub>2</sub>O), karbondioksit (CO<sub>2</sub>)');
p.not(46, 474, 706, 42, '<b>İkisi de saf maddedir.</b> Saf madde demek, içinde başka madde karışmamış demektir.', PEN.teal);
p.H(46, 544, 'Formül nasıl okunur?', PEN.pink, .36);
p.y(60, 600, 200, `${b('#6b7499', 'H')}<sub style="color:${PEN.purple}">2</sub>${b(PEN.red, 'O')}`, 'f', 'font-size:64px;line-height:76px').et(210, 672, 180, '2 tane hidrojen atomu', [122, 684], [206, 684]).et(210, 606, 180, '1 tane oksijen atomu', [182, 634], [206, 618]);
p.y(416, 594, 336, 'Küçük rakam, <u>solundaki atomun sayısını</u> söyler. Rakam yoksa o atomdan 1 tane vardır.').y(416, 648, 336, 'Sembolün ilk harfi büyük, varsa ikinci harfi küçük yazılır: Co kobalttır, CO ise karbonmonoksit.');
p.H(46, 712, 'Ezberlenecek 10 bileşik', PEN.lime, .5);
[['Su', 'H2O', PEN.sky], ['Karbondioksit', 'CO2', GRI], ['Karbonmonoksit', 'CO', GRI], ['Amonyak', 'NH3', MAVI], ['Glikoz (üzüm şekeri)', 'C6H12O6', PEN.brown], ['Sodyum klorür (yemek tuzu)', 'NaCl', PEN.purple], ['Kükürt dioksit', 'SO2', PEN.yellow], ['Hidrojen klorür', 'HCl', PEN.green], ['Sülfürik asit', 'H2SO4', PEN.yellow], ['Sodyum hidroksit', 'NaOH', PEN.purple]].forEach(([n, q, c], i) => { const x = i < 5 ? 46 : 416, y = 764 + (i % 5) * 38; p.c(swipe(x - 3, y, 92, 26, c, .34)).y(x + 4, y + 2, 90, `<b>${f(q)}</b>`, '', 'font-size:18px;line-height:24px').y(x + 108, y + 3, 236, n); if (i % 5 < 4) p.c(line(x, y + 32, x + 330, y + 32, 1, GRI, .8)); });
p.not(46, 976, 706, 62, `<b>Element mi, bileşik mi?</b> Formüldeki büyük harfleri say. Bir tane varsa element (O<sub>2</sub>, N<sub>2</sub>), birden fazlaysa bileşiktir (CO<sub>2</sub>, NaCl).`, PEN.red);
bitir();

// ---------- 3 ----------
p = new Sayfa(35); p.baslik('İlk 18 element', PEN.red, 340);
p.y(436, 44, 316, 'Periyodik tabloda elementler <b>proton sayısına</b> (atom numarasına) göre sıralanır.');
{ const x0 = 88, y0 = 176, w = 83, h = 74; for (let g = 0; g < 8; g++) p.y(x0 + g * w, 146, w, `<b>${g + 1}A</b>`, 'c'); [1, 2, 3].forEach(k => p.y(50, y0 + (k - 1) * h + 26, 30, `<b>${k}.</b>`, 'c'));
  EL.forEach(([n, s, ad, per, gr]) => { const x = x0 + (gr - 1) * w, y = y0 + (per - 1) * h; p.c(shape(box(x + 2, y + 2, w - 5, h - 5), GRUP[gr - 1], 2.2, { o: .3, w: 10 })).y(x + 7, y + 4, 24, `${n}`, 'lab').y(x, y + 15, w, `<b>${s}</b>`, 'c', 'font-size:23px;line-height:30px').y(x - 2, y + 46, w + 2, ad, 'c', `font-size:${ad.length > 8 ? 11.8 : 13}px`); }); }
p.y(46, 412, 706, '<b>Periyot (yatay sıra):</b> Kaçıncı periyotsa o kadar katmanı vardır. <b>Grup (düşey sütun):</b> A gruplarında numara, son katmandaki elektron sayısını verir. Helyum istisnadır, 8A’da durur ama 2 elektronu vardır. Tablonun tamamında 7 periyot, 8 A grubu ve 10 B grubu bulunur.');
p.H(46, 480, 'Bunların sembolünü de bil', PEN.yellow, .5);
[['Altın', 'Au'], ['Gümüş', 'Ag'], ['Bakır', 'Cu'], ['Çinko', 'Zn'], ['Kurşun', 'Pb'], ['Cıva', 'Hg'], ['Platin', 'Pt'], ['Demir', 'Fe'], ['İyot', 'I']].forEach(([n, q], i) => { const x = 46 + i * 79; p.c(shape(box(x, 530, 70, 62), PEN.yellow, 2.2, { o: .28, w: 10 })).y(x, 536, 70, `<b>${q}</b>`, 'c', 'font-size:22px;line-height:28px').y(x, 566, 70, n, 'c', 'font-size:13px'); });
p.H(46, 616, 'Atomlar neden elektron alıp verir?', PEN.teal);
p.y(46, 664, 706, 'Son katmanı dolu olan atom kararlıdır. İlk katman <b>2</b> elektronla dolar (dublet kuralı), son katmanda <b>8</b> elektron olması da kararlılık sağlar (oktet kuralı). Kararlı olmayan atom elektron alarak ya da vererek kararlı hâle geçer.');
{ const y = 822; p.c(katman(112, y, 20, 2, .5), katman(112, y, 38, 8, .2), katman(112, y, 56, 1, -.6, PEN.red, 6), arrow([[190, y], [212, y - 5], [234, y]], 4, PEN.ink, 11), katman(296, y, 20, 2, .5), katman(296, y, 38, 8, .2)); p.y(92, y - 10, 40, '<b>Na</b>', 'c').y(276, y - 10, 40, '<b>Na⁺</b>'.replace('⁺', '<sup style="font-size:.7em;line-height:0">+</sup>'), 'c');
  p.c(katman(476, y, 20, 2, .5), katman(476, y, 38, 8, .2), katman(476, y, 56, 7, .4, MAVI), arrow([[554, y], [576, y - 5], [598, y]], 4, PEN.ink, 11), katman(676, y, 20, 2, .5), katman(676, y, 38, 8, .2), katman(676, y, 56, 8, .4, MAVI)); p.y(456, y - 10, 40, '<b>Cl</b>', 'c').y(656, y - 10, 40, '<b>Cl</b><sup style="font-size:.8em;line-height:0"><b>−</b></sup>', 'c');
  p.y(46, 890, 330, '<b>Sodyum 1 elektron verir.</b> Artı yüklü olur.', 'c').y(416, 890, 336, '<b>Klor 1 elektron alır.</b> Eksi yüklü olur.', 'c').c(line(394, 760, 394, 910, 1.8, PEN.ink, 2)); }
[['Son katmanda 1, 2, 3 elektron', 'vermeye yatkın, <b>artı yüklü</b> olur', PEN.red], ['Son katmanda 5, 6, 7 elektron', 'almaya yatkın, <b>eksi yüklü</b> olur', PEN.sky], ['Son katman dolu (8A)', 'almaz, vermez, <b>kararlıdır</b>', PEN.purple]].forEach(([n, d, c], i) => { const y = 936 + i * 34; p.c(swipe(43, y, n.length * 8.1 + 12, 20, c, .3)).y(46, y, 280, `<b>${n}</b>`).y(330, y, 420, d); });
p.y(46, 1042, 700, 'İyon, elektron almış ya da vermiş yüklü atomdur.');
bitir();

// ---------- 4 ----------
p = new Sayfa(45); p.baslik('Karışımlar', PEN.orange, 260);
p.y(340, 50, 410, 'Farklı maddelerin özelliklerini kaybetmeden bir arada bulunmasıdır. Karışım saf madde değildir.');
p.H(46, 122, 'Homojen', PEN.sky).H(416, 122, 'Heterojen', PEN.brown);
p.kap(56, 184, 104, 104, 24).kap(426, 184, 104, 104, 24);
for (let i = 0; i < 26; i++) p.c(dot(68 + (i % 6) * 16 + r(-3, 3), 220 + Math.floor(i / 6) * 14 + r(-3, 3), 2, '#fff')); for (let i = 0; i < 60; i++) p.c(dot(r(432, 526), 282 - 18 * K.rnd() ** 1.5, 3, i % 3 ? PEN.brown : PEN.yellow));
p.y(56, 296, 104, 'tuzlu su', 'lab c').y(426, 296, 104, 'kumlu su', 'lab c');
p.y(178, 178, 200, '<b>Her yeri aynı görünür.</b><br>Diğer adı <u>çözeltidir</u>.<br>Şekerli su, tuzlu su, hava').y(548, 178, 204, '<b>Her yeri aynı görünmez.</b><br>Zeytinyağı ve su, kumlu su, salata').c(line(394, 132, 394, 312, 1.8, PEN.ink, 2));
p.not(46, 330, 706, 42, `<b>Tuzlu suda</b> tuz <b style="color:${PEN.red}">çözünen</b>, su <b style="color:${MAVI}">çözücüdür</b>. İkisi birlikte çözeltiyi oluşturur.`, PEN.sky);
p.H(46, 398, 'Nasıl daha hızlı çözünür?', PEN.pink, .36);
const kup = (x, y, k) => shape(box(x, y, k, k), '#dfe6f5', 2.2);
[[60, 'Küçük parça', 'Toz şeker, küp şekerden hızlı çözünür. Suya değen yüzeyi daha fazladır.'], [306, 'Karıştırma', 'Kaşıkla karıştırınca şeker daha hızlı dağılır ve çözünür.'], [552, 'Sıcaklık', 'Şeker sıcak çayda, soğuk çaydan hızlı çözünür.']].forEach(([x, n, d], i) => { p.c(swipe(x - 17, 450, n.length * 8.9 + 10, 20, [PEN.lime, PEN.yellow, PEN.orange][i], .45)).y(x - 14, 450, 190, `<b>${n}</b>`).kap(x, 486, 90, 78, 20, i == 2 ? PEN.orange : PEN.sky, .3).y(x - 14, 580, 214, d); });
p.c(kup(78, 538, 22)); for (let i = 0; i < 16; i++) p.c(kup(112 + (i % 4) * 8, 532 + Math.floor(i / 4) * 7, 4)); p.c(line(366, 470, 344, 550, 4, PEN.brown, .5), shape(blob(342, 552, 8, 6, .03, 8), PEN.brown, 2.4), ink([[322, 520], [336, 512], [366, 514], [380, 524]], 2.6, MAVI)); [620, 636].forEach(x => p.c(ink([[x, 478], [x + 5, 470], [x - 3, 462], [x + 3, 452]], 2.6, PEN.red)));
p.H(46, 654, 'Karışımı nasıl ayırırız?', PEN.green, .4);
// buharlaştırma
p.kap(60, 752, 96, 54, 14); [84, 108, 132].forEach(x => p.c(ink([[x, 744], [x + 6, 734], [x - 4, 724], [x + 3, 712]], 2.8, MAVI))); p.c(shape([[92, 842], [96, 826], [104, 832], [110, 814], [118, 830], [124, 826], [126, 842], [108, 846]], PEN.orange, 2.2, { o: .7 }));
p.y(46, 862, 206, '<b>Buharlaştırma</b><br>Tuzlu su ısıtılır. Su uçar, <u>tuz kapta kalır</u>.');
// yoğunluk farkı (ayırma hunisi)
p.c(fill([[338, 770], [410, 770], [404, 790], [388, 812], [374, 824], [360, 812], [344, 790]], PEN.sky, { o: .4, w: 8, shift: 0 }), fill([[338, 768], [334, 748], [342, 728], [374, 720], [406, 728], [414, 748], [410, 768], [374, 768]], PEN.yellow, { o: .5, w: 8, shift: 0 }), ink([[366, 706], [364, 718], [340, 728], [333, 750], [342, 788], [362, 814], [369, 830], [369, 848]], 3.2), ink([[382, 706], [384, 718], [408, 728], [415, 750], [406, 788], [386, 814], [379, 830], [379, 848]], 3.2), line(337, 769, 411, 769, 2.4, PEN.ink, .5), line(360, 832, 390, 832, 5, PEN.red, .3)); p.y(424, 736, 60, 'yağ', 'lab').y(424, 784, 60, 'su', 'lab');
p.y(292, 862, 212, '<b>Yoğunluk farkı</b><br>Yağ suyun üstünde durur. Ayırma hunisinde <u>önce su alınır</u>.');
// damıtma
p.c(ink([[566, 748], [566, 768], [546, 790], [546, 814], [566, 824], [588, 824], [608, 814], [608, 790], [588, 768], [588, 748]], 3.2), fill([[548, 796], [606, 796], [606, 814], [588, 822], [566, 822], [548, 814]], PEN.sky, { o: .45, w: 7, shift: 0 }), ink([[577, 744], [580, 728], [600, 726], [660, 752], [704, 772]], 9, PEN.ink), ink([[577, 744], [580, 728], [600, 726], [660, 752], [704, 772]], 5, '#cfe7f8'), shape([[564, 852], [568, 836], [577, 828], [586, 836], [590, 852], [577, 855]], PEN.orange, 2.2, { o: .7 })); p.kap(684, 800, 46, 46, 22); p.c(dot(708, 786, 4, MAVI), dot(709, 797, 3.4, MAVI));
p.y(538, 862, 214, '<b>Damıtma</b><br>Sıvı kaynatılır, buharı soğutulup toplanır. <u>İki madde de geri kazanılır</u>.');
p.y(46, 968, 706, '<b>Hangisini seçeceğim?</b> Yalnız katıyı istiyorsan buharlaştır. Sıvıyı da istiyorsan ya da kaynama noktaları farklı iki sıvı varsa (alkol ve su) damıt. Birbirine karışmayan sıvılarda yoğunluk farkını kullan.').c(swipe(43, 968, 162, 20, PEN.yellow, .5));
p.y(46, 1038, 706, 'Damıtmada kullanılan imbiği geliştiren bilginlerden biri Câbir bin Hayyân’dır.', '', 'font-size:13.8px');
bitir();

// ---------- 5 ----------
p = new Sayfa(55); p.baslik('Toparla ve dene', PEN.purple, 420);
{ const k = (x, y, w, s, c) => p.c(shape(box(x, y, w, 34), c, 2.6, { o: .34, w: 10 })).y(x, y + 7, w, `<b>${s}</b>`, 'c'); const d = (a, y1, c, y2) => p.c(line(a, y1, a, y1 + 10, 2.4, PEN.ink, .3), line(a, y1 + 10, c, y1 + 10, 2.4, PEN.ink, .3), line(c, y1 + 10, c, y2, 2.4, PEN.ink, .3));
  d(397, 160, 220, 184); d(397, 160, 574, 184); d(220, 218, 130, 242); d(220, 218, 310, 242); d(574, 218, 484, 242); d(574, 218, 664, 242);
  k(337, 126, 120, 'Madde', PEN.yellow); k(150, 184, 140, 'Saf madde', PEN.teal); k(504, 184, 140, 'Karışım', PEN.orange); k(70, 242, 120, 'Element', PEN.sky); k(250, 242, 120, 'Bileşik', PEN.pink); k(424, 242, 120, 'Homojen', PEN.lime); k(604, 242, 120, 'Heterojen', PEN.brown);
  [[70, 'demir, oksijen'], [250, 'su, tuz'], [424, 'tuzlu su'], [604, 'kumlu su']].forEach(([x, s]) => p.y(x, 282, 120, s, 'lab c')); }
p.H(46, 314, 'Yazılıda en çok karışanlar', PEN.red, .3);
['<b>Her molekül bileşik değildir.</b> O<sub>2</sub> moleküldür ama elementtir, çünkü tek cins atomu vardır.', '<b>Tuzlu su bileşik değil, karışımdır.</b> Tuz ve su buharlaştırınca ayrılır.', '<b>Karıştırmak daha çok çözmez, daha hızlı çözer.</b> Soruda ne sorulduğuna dikkat et.'].forEach((q, i) => p.yildiz(61, 375 + i * 31, [PEN.green, PEN.orange, PEN.purple][i]).y(88, 365 + i * 31, 664, q));
p.H(46, 466, 'Kendini dene', PEN.purple, .36);
p.sorular(514, [['Bir atomun çekirdeğinde 11 proton ve 12 nötron var. Bu hangi elementtir? Atom nötr ise kaç elektronu vardır?', 2], ['O<sub>2</sub>, CO<sub>2</sub>, H<sub>2</sub>O ve N<sub>2</sub> maddelerinden hangileri bileşiktir? Nereden anladın?', 1], ['3. periyot 7A grubundaki elementin kaç katmanı, son katmanında kaç elektronu vardır? Elektron almaya mı, vermeye mi yatkındır?', 2], ['Zeynep çayındaki şekeri daha hızlı çözmek istiyor. Yapabileceği üç şeyi yaz.', 1], ['Tuzlu sudan hem tuzu hem suyu geri kazanmak istiyorsun. Buharlaştırma mı, damıtma mı seçersin? Neden?', 2]],
  '1. Sodyum (Na), 11 elektronu vardır. 2. CO<sub>2</sub> ve H<sub>2</sub>O. İçlerinde birden fazla cins atom vardır. 3. 3 katmanı ve son katmanında 7 elektronu vardır. Bu element klordur, elektron almaya yatkındır. 4. Şekeri küçük parçalara ayırmak, karıştırmak, çayı daha sıcak kullanmak. 5. Damıtma. Buharlaştırmada su uçup gider, damıtmada buhar soğutulup toplanır.');
console.log('soru sonu', p.son); bitir();
yaz(path.join(__dirname, '../madde.html'), '7. Sınıf Fen Maddenin Doğasına Yolculuk Ders Notu', '7. sınıf fen · Maddenin doğasına yolculuk', pg);
