const K = require('./kalem'), path = require('path'); const { PEN, ink, blob, shape, dot, swipe, line, r } = K;
const { yaz } = require('./sayfa'); const { Sayfa, box } = require('./yardim'); const { GE, KI, NO, isin, ortam, kir, SU, HAVA, ince, kalin, mercek } = require('./optik'); const { molekul, katman, EL, GRUP } = require('./kimya');
const MAVI = '#2b8fd6', b = (c, s) => `<b style="color:${c}">${s}</b>`;
let p; const pg = [], bitir = () => pg.push([p.a, p.t]);
const kutu = (x, y, w, s) => p.c(shape(box(x, y + 2, 15, 15), '#ffffff', 2.2, { o: 0 })).y(x + 26, y, w, s);

// ---------- 1 ----------
p = new Sayfa(71); p.kapak('7. sınıf fen bilimleri · 2. dönem 1. yazılı', 'Yazılı Gecesi', PEN.purple, 500, 68);
p.c(shape([[668, 44], [640, 60], [630, 92], [646, 124], [680, 136], [712, 124], [690, 116], [672, 92], [674, 64]], PEN.yellow, 3, { o: .7 }));
[[596, 66], [728, 74], [606, 128]].forEach(([x, y], i) => p.yildiz(x, y, [PEN.orange, PEN.teal, PEN.pink][i]));
p.y(46, 184, 706, 'Yarın yazılı var. Önce oku, bildiğin satırın kutusunu işaretle. Sonra arkadaki soruları çöz.', '', 'font-size:16px');
p.H(46, 218, '1. Işığın kırılması', PEN.orange);
[['Yoğuna giriyor', HAVA, SU, 50, 35, 'yaklaşır', 'hava', 'su'], ['Yoğundan çıkıyor', SU, HAVA, 32, 45, 'uzaklaşır', 'su', 'hava'], ['Dik geliyor', HAVA, SU, 0, 0, 'yön değiştirmez', 'hava', 'su']].forEach(([n, u, a, x1, x2, s, tu, ta], i) => { const x = 112 + i * 152; p.y(x - 66, 266, 136, `<b>${n}</b>`, 'c').c(ortam(x, 350, 62, 58, u, a), kir(x, 350, 54, x1, x2, 3.6)).y(x + 22, 294, 36, tu, 'lab', 'text-align:right;font-size:12px').y(x - 58, 388, 40, ta, 'lab', 'font-size:12px').y(x - 74, 416, 148, s, 'c'); });
p.c(mercek(560, 346, ince(46, 11)), mercek(684, 346, kalin(46, 4, 13)));
[-24, 0, 24].forEach(d => p.c(line(508, 346 + d, 552, 346 + d, 3, GE, .4), line(568, 346 + d, 606, 346, 3, KI, .4), line(632, 346 + d, 676, 346 + d, 3, GE, .4), line(692, 346 + d, 738, 346 + d * 1.75, 3, KI, .4)));
p.c(dot(607, 346, 4.5, PEN.ink)).y(496, 266, 128, '<b>İnce kenarlı</b>', 'c').y(620, 266, 128, '<b>Kalın kenarlı</b>', 'c').y(496, 416, 128, 'toplar', 'c').y(620, 416, 128, 'dağıtır', 'c');
['Işık bir ortamdan başka ortama eğik geçerken yön değiştirir. Sebebi süratinin değişmesidir.', 'Normal, yüzeye dik çizgidir. Yaklaşma, uzaklaşma ve açılar normale göredir.', 'Havuz sığ, sudaki balık yukarıda görünür. Çünkü ışık sudan çıkarken kırılır.', 'İnce kenarlı mercek ışınları odak noktasında toplar. Büyüteç ince kenarlıdır.', 'Miyop kalın kenarlı, hipermetrop ince kenarlı mercekle düzeltilir.'].forEach((s, i) => kutu(50, 456 + i * 29, 676, s));
p.H(46, 616, '2. Atom, element, bileşik', PEN.sky);
p.c(katman(112, 734, 30, 2, .5, MAVI, 4.5), katman(112, 734, 54, 4, .5, MAVI, 4.5), dot(112, 734, 11, PEN.red)).y(46, 796, 132, 'atom', 'c');
molekul(p, 252, 734, [['O', -17, 0, 20], ['O', 17, 0, 20]], [], 13); molekul(p, 402, 730, [['H', -25, 20, 14], ['H', 25, 20, 14], ['O', 0, 0, 22]], [], 13);
p.y(186, 672, 132, '<b>Element</b>', 'c').y(336, 672, 132, '<b>Bileşik</b>', 'c').y(186, 774, 132, 'tek cins atom<br>O<sub>2</sub>, Fe, Cu', 'c').y(336, 774, 132, 'farklı cins atom<br>H<sub>2</sub>O, CO<sub>2</sub>', 'c').y(46, 660, 132, '', 'c');
[[b(PEN.red, 'Proton'), '+', 'çekirdek'], [b('#6b7499', 'Nötron'), 'yüksüz', 'çekirdek'], [b(MAVI, 'Elektron'), '−', 'katman']].forEach((q, i) => { const y = 686 + i * 38; q.forEach((c, j) => p.y([508, 594, 672][j], y, 90, c)); if (i < 2) p.c(line(504, y + 28, 748, y + 28, 1.2, PEN.ink, .8)); });
['Atomun hangi element olduğunu proton sayısı belirler. Nötr atomda proton = elektron.', 'Modeller sırayla: Demokritos, Dalton, Thomson, Rutherford, Bohr, elektron bulutu.', 'Element sembolle, bileşik formülle gösterilir. İkisi de saf maddedir.', 'Periyot (yatay) katman sayısını, A grubu (düşey) son katmandaki elektronu söyler.', 'Son katmanda 1, 2, 3 elektron varsa verir ve artı olur. 5, 6, 7 varsa alır ve eksi olur.'].forEach((s, i) => kutu(50, 834 + i * 29, 676, s));
p.not(46, 996, 706, 62, '<b>Konu sınırı okula göre değişebilir.</b> 5. ünitenin nereye kadar sorulacağını öğretmenine sor. Karışımlar dahilse Maddenin Doğası notunun 4. sayfasına da bak.', PEN.red);
bitir();

