const K = require('./kalem'), path = require('path'); const { PEN, ink, blob, shape, dot, swipe, line, arrow, at, r, fill } = K;
const { yaz } = require('./sayfa'); const { Sayfa, kose, box } = require('./yardim');
const { GE, KI, NO, A1, A2, isin, kesik, yay, ortam, kir, SU, HAVA, ince, kalin, mercek } = require('./optik');
const b = (c, s) => `<b style="color:${c}">${s}</b>`;
let p; const pg = [], bitir = () => pg.push([p.a, p.t]);

// ---------- 1 ----------
p = new Sayfa(13); p.kapak('7. sınıf fen bilimleri · 4. ünite', 'Işığın kırılması', GE, 590, 66);
p.y(46, 190, 460, 'Su dolu bardağa bir kalem koy. Kalem suyun yüzeyinde kırılmış gibi görünür. Kırılan kalem değil, <b>ışıktır</b>. Işık bir ortamdan başka bir ortama geçerken yön değiştirir. Buna <b>kırılma</b> denir.', 'big').c(swipe(214, 274, 74, 22, PEN.yellow, .5));
// bardak
p.c(fill(kose([[573, 236], [582, 332], [680, 332], [689, 236]], true), PEN.sky, { o: .32, w: 10, a: -10, shift: 0 }), ink(kose([[566, 172], [582, 334], [680, 334], [696, 172]]), 4), ink([[573, 236], [602, 232], [631, 239], [660, 233], [689, 236]], 2.6, '#2b8fd6'));
p.c(at(0, 0, 1, 0, shape(kose([[704, 138], [716, 146], [650, 236], [638, 236]], true), PEN.yellow, 2.6, { o: .6 }) + shape(kose([[628, 237], [646, 237], [604, 282], [589, 292], [594, 274]], true), PEN.yellow, 2.4, { o: .5 })));
p.H(46, 356, 'Resmi tanıyalım', PEN.teal);
p.c(ortam(226, 562, 166, 152, HAVA, SU), kir(226, 562, 146, 50, 35, 5), yay(226, 562, 52, -50, 0, A1, 3.4), yay(226, 562, 58, 180, 145, A2, 3.4));
p.y(330, 420, 60, 'hava', 'lab').y(338, 686, 60, 'su', 'lab').y(232, 416, 60, 'normal', 'lab', `color:${NO}`);
[[GE, 'Gelen ışın', 'Yüzeye çarpan ışık.'], [KI, 'Kırılan ışın', 'İkinci ortama geçip yön değiştiren ışık.'], [NO, 'Normal', 'Yüzeye dik çizilen hayalî çizgi. Açılar hep buradan ölçülür.'], [A1, 'Gelme açısı', 'Gelen ışın ile normal arasındaki açı.'], [A2, 'Kırılma açısı', 'Kırılan ışın ile normal arasındaki açı.']].forEach(([c, n, d], i) => { const y = [410, 468, 526, 602, 660][i]; p.c(line(424, y + 11, 448, y + 11, 5, c, 1)).y(460, y, 292, `${b(c, n)}<br>${d}`); });
p.H(46, 740, 'Işık neden kırılır?', PEN.orange);
p.y(46, 788, 330, 'Işık her ortamda aynı süratle ilerlemez. Yoğun ortamda yavaşlar. Sürati değişince yönü de değişir.');
p.y(46, 862, 330, 'Çimden kuma giren oyuncak arabayı düşün: kuma önce giren tekerlek yavaşlar, araba o yöne döner.');
[['hava', 'en hızlı', 230, PEN.yellow], ['su', 'daha yavaş', 172, PEN.sky], ['cam', 'en yavaş', 152, PEN.teal]].forEach(([n, d, l, c], i) => { const y = 792 + i * 42; p.y(412, y + 4, 50, `<b>${n}</b>`).c(shape(box(462, y, l, 26), c, 2.4, { o: .5 })).y(462 + l + 10, y + 4, 110, d, 'lab'); });
p.not(46, 976, 706, 42, `<b>Akılda kalsın:</b> Işığın kırılması için ortam değişmeli ve ışık yüzeye eğik gelmeli.`, PEN.red);
bitir();

