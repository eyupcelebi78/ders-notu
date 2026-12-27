const path = require('path'), { yaz } = require('./sayfa'), { Sayfa } = require('./yardim');
const C = require('./cizim/ortak'), { PEN, ink, shape, blob, dot, line, at, box, Y, ok, egri, kutu, cok, yuv, zemin, kesik, cember, swipe, gunes, insan } = C;
const ISI = require('./cizim/isi-sicaklik-hal-degisimi').cizim, ZIN = require('./cizim/surdurulebilir-yasam').cizim;
const b = (c, s) => `<b style="color:${c}">${s}</b>`, MAVI = '#1d74b8', KIR = '#d42f2f';
let p; const pg = [], bitir = () => pg.push([p.a, p.t]);
const kutucuk = (y, L, a = 29) => L.forEach((s, i) => p.c(shape(box(50, y + i * a + 2, 15, 15), '#ffffff', 2.2, { o: 0 })).y(76, y + i * a, 676, s));
const ciz = (f, x, y, k = 1) => p.c(at(x, y, k, 0, f[2]()));

// ---------- 1 ----------
p = new Sayfa(71); p.kapak('8. sınıf fen bilimleri · 2. dönem 1. yazılı', 'Yazılı Gecesi', PEN.purple, 500, 68);
p.c(shape([[668, 44], [640, 60], [630, 92], [646, 124], [680, 136], [712, 124], [690, 116], [672, 92], [674, 64]], PEN.yellow, 3, { o: .7 }));
[[596, 66], [728, 74], [606, 128]].forEach(([x, y], i) => p.yildiz(x, y, [PEN.orange, PEN.teal, PEN.pink][i]));
p.y(46, 184, 706, 'Yarın yazılı var. Önce oku, bildiğin satırın kutusunu işaretle. Sonra arkadaki soruları çöz.', '', 'font-size:16px');
p.H(46, 218, '1. Madde ve ısı', PEN.orange);
ciz(ISI['oz-isi'], 40, 262, .94); ciz(ISI['grafik'], 392, 256, .88);
p.y(46, 448, 320, 'Eşit kütle, eşit ısı: öz ısısı küçük olan daha çok ısınır.', 'c').y(424, 484, 320, 'Yatay yerlerde hâl değişir, sıcaklık sabittir.', 'c');
kutucuk(522, ['Verilen ısı; maddenin cinsine, kütlesine ve sıcaklık değişimine bağlıdır.', 'Kütle artarsa aynı sıcaklığa çıkarmak için daha çok ısı gerekir.', 'Saf madde hâl değiştirirken ısı alır ya da verir ama sıcaklığı değişmez.', 'Erime ve buharlaşmada ısı alınır. Donma ve yoğuşmada ısı verilir.']);
p.H(46, 650, 'Hatırla: tepkime, asit ve baz', PEN.pink);
const RK = ['#e23b3b', '#e8542f', '#ee6d2b', '#f5862a', '#f7a524', '#f7c51e', '#c9c92f', '#37a34a', '#2ba47a', '#17a9b3', '#36b0d4', '#55b4ee', '#6b8ad8', '#7a6fcc', '#8257c2'];
RK.forEach((c, i) => p.c(shape(box(50 + i * 46.6, 704, 42, 34), c, 2.2, { o: .5 })).y(50 + i * 46.6, 711, 42, `<b>${i}</b>`, 'c'));
p.y(50, 746, 320, b(KIR, 'asit') + ' (pH 7’den küçük)').y(320, 746, 154, b('#23803a', 'nötr') + ' (7)', 'c').y(430, 746, 316, b('#7446b8', 'baz') + ' (pH 7’den büyük)', '', 'text-align:right');
kutucuk(784, ['Asit mavi turnusolu kırmızıya, baz kırmızı turnusolu maviye çevirir.', 'Limon ve sirke asittir. Sabun ve çamaşır suyu bazdır.', 'Kimyasal tepkimede yeni madde oluşur. Atom türü, atom sayısı ve toplam kütle değişmez.']);
p.not(46, 896, 706, 80, '<b>Sınavda ne çıkar?</b> Bu not, MEB’in geçen iki yılki 2. dönem 1. yazılı tablolarındaki konulara göre hazırlandı. O tablolarda en çok sorulan konulardan biri basit makinelerdi. Bu yılın tablosu henüz yayımlanmadı, okulunun son konusunu öğretmenine sor.', PEN.red);
bitir();