// ---------- 2 ----------
p = new Sayfa(83); p.baslik('Son tekrar', PEN.teal, 270);
p.y(340, 50, 410, 'Sembolü kapat, adından söyle. Bilemediğini yuvarlak içine al.');
EL.forEach(([n, s, ad, per, gr], i) => { const x = 46 + (i % 9) * 79, y = 122 + Math.floor(i / 9) * 64; p.c(shape(box(x, y, 72, 56), GRUP[gr - 1], 2.2, { o: .3, w: 10 })).y(x + 5, y + 2, 20, `${n}`, 'lab', 'font-size:11.5px').y(x, y + 6, 72, `<b>${s}</b>`, 'c', 'font-size:20px;line-height:26px').y(x - 2, y + 33, 76, ad, 'c', `font-size:${ad.length > 8 ? 11 : 12.4}px`); });
p.H(46, 262, 'Puan kaybettiren dört hata', PEN.red, .3);
['<b>Açıyı yüzeyden ölçmek.</b> Doğrusu normalden ölçmek.', '<b>“Dik gelen ışının sürati değişmez” demek.</b> Değişmeyen yönüdür. Suya girince yavaşlar.', '<b>Her moleküle bileşik demek.</b> O<sub>2</sub> moleküldür, bileşik değildir.', '<b>Yalnız sonucu yazmak.</b> “Neden?” diye soruluyorsa sebebini de yaz.'].forEach((q, i) => p.yildiz(61, 323 + i * 31, [PEN.green, PEN.orange, PEN.purple, PEN.teal][i]).y(88, 313 + i * 31, 664, q));
p.H(46, 446, 'Kendini dene', PEN.purple, .36);
p.sorular(494, [['Bir ışın havadan cama eğik olarak geliyor. Normale yaklaşır mı, uzaklaşır mı? Sebebini yaz.', 2], ['Ormanda bırakılan su dolu cam şişe neden yangın çıkarabilir?', 1], ['Bir nötr atomun 8 protonu var. Elektron sayısı kaçtır? Katmanlara nasıl dağılır?', 1], ['Thomson ve Rutherford modelleri arasındaki en önemli fark nedir?', 1], ['N<sub>2</sub>, NH<sub>3</sub>, Cu, NaCl. Bunları element ve bileşik diye ayır. Nasıl karar verdin?', 2]],
  '1. Yaklaşır. Cam havadan daha yoğundur, ışık camda yavaşlar. 2. Şişe ince kenarlı mercek gibi davranır, Güneş ışığını kuru otların üstünde toplar. 3. 8 elektronu vardır: ilk katmanda 2, ikinci katmanda 6. 4. Rutherford modelinde artı yük küçük bir çekirdekte toplanır. Thomson modelinde çekirdek yoktur. 5. Element: N<sub>2</sub>, Cu. Bileşik: NH<sub>3</sub>, NaCl. Bileşikte farklı cins atomlar bulunur.');
