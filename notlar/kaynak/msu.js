const K = require('./kalem'), path = require('path'); const { PEN, ink, swipe, line, at, shape } = K;
const { yaz } = require('./sayfa'), { Sayfa } = require('./yardim'), { kare } = require('./simge');
// Testler: ad, renk, [ders, soru, renk]
const TEST = [
  ['Türkçe', 40, PEN.red, [['Türkçe', 40, PEN.red]]],
  ['Temel Matematik', 40, PEN.sky, [['Matematik', 40, PEN.sky]]],
  ['Fen Bilimleri', 20, PEN.green, [['Fizik', 7, PEN.purple], ['Kimya', 7, PEN.orange], ['Biyoloji', 6, PEN.green]]],
  ['Sosyal Bilimler', 20, PEN.yellow, [['Tarih', 5, PEN.brown], ['Coğrafya', 5, PEN.teal], ['Felsefe', 5, PEN.pink], ['Din Kültürü', 5, PEN.yellow]]]];
const PUAN = [['Sayısal', 'MSÜ-SA', [25, 35, 30, 10]], ['Eşit ağırlık', 'MSÜ-EA', [35, 35, 10, 20]], ['Sözel', 'MSÜ-SÖ', [35, 20, 10, 35]], ['Genel', 'MSÜ-GN', [33, 33, 17, 17]]];
const KONU = [[
  ['Türkçe', PEN.red, ['Kelimede anlam', 'Paragrafta anlam', 'İsimler', 'Sıfatlar', 'Zamirler', 'Zarflar', 'Edat, bağlaç ve ünlem', 'Fiiller', 'İsim ve sıfat tamlamaları', 'Cümle çeşitleri', 'Cümlenin ögeleri', 'Anlatım bozuklukları', 'İmla', 'Noktalama']],
  ['Matematik', PEN.sky, ['Mantık', 'Kümeler', 'Sayı kümeleri', 'Bölünebilme kuralları', 'Denklem ve eşitsizlikler', 'Üslü ve köklü ifadeler', 'Oran, orantı ve problemler', 'Üçgenler', 'Veri', 'Sayma ve olasılık', 'Fonksiyonlar', 'Polinomlar', 'İkinci dereceden denklemler', 'Dörtgenler ve çokgenler', 'Uzay geometri']]], [
  ['Fizik', PEN.purple, ['Fizik bilimine giriş', 'Madde ve özellikleri', 'Hareket ve kuvvet', 'Enerji', 'Isı ve sıcaklık', 'Elektrostatik', 'Elektrik ve manyetizma', 'Basınç ve kaldırma kuvveti', 'Dalgalar', 'Optik']],
  ['Kimya', PEN.orange, ['Kimya bilimi', 'Atom ve periyodik sistem', 'Türler arası etkileşimler', 'Maddenin hâlleri', 'Doğa ve kimya', 'Kanunlar ve hesaplamalar', 'Karışımlar', 'Asitler, bazlar ve tuzlar', 'Kimya her yerde']],
  ['Biyoloji', PEN.green, ['Yaşam bilimi biyoloji', 'Hücre', 'Canlılar dünyası', 'Hücre bölünmeleri', 'Kalıtımın genel ilkeleri', 'Ekosistem ve çevre']]], [
  ['Tarih', PEN.brown, ['Tarih ve zaman', 'İnsanlığın ilk dönemleri', 'Orta Çağ’da dünya', 'İlk ve Orta Çağ’da Türkler', 'İslam medeniyetinin doğuşu', 'İlk Türk İslam devletleri', 'Selçuklu Türkiyesi', 'Osmanlı’nın kuruluşu', 'Dünya gücü Osmanlı', 'Osmanlı yönetimi ve toplumu']],
  ['Coğrafya', PEN.teal, ['Dünya’nın şekli ve hareketleri', 'Harita bilgisi', 'Atmosfer ve iklim', 'Yerleşme', 'İç ve dış kuvvetler', 'Su, toprak ve bitkiler', 'Nüfus ve göç', 'Ekonomik faaliyetler', 'Afetler']],
  ['Felsefe', PEN.pink, ['Felsefeyi tanıma', 'Felsefe ile düşünme', 'Felsefenin temel konuları']],
  ['Din Kültürü', PEN.yellow, ['Bilgi, inanç ve ibadet', 'Gençlik ve değerler', 'Gönül coğrafyamız', 'Allah insan ilişkisi', 'Hz. Muhammed ve gençlik', 'Din ve hayat', 'Ahlaki tutumlar', 'İslam düşüncesinde yorumlar']]]];
const NOT1 = '<b>Konu konu dağılım neden yok?</b> ÖSYM, MSÜ sorularının yalnızca %10’unu herkese açıyor. Kalanını herkese açık bir kaynaktan doğrulayamadığımız için tahmini sayı yazmadık.';
const NOT2 = '<b>TYT’ye hazırlanıyorsan</b> aynı çalışma MSÜ’ye de yarar. İkisinde de testler ve soru sayıları aynıdır. 4 yanlış 1 doğruyu götürür.';
module.exports = { TEST, PUAN, KONU, NOT1, NOT2 };
if (require.main !== module) return;