// ---------- 2 ----------
p = new Sayfa(83); p.baslik('2. Basit makineler', PEN.sky, 440);
const tas = (x, y, s = 'yük', w = 44, h = 30) => kutu(x - w / 2, y, w, h, PEN.brown, .5, 2.6) + Y(x, y + h / 2 + 5, s, { b: 13 });
const mak = (x, y, k = 19) => yuv(x, y, k, k, PEN.yellow, .5, 2.6, .01) + dot(x, y, 3, PEN.ink);
const tavan = (x1, x2, y) => line(x1, y, x2, y, 3.4) + Array.from({ length: Math.floor((x2 - x1) / 12) }, (_, i) => line(x1 + i * 12 + 4, y, x1 + i * 12 + 11, y - 8, 1.6, PEN.ink, 0)).join('');
const F = (x1, y1, x2, y2) => ok(x1, y1, x2, y2, KIR, 3.4, 10);
const M = [
  ['Sabit makara', 'Kuvvetin yönünü değiştirir. Kuvvetten kazanç yok.', () => tavan(80, 150, 16) + line(115, 16, 115, 42, 2.6) + mak(115, 58) + line(96, 58, 96, 104, 2.4, PEN.ink, 0) + tas(96, 104) + F(134, 58, 146, 122) + Y(162, 118, 'F', { c: KIR, k: 1, b: 16 })],
  ['Hareketli makara', 'Yükle birlikte hareket eder. Kuvvet yarıya iner, ip iki kat çekilir.', () => tavan(66, 130, 16) + line(96, 16, 96, 78, 2.4, PEN.ink, 0) + mak(115, 78) + line(115, 78, 115, 108, 2.4, PEN.ink, 0) + tas(115, 108) + F(134, 78, 134, 28) + Y(152, 40, 'F', { c: KIR, k: 1, b: 16 })],
  ['Palanga', 'Sabit ve hareketli makaralar birlikte. Kuvvetten kazanç daha fazla olabilir.', () => tavan(80, 150, 12) + line(115, 12, 115, 34, 2.6) + mak(115, 46, 16) + mak(115, 92, 16) + line(99, 46, 99, 92, 2.4, PEN.ink, 0) + line(115, 62, 131, 92, 2.4, PEN.ink, 0) + line(115, 92, 115, 116, 2.4, PEN.ink, 0) + tas(115, 116, 'yük', 44, 26) + F(131, 46, 152, 100) + Y(166, 96, 'F', { c: KIR, k: 1, b: 16 })],
  ['Eğik düzlem', 'Yol uzadıkça gereken kuvvet azalır.', () => cok([[22, 132], [206, 132], [206, 58]], PEN.teal, .35) + at(118, 77, 1, -21.9, kutu(-20, -13, 40, 26, PEN.brown, .5, 2.6) + F(22, 0, 66, 0)) + Y(158, 36, 'F', { c: KIR, k: 1, b: 16 })],
  ['Çıkrık', 'Kolun döndüğü daire silindirden büyüktür, bu yüzden kuvvetten kazanç olur.', () => kutu(66, 48, 84, 34, PEN.yellow, .5) + line(150, 65, 176, 65, 4) + line(176, 65, 176, 112, 4) + line(176, 112, 196, 112, 5, PEN.brown) + line(92, 82, 92, 108, 2.4, PEN.ink, 0) + tas(92, 108) + line(56, 40, 56, 138, 3.4) + egri([[204, 104], [208, 80], [196, 60]], KIR, 3.4, 10) + Y(218, 74, 'F', { c: KIR, k: 1, b: 16 })],
  ['Kaldıraç', 'Kuvvet kolu yük kolundan uzunsa kuvvetten kazanç olur.', () => line(24, 92, 210, 92, 5, PEN.brown) + cok([[86, 95], [70, 130], [102, 130]], PEN.orange, .5) + tas(42, 60) + F(198, 44, 198, 86) + Y(212, 56, 'F', { c: KIR, k: 1, b: 16 }) + Y(56, 143, 'yük kolu', { b: 12.4 }) + Y(152, 143, 'kuvvet kolu', { b: 12.4 })]];
