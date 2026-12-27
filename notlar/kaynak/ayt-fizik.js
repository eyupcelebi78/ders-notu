const K = require('./kalem'), path = require('path'); const { PEN, ink, swipe, at, seed, shape } = K;
const { T, yaz } = require('./sayfa'), { kare, D } = require('./simge'), dagilim = require('./dagilim');
seed(83);
const sol = [
  ['Kuvvet ve hareket', PEN.red, 'atis', ['Vektörler', 'Bağıl hareket', 'Newton’ın hareket yasaları', 'Sabit ivmeli hareket', 'İki boyutta hareket (atışlar)', 'Enerji ve hareket', 'İtme ve çizgisel momentum', 'Tork', 'Denge ve denge şartları', 'Basit makineler']],
  ['Elektrik ve manyetizma', PEN.sky, 'miknatis', ['Elektriksel kuvvet ve alan', 'Elektriksel potansiyel', 'Düzgün elektrik alan ve sığa', 'Manyetizma ve indüklenme', 'Alternatif akım', 'Transformatörler']]];
const sag = [
  ['Çembersel hareket', PEN.orange, 'cember', ['Düzgün çembersel hareket', 'Dönerek öteleme hareketi', 'Açısal momentum', 'Kütle çekim kuvveti', 'Kepler kanunları']],
  ['Basit harmonik hareket', PEN.green, 'sarkac', ['Yay sarkacı ve basit sarkaç']],
  ['Dalga mekaniği', PEN.teal, 'dalga', ['Kırınım, girişim ve Doppler', 'Elektromanyetik dalgalar']],
  ['Atom fiziği ve radyoaktivite', PEN.brown, 'cekirdek', ['Atom kavramının gelişimi', 'Büyük patlama ve evren', 'Radyoaktivite']],
  ['Modern fizik', PEN.purple, 'foton', ['Özel görelilik', 'Kuantum fiziğine giriş', 'Fotoelektrik olay', 'Compton ve de Broglie']],
  ['Teknolojideki uygulamalar', PEN.pink, 'cip', ['Görüntüleme teknolojileri', 'Yarı iletkenler', 'Süper iletkenler', 'Nanoteknoloji', 'LASER ışınları']]];