// ---------- 2 ----------
p = new Sayfa(27); p.baslik('Üç kural', KI, 210);
p.y(300, 50, 450, `${b(GE, 'Turuncu')} gelen ışın, ${b(KI, 'kırmızı')} kırılan ışın. Kesikli çizgi normal.`);
[['Yoğuna giriyor', PEN.sky, HAVA, SU, 50, 35, 'hava', 'su', `Az yoğundan çok yoğuna geçerken ışın <u>normale yaklaşır</u>. Kırılma açısı gelme açısından küçüktür.`], ['Yoğundan çıkıyor', PEN.orange, SU, HAVA, 32, 45, 'su', 'hava', 'Çok yoğundan az yoğuna geçerken ışın <u>normalden uzaklaşır</u>. Kırılma açısı daha büyüktür.'], ['Dik geliyor', PEN.lime, HAVA, SU, 0, 0, 'hava', 'su', 'Yüzeye dik gelen ışın <u>yön değiştirmez</u>. Doğru devam eder, yalnızca sürati değişir.']].forEach(([n, c, u, a, x1, x2, tu, ta, soz], i) => { const x = 146 + i * 248; p.H(x - 96, 122, n, c).c(ortam(x, 276, 100, 100, u, a), kir(x, 276, 92, x1, x2, 4.4)).y(x + 46, 180, 46, tu, 'lab', 'text-align:right').y(x - 94, 354, 60, ta, 'lab').y(x - 100, 392, 212, soz); });
p.not(46, 498, 706, 42, '<b>Kısa yol:</b> Yoğun ortam ışını normale çeker. Yoğunluk sırası: hava, su, cam.', PEN.teal);
p.H(46, 582, 'Havuz neden sığ görünür?', PEN.sky);
// balık
const balik = (x, y, c, o, w) => at(x, y, 1, 0, shape([[-24, 0], [-10, -12], [8, -12], [22, 0], [8, 12], [-10, 12]], c, w, { o }) + shape(kose([[20, 0], [36, -11], [36, 11]], true), c, w, { o }) + dot(-12, -3, 2.4, PEN.ink));
p.c(fill(kose([[56, 716], [372, 716], [372, 900], [56, 900]], true), PEN.sky, { o: .28, w: 12, a: -8, shift: 0 }), ink(kose([[54, 690], [54, 902], [374, 902], [374, 690]]), 4), ink([[56, 716], [130, 712], [212, 719], [292, 713], [372, 716]], 2.8, '#2b8fd6'));
p.c(kesik(180, 656, 180, 776)); // normal
p.c(isin(258, 872, 180, 716, GE, 4), isin(180, 716, 128, 646, KI, 4), kesik(182, 720, 252, 812, KI, 2.4));
p.c(balik(276, 874, PEN.orange, .6, 2.6), `<g opacity=".5">${balik(276, 822, PEN.orange, .3, 2)}</g>`);
// göz
p.c(ink([[88, 638], [104, 624], [126, 630], [136, 640], [118, 650], [100, 648], [88, 638]], 3), dot(116, 638, 6, PEN.ink));
p.y(272, 780, 96, 'görünen yer', 'lab').y(160, 878, 80, 'gerçek yer', 'lab');
p.y(412, 634, 340, 'Balıktan gelen ışık sudan havaya çıkarken normalden uzaklaşır. Beynin ise ışığın dümdüz geldiğini sanır.');
p.y(412, 706, 340, 'Bu yüzden balığı <u>olduğundan yukarıda</u> görürsün. Havuzun dibi de aynı sebeple yakın görünür.');
p.y(412, 780, 340, '<b>Dikkat:</b> Suya girmeden önce derinliğe gözünle karar verme, yazan değere bak.').c(swipe(409, 780, 56, 20, PEN.yellow, .5));
p.H(46, 926, 'Beyaz ışık renklere ayrılır', PEN.pink, .36);
p.c(shape(kose([[150, 1056], [198, 976], [246, 1056]], true), '#dfe6f5', 3), isin(56, 1036, 170, 1018, '#aab2d2', 5)); ['#e23b3b', '#f5862a', '#f7c51e', '#37a34a', '#2b8fd6', '#4a55b8', '#8257c2'].forEach((c, i) => p.c(ink([[172, 1018], [198, 1015 + i * .6], [225, 1018 + i * 1.6]], 1.6, c), ink([[225, 1018 + i * 1.6], [290, 1021 + i * 4.4], [370, 1026 + i * 7.4]], 4.2, c)));
p.y(412, 972, 340, 'Prizmadan geçen beyaz ışıkta her renk farklı miktarda kırılır. En az kırmızı, en çok mor kırılır. Gökkuşağı da yağmur damlalarında böyle oluşur. Osmanlı bilgini Mîrim Çelebi gökkuşağını inceleyenlerdendir.');
bitir();