M.forEach(([ad, s, f], i) => { const x = 42 + (i % 3) * 242, y = 122 + Math.floor(i / 3) * 246; p.c(swipe(x + 4, y + 3, ad.length * 9.6 + 14, 22, [PEN.lime, PEN.sky, PEN.pink, PEN.orange, PEN.purple, PEN.yellow][i], .42)).y(x + 8, y + 4, 220, `<b>${ad}</b>`, '', 'font-size:16px').c(at(x, y + 28, 1, 0, f())).y(x + 8, y + 184, 222, s, '', 'font-size:14px;line-height:18px'); });
p.H(46, 622, 'Kaldıracın üç çeşidi', PEN.orange);
[['Destek ortada', 'makas, pense, tahterevalli', 0], ['Yük ortada', 'el arabası, ceviz kıracağı', 1], ['Kuvvet ortada', 'cımbız, maşa', 2]].forEach(([ad, s, t], i) => {
  const x = 46 + i * 242, D = [108, 24, 24][t], Yk = [30, 104, 186][t], K = [186, 186, 104][t];
  p.c(at(x, 676, 1, 0, line(14, 46, 198, 46, 5, PEN.brown) + cok([[D, 49], [D - 14, 76], [D + 14, 76]], PEN.orange, .5) + tas(Yk, 18, 'yük', 38, 25) + (t ? F(K, 92, K, 53) : F(K, 4, K, 40)) + Y(K + 15, t ? 84 : 18, 'F', { c: KIR, k: 1, b: 16 }))).y(x, 774, 212, `<b>${ad}</b>`, 'c').y(x, 794, 212, s, 'c');
});
kutucuk(834, ['Hiçbir basit makine işten kazanç sağlamaz. Kuvvetten kazanan, yoldan kaybeder.', 'İş kolaylığı üç türlü olur: kuvveti azaltmak, yönünü değiştirmek ya da hızlandırmak.', 'Cımbızda kuvvetten kayıp vardır. Yoldan kazanç ve hassas tutma sağlar.', 'Dişli çark, kasnak ve vida da basit makinedir.']);
p.not(46, 966, 706, 62, '<b>Soru kökü ipucu:</b> “Ağırlıklar ve sürtünme önemsiz” diyorsa hareketli makarada kuvveti yükün yarısı al. Makaranın ağırlığı varsa gereken kuvvet yarıdan biraz fazla olur.', PEN.green);
bitir();