// ---------- 1 ----------
let p = new Sayfa(61); const pg = [], bitir = () => pg.push([p.a, p.t]);
p.t += `<h1 class="t" style="left:42px;top:24px;width:720px;font-size:56px;line-height:72px"><span style="color:${PEN.green}">MSÜ</span> <span class="ve">2027</span></h1><h1 class="t" style="left:42px;top:88px;width:720px;font-size:40px;line-height:56px"><span style="color:${PEN.orange}">Konuları ve Soru Dağılımı</span></h1>`;
p.c(ink([[48, 150], [220, 145], [430, 152], [650, 147]], 5, PEN.teal));
[['Başvuru', '13 Ocak – 10 Şubat', PEN.sky], ['Geç başvuru', '16 Şubat', PEN.orange], ['Sınav', '20 Mart 2027', PEN.red], ['Sonuç', '15 Nisan', PEN.green]].forEach(([a, b, c], i) => { const x = 46 + i * 180; p.c(shape(kare(82, 29).map(([u, v]) => [u + x + 83, v + 199]), c, 2.4, { o: .28, w: 10 })).y(x, 177, 166, a, 'c', 'font-size:13.4px').y(x, 199, 166, `<b>${b}</b>`, 'c', 'font-size:15.6px'); });
p.H(46, 244, '120 soru, 165 dakika', PEN.lime);
TEST.forEach(([ad, n, c, D], i) => {
  const x = 46 + (i % 2) * 366, y = 296 + (i > 1 ? 128 : 0); let q = 0;
  p.y(x, y, 260, `<b>${ad}</b>`, '', 'font-size:18px;line-height:24px').y(x + 250, y, 84, `<b>${n} soru</b>`, '', 'font-size:16px;line-height:24px;text-align:right');
  D.forEach(([d, s, r]) => { for (let k = 0; k < s; k++, q++) p.c(at(x + 9 + (q % 20) * 16.8, y + 42 + Math.floor(q / 20) * 20, 1, 0, shape(kare(6.2, 6.2), r, 1.7))); });
  if (D.length > 1) { let u = x; D.forEach(([d, s, r]) => { const w = s * 16.8; p.y(u - 6, y + 58, w + 10, `<b>${s}</b> ${d}`, 'c', 'font-size:12.6px;white-space:nowrap'); u += w; }); }
});
p.H(46, 534, 'Hangi test kaç puan eder?', PEN.sky, .42).y(46, 580, 700, 'Dört puan türü var. Her testin puandaki ağırlığı türe göre değişir.');
const X = [250, 378, 506, 634]; ['Türkçe', 'Matematik', 'Fen', 'Sosyal'].forEach((s, i) => p.y(X[i], 612, 116, `<b>${s}</b>`, 'c', 'font-size:16px')); p.y(46, 612, 180, '<b>Puan türü</b>', '', 'font-size:16px').c(line(44, 640, 752, 640, 2.6));
PUAN.forEach(([ad, k, v], i) => { const y = 650 + i * 46, m = Math.max(...v); p.y(46, y + 3, 200, `<b>${ad}</b> <span style="font-size:12.6px;color:#5b648f">${k}</span>`, '', 'font-size:16px'); v.forEach((n, j) => { if (n === m) p.c(swipe(X[j] + 30, y + 3, 56, 22, TEST[j][2], .5)); p.y(X[j], y + 4, 116, n === m ? `<b>%${n}</b>` : `%${n}`, 'c', 'font-size:17px'); }); p.c(line(44, y + 37, 752, y + 37, 1.2, '#aab2d2')); });
p.not(50, 854, 338, 112, NOT1, PEN.pink).not(412, 854, 338, 112, NOT2, PEN.green);
p.y(46, 984, 706, 'Tarihler: ÖSYM 2027 sınav takvimi. Soru sayıları, süre ve ağırlıklar: 2026-MSÜ kılavuzu. 2027 kılavuzu başvuruyla birlikte yayımlanacak, bir değişiklik olursa onu esas al. Zorunlu Din Kültürü dersi almayanlar bu 5 soru yerine 5 felsefe sorusu daha çözer.', '', 'font-size:12.4px;line-height:17px;color:#5b648f');
bitir();

// ---------- 2 ----------
p = new Sayfa(67); p.baslik('Konu haritası', PEN.purple, 330).y(382, 48, 370, 'Bir konuyu çalışıp sorusunu çözdüğünde kutusunu boya.', '', 'font-size:15.4px');
let son = 0;
KONU.forEach((U, i) => { const x = 46 + i * 242; let y = 122; U.forEach(([ad, c, L]) => {
  const n = TEST.flatMap(t => t[3]).find(d => d[0] === ad)[1];
  p.c(swipe(x - 4, y + 4, 222, 24, c, .45)).y(x, y + 5, 150, `<b>${ad}</b>`, '', 'font-size:17px').y(x + 140, y + 6, 74, `${n} soru`, '', 'font-size:13.4px;text-align:right'); y += 37;
  L.forEach(k => { p.c(at(x + 8, y + 10, 1, 0, ink(kare(6.4, 6.4), 1.8, PEN.ink, true))).y(x + 24, y, 200, k, '', `white-space:nowrap;font-size:${k.length > 26 ? 13.4 : 14}px`); y += 21.4; }); y += 11; }); son = Math.max(son, y); console.log(i, y); });
p.not(46, 970, 706, 98, '<b>Bu liste nereden geldi?</b> ÖSYM, MSÜ için ayrı bir konu listesi yayımlamıyor, yalnızca “ortaöğretim düzeyi” diyor. Biz MEB’in 2027 YKS belgesindeki 9 ve 10. sınıf konularını, Türkçede ise 9–12. sınıf dil bilgisi ve anlam konularını aldık. Üst sınıfların tarih ve felsefe konularından da soru gelebilir.', PEN.orange);
bitir();
yaz(path.join(__dirname, '../msu.html'), 'MSÜ Konuları ve Soru Dağılımı 2027', 'MSÜ konuları ve soru dağılımı 2027', pg);