// ---------- 3 ----------
p = new Sayfa(39); p.baslik('Mercekler', '#2b8fd6', 260);
p.y(330, 50, 420, 'Mercek, ışığı kırarak toplayan ya da dağıtan saydam cisimdir. Gözlükte, kamerada, büyüteçte vardır.');
p.H(46, 124, 'İnce kenarlı mercek', PEN.red, .34).H(416, 124, 'Kalın kenarlı mercek', PEN.purple, .34);
const ym = 282;
p.c(line(50, ym, 366, ym, 1.6, NO, .6), line(420, ym, 748, ym, 1.6, NO, .6));
[-56, 0, 56].forEach(d => p.c(isin(54, ym + d, 180, ym + d, GE, 3.6), isin(180, ym + d, 290, ym, KI, 3.6, .55), d ? ink([[290, ym], [325, ym - d * .32], [358, ym - d * .62]], 3.6, KI) : ink([[290, ym], [325, ym], [358, ym]], 3.6, KI)));
p.c(mercek(180, ym, ince(88, 21))); p.c(dot(290, ym, 6, PEN.ink)).y(262, ym + 40, 110, '<b>odak noktası</b>', 'lab').c(ink([[300, ym + 38], [298, ym + 24], [292, ym + 10]], 1.8));
[-56, 0, 56].forEach(d => { p.c(isin(424, ym + d, 584, ym + d, GE, 3.6, .3)); const k = d / 90; p.c(isin(584, ym + d, 716, ym + d + 132 * k * .55, KI, 3.6)); if (d) p.c(kesik(584 - 8, ym + d - 8 * k * .55, 584 - d / (k * .55), ym, KI, 2)); });
p.c(mercek(584, ym, kalin(88, 7, 24)));
p.y(60, 384, 300, '<b>Kenarı ince, ortası kalın.</b><br>Paralel gelen ışınları kırıp <u>bir noktada toplar</u>. Bu noktaya odak noktası denir.').y(430, 384, 316, '<b>Kenarı kalın, ortası ince.</b><br>Paralel gelen ışınları <u>dağıtır</u>. Işınlar, geldikleri taraftaki bir noktadan çıkmış gibi yayılır.');
p.c(line(394, 134, 394, 470, 1.8, PEN.ink, 2));
p.H(46, 496, 'Nerede kullanılır?', PEN.lime, .5);
// büyüteç
p.c(shape(kose([[118, 608], [128, 600], [160, 640], [150, 650]], true), PEN.brown, 2.6), shape(blob(98, 578, 37, 37, .012, 14), PEN.sky, 4, { o: .3 }), ink([[78, 566], [84, 554], [96, 549]], 3, '#fff'));
p.y(182, 548, 180, '<b>İnce kenarlı</b><br>büyüteç<br>fotoğraf makinesi<br>mikroskop ve teleskop<br>hipermetrop gözlüğü').c(swipe(179, 548, 104, 20, PEN.red, .3));
// gözlük
p.c(shape(blob(446, 586, 27, 23, .02, 12), PEN.sky, 3.6, { o: .3 }), shape(blob(514, 586, 27, 23, .02, 12), PEN.sky, 3.6, { o: .3 }), ink([[473, 582], [480, 577], [487, 582]], 3.4), ink([[419, 580], [410, 572], [412, 560]], 3.4), ink([[541, 580], [550, 572], [548, 560]], 3.4));
p.y(572, 548, 180, '<b>Kalın kenarlı</b><br>miyop gözlüğü<br>kapı gözetleme deliği').c(swipe(569, 548, 110, 20, PEN.purple, .3));
p.H(46, 670, 'Göz kusurlarında', PEN.sky);
[['Miyop', 'uzağı net göremez', 'Kalın kenarlı mercek kullanır.', PEN.purple], ['Hipermetrop', 'yakını net göremez', 'İnce kenarlı mercek kullanır.', PEN.red]].forEach(([n, k, m, c], i) => { const y = 720 + i * 34; p.c(swipe(43, y, n.length * 8.8 + 10, 20, c, .3)).y(46, y, 120, `<b>${n}</b>`).y(166, y, 180, k).y(346, y, 300, m); if (!i) p.c(line(46, y + 27, 660, y + 27, 1.2, PEN.ink, 1)); });
p.H(46, 806, 'Ormandaki cam şişe', PEN.orange);
// güneş + şişe + ateş
p.c(shape(blob(84, 884, 20, 20, .03, 10), PEN.yellow, 2.6, { o: .7 })); for (let i = 0; i < 8; i++) { const q = i * Math.PI / 4; p.c(line(84 + Math.cos(q) * 27, 884 + Math.sin(q) * 27, 84 + Math.cos(q) * 36, 884 + Math.sin(q) * 36, 3, PEN.orange, .4)); }
p.c(isin(122, 880, 206, 928, GE, 3.4), isin(112, 904, 196, 956, GE, 3.4), at(212, 942, .9, 28, shape(kose([[-34, -16], [18, -16], [30, -7], [48, -7], [48, 7], [30, 7], [18, 16], [-34, 16]], true), PEN.green, 2.8, { o: .4 })), isin(222, 946, 278, 990, KI, 3.4), isin(206, 962, 278, 990, KI, 3.4));
p.c(shape([[262, 1000], [266, 982], [274, 988], [280, 966], [290, 984], [298, 978], [300, 1000], [281, 1006]], PEN.orange, 2.4, { o: .7 }), line(50, 1006, 366, 1006, 3.4, PEN.green, 1));
p.y(412, 850, 340, 'Cam kırığı ya da su dolu şişe ince kenarlı mercek gibi davranabilir. Güneş ışığını kuru otların üstünde toplar ve <u>yangın başlatabilir</u>.');
p.y(412, 940, 340, 'Bu yüzden ormanda cam şişe bırakılmaz.');
p.y(46, 1034, 700, '<b>Kolay hatırla:</b> ince kenarlı toplar, kalın kenarlı dağıtır.').c(swipe(43, 1034, 112, 20, PEN.yellow, .5));
bitir();