// ---------- 3 ----------
p = new Sayfa(89); p.baslik('3. Enerji ve yaşam', PEN.green, 430);
ciz(ZIN['zincir'], 44, 122, .95);
p.y(46, 250, 400, 'Oklar enerjinin gittiği yönü gösterir.', 'c');
const kat = [['üretici', PEN.green], ['1. tüketici', PEN.yellow], ['2. tüketici', PEN.orange], ['3. tüketici', PEN.red]];
p.c(kat.map(([, c], i) => { const e = y => 92 * y / 160, a = 160 - i * 40, u = a - 40; return cok([[560 - e(a), 104 + a], [560 + e(a), 104 + a], [560 + e(u) + .1, 104 + u], [560 - e(u), 104 + u]], c, .5, 2.4); }).join(''));
kat.forEach(([n], i) => p.y(656, 234 - i * 40, 110, n, 'lab'));
kutucuk(282, ['<b>Üretici</b> kendi besinini yapar. <b>Tüketici</b> hazır alır. <b>Ayrıştırıcı</b> (bakteri, mantar) ölüleri parçalar.', 'Piramitte yukarı çıkıldıkça aktarılan enerji ve birey sayısı azalır.', 'Yukarı çıkıldıkça vücut büyüklüğü ve biyolojik birikim genelde artar.'], 27);
p.H(46, 370, 'Fotosentez ve solunum', PEN.lime);
p.c(gunes(92, 456, 15), at(0, 0, 1, 0, C.agac(190, 540, 1.35)), egri([[116, 466], [136, 468], [154, 466]], PEN.orange, 3), egri([[130, 498], [142, 495], [154, 488]], MAVI, 3), egri([[126, 531], [148, 533], [174, 530]], MAVI, 3), egri([[222, 462], [248, 452], [272, 446]], '#23803a', 3), ink([[60, 542], [190, 540], [310, 543]], 3));
p.y(40, 490, 96, 'karbondioksit', 'lab').y(106, 522, 30, 'su', 'lab').y(278, 432, 70, 'oksijen', 'lab').y(240, 498, 80, 'besin', 'lab').c(egri([[208, 484], [220, 496], [231, 505]], '#23803a', 3));
const TX = [352, 476, 620], SAT = [['', b('#23803a', 'Fotosentez'), b(KIR, 'Solunum')], ['Kim yapar?', 'bitki, alg, bazı bakteriler', 'bütün canlılar'], ['Ne zaman?', 'ışık varken', 'gece gündüz'], ['Kullanır', 'karbondioksit, su', 'besin, oksijen*'], ['Üretir', 'besin, oksijen', 'enerji, karbondioksit*, su*']];
SAT.forEach((s, i) => { const y = [418, 443, 486, 514, 542][i]; s.forEach((h, j) => p.y(TX[j], y, [120, 140, 136][j], j ? h : `<b>${h}</b>`, '', 'font-size:14px;line-height:18px')); if (i < 4) p.c(line(350, [440, 482, 510, 538][i], 752, [440, 482, 510, 538][i], 1.2, '#aab2d2')); });
p.y(352, 580, 400, '* Oksijenli solunumda böyledir.', '', 'font-size:12.6px;color:#5b648f');
p.H(46, 604, 'Fotosentez hızını ne etkiler?', PEN.yellow);
const graf = (x, ad, e, c) => p.c(at(x, 652, 1, 0, ok(14, 92, 14, 4, PEN.ink, 2.6, 8) + ok(14, 92, 142, 92, PEN.ink, 2.6, 8) + ink(e, 4, c))).y(x, 750, 156, ad, 'c').y(x + 20, 650, 40, 'hız', 'lab', 'font-size:12px');
const doy = [[16, 88], [36, 58], [60, 38], [90, 30], [132, 29]];
graf(46, 'ışık şiddeti', doy, PEN.orange); graf(228, 'karbondioksit miktarı', doy, MAVI); graf(410, 'sıcaklık', [[16, 88], [44, 70], [70, 38], [88, 28], [104, 46], [118, 88]], PEN.red);
[['mor', .92, PEN.purple], ['mavi', .8, PEN.sky], ['yeşil', .22, PEN.green], ['kırmızı', .85, PEN.red]].forEach(([n, h, c], i) => p.c(kutu(604 + i * 37, 744 - h * 78, 25, h * 78, c, .5, 2.2)).y(594 + i * 37, 750, 46, n, 'c', 'font-size:12.4px'));
p.c(line(594, 744, 752, 744, 2.6)).y(604, 632, 150, 'ışığın rengi', 'c');
p.H(46, 782, 'Madde döngüleri', PEN.sky);
kutucuk(828, ['<b>Su:</b> buharlaşma, terleme, yoğuşma ve yağış.', '<b>Karbon:</b> fotosentezle havadan alınır. Solunum, yanma ve çürümeyle havaya döner.', '<b>Oksijen:</b> fotosentezle havaya verilir. Solunum ve yanmayla kullanılır.', '<b>Azot:</b> havadaki azotu bakteriler ve yıldırım toprağa bağlar. Ayrıştırıcılar geri kazandırır.']);
p.not(46, 962, 706, 62, '<b>Karıştırma:</b> Bitkiler gündüz yalnız fotosentez yapmaz, solunum da yapar. Yapay ışıkta da fotosentez olur, Güneş şart değildir.', PEN.red);
bitir();