console.log('soru sonu', p.son); bitir();

// ---------- 3 ----------
p = new Sayfa(97); p.baslik('10 soru daha', PEN.orange, 330);
p.y(400, 50, 350, 'İlk beşi bitirdiysen bunlarla devam et. Cevaplar aşağıda, ters yazılı.');
p.sorular(126, [["Işık sudan havaya, yüzeye dik olarak çıkıyor. Yönü ve sürati nasıl değişir?", 1], ["Su dolu bardağa eğik konan kalem neden kırık gibi görünür?", 1], ["Bir mercekten geçen paralel ışınlar birbirinden uzaklaşıyor. Mercek hangi tür? Hangi göz kusurunda kullanılır?", 1], ["Normalle 40° açı yapan ışın havadan suya geçiyor. Kırılma açısı 28°, 40° ve 55° değerlerinden hangisi olabilir?", 1], ["Bir atomda 11 proton ve 10 elektron var. Bu atomun yükü artı mı, eksi mi? Kaç?", 1], ["Bir nötr atomun elektronları katmanlara 2, 8, 7 diye dağılıyor. Periyodu, grubu ve adı nedir?", 1], ["Lityum ile sodyum neden aynı gruptadır?", 1], ["“Elektronlar çekirdeğin çevresinde belirli katmanlarda dolanır.” Bu model hangi bilim insanınındır?", 1], ["Bir CO<sub>2</sub> molekülünde kaç atom, kaç cins atom vardır? CO<sub>2</sub> element mi, bileşik mi?", 1], ["Element ile bileşiğin bir ortak, bir farklı özelliğini yaz.", 1]],
  "6. Yönü değişmez, sürati artar. Işık havada sudakinden hızlıdır. 7. Kalemin su içindeki kısmından gelen ışık havaya çıkarken kırılır. Bu kısmı olduğundan farklı yerde görürüz. 8. Kalın kenarlı mercektir. Miyopta kullanılır. 9. 28°. Işık suya girerken normale yaklaşır, açı 40°’den küçük olur. 10. Artı 1. Protonlar elektronlardan bir fazladır, atom bir elektron vermiştir. 11. 3. periyot, 7A grubu, klor. Üç katmanı, son katmanında 7 elektronu vardır. 12. İkisinin de son katmanında 1 elektron vardır, bu yüzden 1A grubundadırlar. 13. Bohr. 14. 3 atom ve 2 cins atom vardır: 1 karbon, 2 oksijen. Farklı cins atomlar olduğu için bileşiktir. 15. İkisi de saf maddedir. Element tek cins atomdan, bileşik farklı cins atomlardan oluşur.", 6, 880);
console.log('soru sonu', p.son); bitir();
yaz(path.join(__dirname, '../gece7.html'), '7. Sınıf Fen Bilimleri 2. Dönem 1. Yazılı: Yazılı Gecesi Notu', '7. sınıf fen · 2. dönem 1. yazılı', pg);