let a = '', t = '', no = 0;
t += `<h1 class="t" style="left:42px;top:26px;width:720px;font-size:53px;line-height:76px"><span style="color:${PEN.red}">AYT Fizik</span> <span style="color:${PEN.orange}">Konuları</span> <span class="ve">2027</span></h1>`;
a += ink([[48, 108], [220, 102], [430, 110], [690, 104]], 5, PEN.teal);
t += T(46, 120, 700, 'Bitirdikçe kutuları boya: önce konuyu çalış, sonra soru çöz, birkaç gün sonra tekrar et.', '', 'font-size:15.4px');
const kol = (x, y, sinif, U, bos, hc) => {
  a += swipe(x - 4, y + 6, 100, 26, hc, .5); t += T(x, y, 200, `<h2>${sinif}</h2>`);
  ['konu', 'soru', 'tekrar'].forEach((s, i) => t += T(x + 243 + i * 34, y + 14, 42, s, 'lab c', 'font-size:12.4px'));
  y += 46;
  U.forEach(([ad, c, d, L]) => {
    no++; a += at(x + 25, y + 21, .84, 0, D[d](c)); a += swipe(x + 53, y + 10, ad.length * 8.9 + 30, 22, c, .42);
    t += T(x + 58, y + 11, 290, `<b>${no}. ${ad}</b>`, '', 'font-size:16.2px;white-space:nowrap'); y += 42;
    L.forEach(k => { t += T(x + 58, y, 190, k, '', `white-space:nowrap;font-size:${k.length > 27 ? 13.2 : 14}px`); for (let i = 0; i < 3; i++) a += at(x + 264 + i * 34, y + 10, 1, 0, ink(kare(6.6, 6.6), 1.8, PEN.ink, true)); y += 23.2; });
    y += bos;
  });
  return y;
};
const y1 = kol(46, 150, '11. sınıf', sol, 20, PEN.lime), y2 = kol(416, 150, '12. sınıf', sag, 16, PEN.yellow);
a += ink([[397, 168], [395, 400], [399, 700], [396, 1050]], 2, '#aab2d2');
// 14 sorunun üç yılda da aynı kalan kısmı
let y = y1 + 12;
a += swipe(42, y + 4, 280, 24, PEN.lime, .5); t += T(46, y - 2, 330, '<h2>9 soru hep aynı yerden</h2>', '', '');
const say = [[4, PEN.red], [3, PEN.sky], [2, PEN.orange], [5, '#dfe4f2']]; let q = 0;
say.forEach(([n, c]) => { for (let i = 0; i < n; i++, q++) a += at(60 + (q % 7) * 46, y + 64 + Math.floor(q / 7) * 44, 1, 0, shape(kare(16, 16), c, 2.4)); });
t += T(46, y + 138, 335, 'Son üç yılın üçünde de aynı sayı çıktı: <b>4</b> soru kuvvet ve hareket, <b>3</b> soru elektrik ve manyetizma, <b>2</b> soru çembersel hareket. Kalan 5 soru 12. sınıfın öbür ünitelerinden geldi.');
y += 246; t += T(64, y + 13, 300, '<b>Nereden başlasam?</b> Vektörlerle başla. Torku dengeden, çembersel hareketi basit harmonik hareketten önce bitir.');
a += ink([[50, y], [210, y - 4], [376, y], [382, y + 41], [377, y + 82], [210, y + 85], [50, y + 82], [44, y + 41]], 2.6, PEN.pink, true);
console.log(y1, y2, y + 86);
yaz(path.join(__dirname, '../ayt-fizik.html'), 'AYT Fizik Konuları 2027 ve Soru Dağılımı', 'Konu listesi: MEB, 2027 YKS kazanım belgesi (17 Aralık 2026), 11 ve 12. sınıf', [[a, t], dagilim({ sinav: 'AYT Fizik', renk: PEN.red, soru: 14, U: [
  ['Kuvvet ve hareket', PEN.red, [['Bağıl hareket', 'Serbest düşme', 'Atışta momentum', 'Eğik düzlem'], ['Atış hareketi', 'Ortalama hız', 'Yayda enerji', 'Hareket yasaları'], ['Kuvvet dengesi', 'Bağıl hareket, atış', 'İş ve enerji', 'Tork']]],
  ['Elektrik ve manyetizma', PEN.sky, [['Potansiyel oranı', 'Alanda parçacık', 'Alternatif akım'], ['Potansiyel ve iş', 'Alanda parçacık', 'Alternatif akım'], ['Düzgün elektrik alan', 'Manyetik akı', 'Alternatif akım']]],
  ['Çembersel hareket', PEN.orange, [['Açısal hız', 'Uydu hareketi'], ['Uydu hareketi', 'Kepler kanunları'], ['Merkezcil kuvvet', 'Açısal momentum']]],
  ['Basit harmonik hareket', PEN.green, [['Sarkaç periyodu'], ['Kuvvet, hız, ivme'], ['Sarkaçta sürat']]],
  ['Dalga mekaniği', PEN.teal, [['Doppler olayı'], ['Tek yarıkta kırınım', 'Gama ışınları'], ['Doppler olayı']]],
  ['Atom ve radyoaktivite', PEN.brown, [['Fisyon'], ['Dört temel kuvvet'], ['Atom modelleri']]],
  ['Modern fizik', PEN.purple, [['Fotoelektrik olay'], [], ['Fotoelektrik olay']]],
  ['Teknoloji', PEN.pink, [['Süper iletkenler'], ['Görüntüleme'], ['Görüntüleme']]]],
  notlar: ['<b>Tekrar edenler:</b> Alternatif akım üç yılda da soruldu. Doppler, fotoelektrik olay, uydu hareketi ve görüntüleme cihazları ikişer kez geldi.', '<b>Tek başına yetmez:</b> Tablo yalnızca geçmişi anlatır, 2027 için söz vermez. Dönerek öteleme ve özel görelilik gibi çıkmayan konuları da çalış.'] })]);