// ---------- 4, 5 ----------
const HATA = ['<b>“Isı alıyorsa sıcaklığı artar” demek.</b> Hâl değişirken ısı alır, sıcaklığı sabit kalır.', '<b>Sabit makarada kuvveti yarıya indirmek.</b> Yarıya indiren hareketli makaradır.', '<b>“Bitkiler gece solunum, gündüz fotosentez yapar” demek.</b> Solunum hiç durmaz.', '<b>Besin zincirinde oku ters çizmek.</b> Ok, yenenden yiyene doğru gider.'];
const SORU = [
  ['Eşit kütledeki su ile zeytinyağına eşit ısı veriliyor. Hangisinin sıcaklığı daha çok artar? Neden?', 'Zeytinyağı. Öz ısısı suyunkinden küçüktür.'],
  ['Erimekte olan buz ısı aldığı hâlde sıcaklığı neden değişmez?', 'Aldığı ısı, sıcaklığı artırmaya değil hâl değişimine harcanır.'],
  ['Sabit makara kuvvetten kazanç sağlamaz. O hâlde işi nasıl kolaylaştırır?', 'Kuvvetin yönünü değiştirir. Yükü yukarı çekmek yerine ipi aşağı çekeriz.'],
  ['Ot, çekirge, kurbağa, yılan zincirinde en çok enerji hangi canlıda? Zehirli madde en çok hangisinde birikir?', 'En çok enerji otta, en çok birikim yılandadır.'],
  ['Bir saksı bitkisi gece karanlıkta hangisini yapar: fotosentez, solunum? Gündüz ışıkta?', 'Gece yalnız solunum yapar. Gündüz hem fotosentez hem solunum yapar.'],
  ['Bir sıvı mavi turnusol kâğıdını kırmızıya çeviriyor. Asit midir, baz mıdır? pH değeri için ne söylersin?', 'Asittir, pH değeri 7’den küçüktür.'],
  ['10 gram X ile 6 gram Y tamamen tepkimeye girip yalnız Z oluşturuyor. Z kaç gramdır?', '16 gram. Kimyasal tepkimede toplam kütle korunur.'],
  ['Biri 100 g, öbürü 200 g olan iki su örneği 20 °C’tan 50 °C’a ısıtılıyor. Hangisine daha çok ısı verilir?', '200 g olana. Cins ve sıcaklık değişimi aynıdır, kütlesi büyük olan daha çok ısı ister.'],
  ['Elimize kolonya dökünce neden serinlik hissederiz?', 'Kolonya buharlaşırken elimizden ısı alır.'],
  ['100 N ağırlığındaki yük, ağırlığı ve sürtünmesi önemsiz bir hareketli makarayla kaldırılıyor. Kuvvet kaç N?', '50 N. Yükü iki ip parçası taşır.'],
  ['Makas, el arabası ve cımbızda ortada ne vardır: destek mi, yük mü, kuvvet mi?', 'Makasta destek, el arabasında yük, cımbızda kuvvet ortadadır.'],
  ['Aynı yüksekliğe çıkan sürtünmesiz bir rampanın boyunu uzatırsak kuvvet, yol ve iş nasıl değişir?', 'Kuvvet azalır, yol artar, iş değişmez.'],
  ['Bir serada fotosentezi hızlandırmak için iki öneri yaz.', 'Örneğin karbondioksit miktarını artırmak ve sıcaklığı uygun değerde tutmak. Yeterli ışık ve su da olur.'],
  ['Fotosentezde hangi maddeler kullanılır, hangileri üretilir?', 'Karbondioksit ve su kullanılır. Besin ve oksijen üretilir.'],
  ['Ayrıştırıcılar yok olsaydı madde döngülerinde ne olurdu?', 'Ölü canlılar ve atıklar birikirdi. İçlerindeki maddeler toprağa ve havaya dönemezdi.']];
const cv = (a, z) => SORU.slice(a, z).map((q, i) => `${a + i + 1}. ${q[1]}`).join(' ');
p = new Sayfa(97); p.baslik('Kendini dene', PEN.teal, 330);
p.H(46, 122, 'Puan kaybettiren dört hata', PEN.red, .3); HATA.forEach((q, i) => p.yildiz(61, 183 + i * 31, [PEN.green, PEN.orange, PEN.purple, PEN.teal][i]).y(88, 173 + i * 31, 664, q));
p.H(46, 312, 'İlk beş soru', PEN.purple, .36); p.sorular(364, SORU.slice(0, 5).map((q, i) => [q[0], [2, 2, 2, 3, 2][i]]), cv(0, 5)); console.log('son', p.son); bitir();
p = new Sayfa(101); p.baslik('10 soru daha', PEN.orange, 330).y(400, 50, 350, 'İlk beşi bitirdiysen bunlarla devam et. Cevaplar aşağıda, ters yazılı.');
p.sorular(126, SORU.slice(5).map(q => [q[0], 1]), cv(5, 15), 6, 880); console.log('son', p.son); bitir();
module.exports = { SORU, HATA };
yaz(path.join(__dirname, '../gece8.html'), '8. Sınıf Fen Bilimleri 2. Dönem 1. Yazılı: Yazılı Gecesi Notu', '8. sınıf fen · 2. dönem 1. yazılı', pg);