// ---------- 4 ----------
p = new Sayfa(57); p.baslik('Toparla ve dene', PEN.green, 420);
[['Yoğuna girerken', 'Normale yaklaşır.', PEN.sky], ['Yoğundan çıkarken', 'Normalden uzaklaşır.', PEN.orange], ['Dik gelirken', 'Yön değiştirmez.', PEN.lime]].forEach(([n, d, c], i) => { const x = 46 + i * 240; p.c(swipe(x - 3, 137, n.length * 8.6 + 10, 20, c, .45)).y(x, 136, 220, `<b>${n}</b>`).y(x, 164, 216, d, '', 'font-size:16.4px'); if (i) p.c(line(x - 16, 138, x - 16, 226, 1.8, PEN.ink, 2)); });
p.y(46, 196, 216, 'havadan suya', 'lab').y(286, 196, 216, 'sudan havaya', 'lab').y(526, 196, 216, 'gelme açısı 0 derece', 'lab');
p.H(46, 256, 'Yazılıda en çok karışanlar', PEN.red, .3);
['<b>Açılar yüzeyden değil normalden ölçülür.</b> Dik gelen ışının gelme açısı 0’dır.', '<b>Kırılma ile yansıma farklıdır.</b> Yansımada ışık geri döner, kırılmada öbür ortama geçer.', '<b>Merceğin adı kenarından gelir.</b> İnce kenarlı merceğin ortası kalındır.', '<b>Dik gelen ışının da sürati değişir.</b> Yönü değişmez ama suya girince yavaşlar.'].forEach((q, i) => p.yildiz(61, 317 + i * 33, [PEN.green, PEN.orange, PEN.purple, PEN.teal][i]).y(88, 307 + i * 33, 664, q));
p.H(46, 460, 'Kendini dene', PEN.purple, .36);
p.sorular(510, [['Havadan suya eğik gelen bir ışın normale yaklaşır mı, uzaklaşır mı? Neden?', 1], ['Bir ışın suyun yüzeyine dik geliyor. Suya girince yönü ve sürati nasıl değişir?', 1], ['Elif suyun içindeki taşı almak istiyor ama taş göründüğünden daha derinde çıkıyor. Bunun sebebini ışığın kırılmasıyla açıkla.', 2], ['Bir mercek, paralel gelen Güneş ışınlarını tek noktada topluyor. Bu hangi mercektir? Işınların toplandığı noktaya ne denir?', 2], ['Kerem tahtadaki yazıları net göremiyor, kitabı rahat okuyor. Hangi göz kusuru olabilir? Gözlüğünde hangi mercek kullanılır?', 2]],
  '1. Yaklaşır, çünkü su havadan daha yoğundur ve ışık suda yavaşlar. 2. Yönü değişmez, sürati azalır. 3. Taştan gelen ışık sudan havaya çıkarken normalden uzaklaşır. Göz ışığın düz geldiğini sandığı için taşı yukarıda görür. 4. İnce kenarlı mercek, odak noktası. 5. Miyop olabilir. Kalın kenarlı mercek kullanılır.');
console.log('soru sonu', p.son); bitir();
yaz(path.join(__dirname, '../isik.html'), '7. Sınıf Fen Işığın Kırılması ve Mercekler Ders Notu', '7. sınıf fen · Işığın kırılması ve mercekler', pg);
