// 2018-2026 fizik soruları. Kaynak: ÖSYM temel soru kitapçıkları; konuya ayırma bizim.
const { PEN } = require('./kalem');
const kaynak = s => `Sayım: ÖSYM’nin yayımladığı 2018–2026 temel soru kitapçıkları. Soruları bugünkü konu listesine göre biz ayırdık; iki konuya değen soruyu ağır basan konuya yazdık. ${s}`;
module.exports = {
  AYT: { sinav: 'AYT Fizik', renk: PEN.red, soru: 14, bos: 14, U: [
    ['Kuvvet ve hareket', PEN.red, { 'Vektörler': [23], 'Bağıl hareket': [19, 20, 24, 26], 'Newton’ın hareket yasaları': [18, 20, 20, 22, 22, 23, 25, 26], 'Sabit ivmeli hareket': [23, 24, 25], 'İki boyutta hareket (atışlar)': [19, 20, 21, 25], 'Enerji ve hareket': [20, 21, 25, 26], 'İtme ve çizgisel momentum': [18, 19, 20, 20, 22, 23, 24], 'Tork': [18, 21, 23, 26], 'Denge ve denge şartları': [19], 'Basit makineler': [22, 24] }],
    ['Elektrik ve manyetizma', PEN.sky, { 'Elektriksel kuvvet ve alan': [18, 21], 'Elektriksel potansiyel': [19, 21, 24, 25], 'Düzgün elektrik alan ve sığa': [20, 23, 26], 'Manyetizma ve indüklenme': [18, 19, 20, 21, 22, 23, 24, 25, 26], 'Alternatif akım': [19, 23, 24, 25, 26], 'Transformatörler': [18, 20, 21, 22, 23] }],
    ['Çembersel hareket', PEN.orange, { 'Düzgün çembersel hareket': [18, 18, 19, 20, 21, 22, 23, 24, 26], 'Dönerek öteleme hareketi': [20, 23], 'Açısal momentum': [19, 26], 'Kütle çekim kuvveti': [21, 23, 24, 25], 'Kepler kanunları': [18, 22, 25] }],
    ['Basit harmonik hareket', PEN.green, { 'Yay sarkacı ve basit sarkaç': [18, 19, 20, 21, 22, 23, 24, 25, 26] }],
    ['Dalga mekaniği', PEN.teal, { 'Kırınım, girişim ve Doppler': [20, 21, 22, 23, 24, 25, 26], 'Elektromanyetik dalgalar': [18, 18, 19, 25] }],
    ['Atom ve radyoaktivite', PEN.brown, { 'Atom kavramının gelişimi': [26], 'Büyük patlama, parçacıklar': [22, 25], 'Radyoaktivite': [18, 19, 21, 24] }],
    ['Modern fizik', PEN.purple, { 'Özel görelilik': [22], 'Kuantum fiziğine giriş': [], 'Fotoelektrik olay': [18, 19, 21, 24, 26], 'Compton ve de Broglie': [22] }],
    ['Teknoloji', PEN.pink, { 'Görüntüleme teknolojileri': [19, 22, 25, 26], 'Yarı iletkenler': [], 'Süper iletkenler': [24], 'Nanoteknoloji': [], 'LASER ışınları': [21] }]],
    notlar: ['<b>Hiç boş geçmeyenler:</b> Manyetizma ve indüklenme ile basit harmonik hareketten dokuz yılın hepsinde soru var. 126 sorunun 86’sı ilk üç üniteden.', '<b>2020 ve 2023’e dikkat:</b> O yıllarda 12. sınıfın ikinci dönemi sınava dahil değildi. Son üç ünitenin o yıllarda boş kalması bundan. 2027’de hepsi dahil.'], kaynak: kaynak('2018’in salınan bilye sorusunu merkezcil ivme sorduğu için çembersel harekete saydık.') },
  TYT: { sinav: 'TYT Fizik', renk: PEN.purple, soru: 7, bos: 12, U: [
    ['Fizik bilimine giriş', PEN.purple, { 'Fizik biliminin önemi': [18], 'Fiziğin uygulama alanları': [], 'Fiziksel nicelikler': [20], 'Bilim araştırma merkezleri': [] }],
    ['Madde ve özellikleri', PEN.brown, { 'Kütle, hacim ve özkütle': [19, 22, 24, 26], 'Dayanıklılık': [], 'Yapışma ve birbirini tutma': [21] }],
    ['Hareket ve kuvvet', PEN.red, { 'Hareket': [18, 19, 23, 25, 26], 'Kuvvet': [25], 'Newton’ın hareket yasaları': [20, 21, 22], 'Sürtünme kuvveti': [24] }],
    ['Enerji', PEN.yellow, { 'İş, enerji ve güç': [19], 'Mekanik enerji': [], 'Enerjinin korunumu': [], 'Verim': [], 'Enerji kaynakları': [] }],
    ['Isı ve sıcaklık', PEN.orange, { 'Isı ve sıcaklık': [18, 25], 'Hâl değişimi': [], 'Isıl denge': [24, 26], 'Enerji iletim yolları': [21, 22, 23], 'Genleşme': [19, 20] }],
    ['Elektrostatik', PEN.pink, { 'Elektrik yükleri': [18, 22, 25, 26] }],
    ['Elektrik ve manyetizma', PEN.red, { 'Akım, potansiyel farkı, direnç': [], 'Elektrik devreleri': [19, 20, 21, 23, 23, 24], 'Mıknatıs ve manyetik alan': [], 'Akım ve manyetik alan': [] }],
    ['Basınç ve kaldırma', PEN.sky, { 'Basınç': [21, 22], 'Kaldırma kuvveti': [18, 20, 23, 24, 25, 26] }],
    ['Dalgalar', PEN.teal, { 'Dalgaların temel kavramları': [20], 'Yay dalgası': [21, 24], 'Su dalgası': [22, 25, 26], 'Ses dalgası': [], 'Deprem dalgası': [] }],
    ['Optik', PEN.green, { 'Aydınlanma': [18, 19, 23], 'Gölge': [], 'Yansıma': [], 'Düzlem ayna': [20, 22], 'Küresel aynalar': [23, 26], 'Kırılma': [18, 25], 'Mercekler': [21, 24], 'Prizmalar': [], 'Renk': [19] }]],
    notlar: ['<b>Her yıl var:</b> Hareket ve kuvvet, ısı ve sıcaklık, optik dokuz yılın hepsinde soruldu. Kaldırma kuvveti 2023’ten beri her yıl geliyor.', '<b>Enerjiyi atlama:</b> Dokuz yılda tek soru çıkmış olması 2027’de de çıkmayacağını göstermez. Bu tablo yalnızca geçmişi anlatır.'],
    kaynak: kaynak('2018’in bilimsel bilgi sorusu bugünkü konulara tam oturmuyor, “Fizik biliminin önemi”ne yazdık. 2020’nin ısıtılan şişe sorusunu genleşmeye saydık. 2019’un renk sorusunu ÖSYM iptal etti, yine de tabloda.') } };
