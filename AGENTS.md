# Ders notu sitesi

Türkiye'deki öğrenciler için keçeli kalemle yazılmış gibi görünen, ücretsiz PDF ders notları sitesi. Trafik Google aramalarından gelecek. İlk hedef günde 10 tekil ziyaretçi.

Proje sahibi: Eyup. Onunla Türkçe konuş. Sitedeki bütün metin Türkçe.

## Kapsam

İlk sürümde yalnızca notlar ve onları gösteren sayfalar var. Üyelik, yorum, soru çözme, arama ve mobil uygulama ekleme. Bunlar notlar trafik getirirse sonra konuşulacak. Tek istisna YKS sayacı, Eyup 1 Ocak 2027'de istedi.

## Bilinmesi gerekenler

- **Notları öğretmen kontrol etmedi, edecek bir öğretmen de yok.** On altı not da yapay zekâyla hazırlandı. Eyup sitede öğretmen bilgisi istemiyor: öğretmen adı, "öğretmen kontrol etti" ya da "kontrol edildi" yazma. On altı notun bilgileri ve soru cevapları 27 Aralık 2026'da yapay zekâyla yeniden kontrol edildi, dokuzu düzeltildi. Son eklenen dokuz notun konu sınırı 26 Aralık 2026'da tymm.meb.gov.tr'deki ünite sayfalarından alındı, ders kitabıyla karşılaştırılmadı. Yapay zekâ ibaresi yalnızca notun sonundaki satırda durur.
- **"Yazılı Gecesi" notunun 5. ünite kısmı tahmin.** `7-sinif-fen-2-donem-1-yazili-gecesi-notu.pdf` 4. üniteyi (ışığın kırılması) ve 5. ünitenin atom, element, bileşik ve periyodik tablo kısmını kapsıyor. Karışımlar yok. MEB bu yazılının konu ve soru tablosunu 26 Aralık 2026'da henüz yayımlamamıştı. Tablo çıkınca kapsam kontrol edilmeli. O zamana kadar sayfada "yazılının kesin konuları" ya da "MEB tablosuna göre" yazma, konu sınırının okula göre değişebileceğini belirt.
- **Site adı ve adresi:** Keçeli Not, `https://kecelinot.com`. `site-kaynak/sablon/ortak.js` içindeki `AD` ve `KOK`. Canonical, Open Graph, JSON-LD, robots.txt ve sitemap.xml buradan beslenir.
- **Dosya deposu:** PDF ve görseller şimdilik sitenin içinden gelir. Not sayısı 50-100 olunca bir depoya (Supabase Storage düşünülüyor) taşınacak: dosyaları `a/` ve `pdf/` klasörleriyle yükle, `ortak.js` içindeki `DOSYA` sabitine adresini yaz. Not metni her zaman HTML'in içinde kalır, tarayıcıda veritabanından yüklenmez.
- **İletişim e-postası** alt menüde durur, `ortak.js` içindeki `EPOSTA`.
- Yayınlanacak sürümü `npm run yayin` ile üret. `[` ile başlayan yer tutucu ya da `example.com` kalmışsa durur ve yerini söyler.

## Yayın (Railway)

Site https://kecelinot.com adresinde yayında. 27 Aralık 2026'da Google'a açıldı. Kökteki `Dockerfile` ve `Caddyfile`, `site/` klasörünü Railway'deki `ders-notu-deneme` projesinde sunar. DNS kayıtları Vercel'de. `www` asıl adrese yönlenir, `*.up.railway.app` adresi `X-Robots-Tag: noindex` ile Google'a kapalı kalır.

`site/` klasörünü `npm run yayin` ile üretip commit et ve çalışma dalına gönder. 26 Aralık 2026'da push tek başına yükleme başlatmadı: Railway'de `site` servisinin GitHub kaynağını aynı dalla yeniden bağlamak son sürümü yükler. Sonra canlı sayfayı `site/` ile karşılaştır.

## YKS sayacı

`/yks-sayac/` ve ana sayfadaki kalan gün şeridi. **Bütün tarihler tek dosyada: `icerik/yks-tarihleri.json`.** Tarih değişince ya da ÖSYM yeni yılı açıklayınca yalnızca onu değiştir, `guncelleme` gününü yaz, `npm run yayin` çalıştır ve yayınla. Başlık, tablo, takvim ve sayaç oradan gelir.

- Yalnızca ÖSYM'nin açıkladığı tarihi yaz. Açıklanmamış yıl için tahmin yazma.
- `saatlerKesin: false` iken sayfa saatlerin önceki yılın kılavuzundan olduğunu söyler. 2027 kılavuzu çıkınca (başvuru 4 Şubat 2027) saat ve süreleri karşılaştırıp `true` yap.
- Sınav geçince sayaç kendiliğinden sıradaki oturuma geçer, hepsi bitince "2027 YKS bitti" der. Sonra üretimde uyarı çıkar.
- Duvara asmalık takvim PDF'i `notlar/kaynak/sayac.js` ile üretilir (`pdf.js sayac`, sonra `gorsel -- sayac`), tarihleri kendi içindedir. Tarih değişirse onu da yenile. Yeni yılın PDF'i hazır değilse JSON'daki `takvimPdf` satırını sil, bölüm sayfadan kalkar.
- HTML'e kalan gün sayısı yazma, eskir. Sayıyı tarayıcı hesaplar (Türkiye saatiyle).

## Klasörler

| Yol | Ne |
|---|---|
| `site/` | Üretilen site: düz HTML, sunucu kodu yok. Doğrudan yayınlanabilir. |
| `icerik/dersler.json` | Dersler, renkleri, üniteleri ve not listesi. |
| `icerik/ana-sayfa.json` | Ana sayfadaki tanıtımlar. |
| `icerik/<ders>/*.md` | Her not için bir dosya. `_ders.md` dersin toplama sayfasıdır. |
| `site-kaynak/sablon/` | Sayfa şablonları (`ana`, `ders`, `not`, `poster`), ortak parçalar ve `stil.css`. |
| `site-kaynak/metin.js` | İçerik dosyalarını okur, büyüklük renklerini tutar. |
| `site-kaynak/uret.js` | İçeriği şablonla birleştirir, kontrol eder, `site/` klasörünü baştan yazar. |
| `site-kaynak/kucult.js` | Büyük görsellerin telefon için 320 ve 720 piksellik kopyalarını üretir. `gorsel.js` sonunda kendisi çalışır. |
| `site-kaynak/gorsel.js` | Çizimleri notlardan zeminsiz keser, kalemleri çizer. |
| `site-kaynak/a/` | Üretilen görseller (webp). `boyut.json` ölçülerini tutar. |
| `site-kaynak/gorsel-adi.json` | Görselin sitede görünen açıklayıcı dosya adı (Google görselleri için). Yazılmayan görsel kendi adıyla çıkar. |
| `site-kaynak/kok/` | Sitenin kökünde duran dosyalar (logo, favicon, paylaşım görseli). Logonun aslı ve diğer boyları projenin logo setinde. |
| `notlar/pdf/` | On dokuz bitmiş not. |
| `notlar/kaynak/` | Notların kodu. `kalem.js` çizim kiti, `sayfa.js` ve `yardim.js` ortak düzen, `optik.js` ışın ve mercek, `kimya.js` atom ve molekül çizimleri, her not için bir dosya (ilk yedi not). |
| `notlar/kaynak/metinden.js` | `icerik/` metninden PDF üretir: bölümleri A4 sayfalara dizer, fosforu ve çerçeveleri çizer. |
| `notlar/kaynak/cizim/` | Bu notların çizimleri. `ortak.js` tekrar kullanılan parçalar. |

`site/` içindeki HTML'i elle değiştirme, bir sonraki üretimde silinir. `icerik/` ya da `sablon/` içindekini değiştir. Siteyi Next.js, Astro gibi bir yapıya taşırsan `site/` klasörünü görünüş ve SEO için örnek al, sonra bu bölümü güncelle.

## Komutlar

```
npm install
npm run site      # sayfaları üretir
npm run yayin     # aynısı, boş alan kalmışsa durur
npm run onizle    # site/ klasörünü tarayıcıda açar
npm run notlar    # PDF'leri yeniden üretir (Chrome gerekir)
npm run gorsel    # görselleri yeniden keser, önce "notlar" çalışmalı (tek not: npm run gorsel -- tyt-fizik)
```

Chrome bulunamazsa yolunu `CHROME` ortam değişkeniyle ver. Sayfalar arası bağlantılar `/` ile başladığı için HTML'i çift tıklayarak değil `npm run onizle` ile aç.

## Yeni not ekleme

Her konunun kendi adresi olur ama HTML elle yazılmaz. **Metin bir kez yazılır**, hem sayfa hem PDF ondan çıkar:

1. `icerik/<ders>/<adres>.md` dosyasını yaz. `icerik/9-fizik/isi-aktarim-yollari.md` örnektir. `sayfa:` satırlarını yazma, PDF üretilince eklenir.
2. `notlar/kaynak/cizim/<ad>.js` dosyasını yaz: not adresi, PDF adı, başlık, renk ve metinde geçen her çizim (`[en, boy, () => çizim]`).
3. `dersler.json` içine notu `dosya` alanıyla ekle. `ilgili` alanına konuca yakın 2-3 notun adını yaz, 7. sınıf fende başa `2-donem-1-yazili` gelir. Sayfanın sonundaki "İlgili notlar" buradan çıkar. Yeni notu eski notların `ilgili` listesine de ekle. Başka dersin notu `tyt/fizik-konulari`, toplama sayfası `9-fizik` diye yazılır. Metinde konusu geçen kelimeyi de o nota bağla. Üç sayfadan az bağlantı alan sayfada üretim durur.
   Başına `yayin:` (siteye konduğu gün, sonra değişmez) ve `guncelleme:` (içeriğin son değiştiği gün) yaz.
4. `node notlar/kaynak/pdf.js <ad>`, `npm run gorsel -- <ad>`, `npm run site` çalıştır. Metni sonradan değiştirince de bu üçünü çalıştır.
5. PDF sayfalarına ve çizimlere gözle bak: yazı çakışması olmasın. Komut her sayfada boş kalan yeri yazar, 400 pikseli geçerse çizim boyunu ya da bölümleri değiştir.

İlk yedi not elle çizildi, onların PDF'i `notlar/kaynak/` içindeki kendi dosyasından gelir. PDF'i hazır gelen bir not eklemek için:

1. PDF'i `notlar/pdf/` içine koy, çizim gerekiyorsa `gorsel.js` içine kesim ekle.
2. `icerik/<ders>/<adres>.md` dosyasını yaz. `icerik/9-fizik/basinc.md` örnektir.
3. `dersler.json` içinde notun `dosya` alanı bu adla aynı olsun, sonra `npm run site` çalıştır.

Toplama sayfası, ana sayfadaki "yolda" sayıları, menüler, PDF düğmesi, JSON-LD ve site haritası kendiliğinden güncellenir. `menu` alanı olan derste ilk hazır not üst menüye bu adla girer. Yeni derste `yol`, `seviye` ve `uniteler` alanlarını doldurup `_ders.md` ekle. `durum` yazısı yalnızca `_ders.md` olmayan derste görünür.

| Yazım | Sonuç |
|---|---|
| `## Başlık {#kimlik sari}` | Fosforlu başlıklı bölüm. Renkler `metin.js` içindeki `FOS`. |
| `![açıklama](raptiye 430)` | Çizim ve en fazla genişliği. Bölümün ilk satırı olur. |
| `[P]`, `[F]_1`, `{[F]\|[A]}` | Renkli büyüklük, alt indis, kesir (dosyada `\|` değil düz çizgi) |
| `$ [P] = {20 N\|2 m²}` | Büyük formül satırı |
| `> metin`, `>mor metin` | Çerçeveli kutu |
| `**kalın**`, `[yazı](9-fizik/basinc)` | Kalın yazı, başka nota bağlantı |
| `[turuncu:Gelen ışın]` | Çizimdeki renkle eşleşen kelime. Renkler `metin.js` içindeki `YAZI` |
| `{ornekler}`, `{karisan}`, `{sorular}` | Küçük çizimli örnekler (çizimsiz satır altta durur), "en çok karışanlar", `? soru` ve `= cevap` |
| `{kartlar}` | `### ad` ile başlayan yan yana kartlar (not ve `_ders.md`). `---` sonrası altta durur |
| `{adimlar}` | Sarı adım listesi (`_ders.md` ve poster) |
| `{dagilim}` | Yalnızca posterde: soru dağılımı tablosu (`| Ünite | 2018 | ... | Toplam |`, hücreler sayı, toplamlar üretimde kontrol edilir), altında sayım kaynağı ve kutular |
| `{tablo}` | Yalnızca posterde: hücresinde her yazı olabilen düz tablo. `Toplam` ile başlayan son satır kalın olur |
| `### ara başlık`, `![açıklama](ayt-fizik-2 520) altyazı` | Posterin tablo ve konu bölümlerinde ara başlık ve altyazılı resim. `{konular}` içinde yalnızca resim, ilk üniteden önce |
| `{tarihler}` | Yalnızca posterde: `- Sınav: 20 Mart 2027` satırları kutu olur |
| `### Enerji {tyt-simsek sari}` | Yalnızca `{konular}` bölümünde: ünite adı, çizimi, rengi. Çizimsiz de olur: `### Kimya {turuncu}`. Altına `- konu` satırları gelir |

Tek sayfalık konu haritası için dosyanın başına `tur: poster`, `kaynak:` ve `altyazi:` (kapak resminin altındaki yazı) yaz, `icerik/tyt/fizik-konulari.md` örnektir. Posterde soru bölümü gerekmez. Toplama sayfası olmayan derste notlar `dersler.json` içinde `uniteler` yerine doğrudan `notlar` listesine yazılır, ana sayfadaki kalem ilk hazır nota gider.

Sayı ile birimin arasını düz boşlukla yaz, satır sonunda ayrılmamasını üretici sağlar.

## Sayfalar

| Adres | Durum | Hedef arama |
|---|---|---|
| `/` | Hazır | |
| `/9-sinif/fizik/` | Hazır, toplama sayfası | 9 sınıf fizik notları (ayda 1.300) |
| `/9-sinif/fizik/basinc/` | Hazır | 9. sınıf fizik basınç ders notu |
| `/9-sinif/fizik/kaldirma-kuvveti/` | Hazır (Bernoulli ilkesi dahil) | 9. sınıf fizik kaldırma kuvveti ve bernoulli ilkesi ders notu |
| `/tyt/fizik-konulari/` | Hazır, poster. Konu listesi 26 Aralık 2026'da [MEB belgesiyle](https://ttkb.meb.gov.tr/dosyalar/duyurular/ekler/tytaytveydtsinav.pdf) karşılaştırıldı | tyt fizik konuları (ayda 14.800) |
| `/yks-sayac/` | Hazır. Tarihler `icerik/yks-tarihleri.json` içinde | yks kaç gün kaldı (110.000), yks sayaç (60.500), tyt sayaç (2.900) |
| `/ayt/fizik-konulari/` | Hazır, poster ve soru dağılımı | ayt fizik konuları (ayda 12.100) |
| `/msu/konulari/` | Hazır, poster. Sayılar 2026-MSÜ kılavuzundan, 2027 kılavuzu çıkınca (13 Ocak 2027 civarı) karşılaştır | msü konuları, msü soru dağılımı |
| `/9-sinif/biyoloji/hucre-ve-organeller/` | Hazır. Biyolojinin toplama sayfası yok | hücre ve organeller ders notu |
| `/7-sinif/fen-bilimleri/` | Hazır, toplama sayfası. 7 ünitenin adı ve sırası Maarif sitesindeki sayfa başlıklarından | 7. sınıf fen bilimleri konuları (ayda 1.900), 7. sınıf fen bilimleri konu anlatımı (ayda 590) |
| `/7-sinif/fen-bilimleri/isigin-kirilmasi-ve-mercekler/` | Hazır | 7. sınıf fen ışığın kırılması ve mercekler ders notu |
| `/7-sinif/fen-bilimleri/maddenin-dogasina-yolculuk/` | Hazır | 7. sınıf fen maddenin doğasına yolculuk ders notu |
| `/7-sinif/fen-bilimleri/2-donem-1-yazili/` | Hazır, kapsamı kesin değil | 7 sınıf fen bilimleri 2 dönem 1 yazılı (ayda 4.400) |
| `/8-sinif/fen-bilimleri/2-donem-1-yazili/` | Hazır. MEB'in son iki yılki tablolarına göre; bu yılın tablosu çıkınca kontrol et. 8. sınıfın toplama sayfası yok | 8. sınıf fen bilimleri 2. dönem 1. yazılı |
| `/7-sinif/fen-bilimleri/uzay-cagi/` | Hazır | 7. sınıf fen uzay çağı ders notu |
| `/7-sinif/fen-bilimleri/kuvvet-ve-enerji/` | Hazır | 7. sınıf fen kuvvet ve enerji ders notu |
| `/7-sinif/fen-bilimleri/vucudumuzdaki-sistemler/` | Hazır | 7. sınıf vücudumuzdaki sistemler ders notu |
| `/7-sinif/fen-bilimleri/elektriklenme/` | Hazır | 7. sınıf fen elektriklenme ders notu |
| `/7-sinif/fen-bilimleri/surdurulebilir-yasam/` | Hazır | 7. sınıf sürdürülebilir yaşam ders notu |
| `/9-sinif/fizik/fizik-bilimi-ve-kariyer/` | Hazır | 9. sınıf fizik bilimi ve kariyer keşfi ders notu |
| `/9-sinif/fizik/kuvvet-ve-hareket/` | Hazır | 9. sınıf fizik kuvvet ve hareket ders notu |
| `/9-sinif/fizik/isi-sicaklik-hal-degisimi/` | Hazır | 9. sınıf ısı ve sıcaklık ders notu |
| `/9-sinif/fizik/isi-aktarim-yollari/` | Hazır | 9. sınıf ısı aktarım yolları ders notu |

"Yapılacak" yazan adresler öneridir. Hacimler Semrush'ın Türkiye tahminidir (Aralık 2026).

Bu sayfaları yaparken:

- Metni PDF'ten uydurmadan al: `notlar/kaynak/` içinde `hucre.js`, `madde.js`, `gece7.js`. Sayfa görselleri `site-kaynak/a/` içinde hazır (`madde-1.webp`, `gece7-1.webp` gibi). Tek tek çizim gerekiyorsa `gorsel.js` içine kesim koordinatı ekle, Basınç satırı örnektir.
- Basınç sayfasının düzenini izle.
- Not sayıları ve "Hazırlanıyor" yazıları kendiliğinden güncellenir. `_ders.md` içindeki `giris` cümlesini ve biyolojinin `durum` yazısını sayfa yapılınca elle gözden geçir.
- 7. sınıf notları yeni programa göredir. Sayfaya programda olmayan sınır açısı, tam yansıma, görüntü çizimi, katyon ve anyon terimlerini ekleme.

## Tasarım kuralları

Görünüşün kaynağı notların kendisi. Site, keçeli kalemle çalışılmış kareli bir defter gibi durur.

- **Her dersin bir kalemi var.** Fizik mor `#7446b8`, biyoloji yeşil `#23803a`, TYT ve AYT kırmızı `#c92a2a`, 7. sınıf fen turuncu (`#f5862a`; üstüne beyaz yazı gelecekse koyusu `#b85607`). Dersin sayfaları o rengin düz zeminiyle açılır. Ana sayfa ve vurgu bölümleri sarı `#ffd23f`, yazı ve alt menü mürekkep laciverti `#20295c`.
- **Formüllerde renk anlam taşır.** Bir büyüklük bir sayfanın her yerinde aynı renktedir: basınç mor, kuvvet kırmızı, alan mavi, derinlik turkuaz, yoğunluk turuncu, yer çekimi yeşil. Süs için kullanma.
- **Yazı:** başlık ve formüllerde Shantell Sans, gövdede Figtree. İkisi de Türkçe harfleri destekler. Dosyalar `site-kaynak/kok/yazi/` içinde, google/fonts'taki asıllarından küçültüldü (Shantell: BNCE 9, INFM 45, kalınlık 600-800). Yalnızca Latin, Türkçe ve sık kullanılan işaretler var; değiştirirsen dosya adındaki sayıyı artır.
- **Zemin:** okuma bölümleri beyaz kareli kâğıt, bölüm geçişleri düz renk. Renk geçişi (gradient) kullanma.
- **Alt başlıklar** fosforlu kalemle çizilmiş gibi `.fos` sınıfını alır.
- **Çizimler** notlardan gelir. Hazır ikon seti, emoji ve stok fotoğraf ekleme.
- **Cümleler** kısa ve sade olsun, küçük harfle başlayan doğal başlıklar kullan. Hedef okur 13-18 yaşında.
- 360 px genişlikte yatay kaydırma olmamalı. Dokunma alanı en az 44 px, klavye odağı görünür, yazı kontrastı en az 4,5:1.

## Soru dağılımı

Sayılar ÖSYM'nin 2018-2026 kitapçıklarından sayıldı, ünitelere ayırma bizim. Hepsi `notlar/kaynak/dagilim-veri.js` içinde, sayfadaki tablo ve yıl listeleri onunla aynı olmalı. Tablonun altındaki sayım satırını silme, ÖSYM'nin soru metnini siteye koyma. MSÜ'de konu bazında soru sayısı yazma: ÖSYM soruların yalnızca %10'unu açıyor, sayı doğrulanamaz.

## SEO kuralları

Kurallar [claude-seo](https://github.com/AgriciDaniel/claude-seo) kontrol listesine dayanıyor.

- **Notun metni sayfada HTML olarak bulunur.** PDF yalnızca indirme düğmesidir. Metni resim olarak verme.
- Her sınıf ve ders için bir **toplama sayfası** olur, konu notları ona, o da notlara bağlanır. Öğrenci çoğunlukla tek konuyu değil dersin bütün notlarını arıyor.
- Her sayfada tek `h1`, sırayı atlamayan `h2` ve `h3`, kendine ait canonical adres.
- Hacmi bilinmeyen konuya yeni not ekleme, önce Semrush verisini Eyup'tan iste.
- Site adıyla 60 karakteri geçen başlıkta site adını üretici kendisi düşürür.
- Başlık 30-60, açıklama 120-160 karakter. Her sayfanınki farklı olsun, açıklama başlığı tekrarlamasın.
- İki sayfa aynı aramayı hedeflemesin: `/tyt/fizik-konulari/` "konuları ve soru dağılımı", TYT konu anlatımı notu kendi adresinde "konu anlatımı PDF" olur, iki yönlü bağlanırlar.
- Bir sınıfın bir dersinde ikinci not gelince `_ders.md` ile toplama sayfası açılır (5., 6. ve 8. sınıf fen sırada).
- Adresler küçük harfli, tireli, Türkçe karaktersiz.
- JSON-LD: ana sayfada `WebSite`, toplama sayfasında `CollectionPage`, notta `Article` + `LearningResource`, alt sayfalarda `BreadcrumbList`. `FAQPage` ve `HowTo` ekleme, Google artık onlarla zengin sonuç göstermiyor.
- Görsellerde açıklayıcı `alt`, `width` ve `height` bulunur. İlk ekran dışındakiler `loading="lazy"` alır.
- Yeni sayfayı `sitemap.xml` dosyasına ekle (`uret.js` kendisi yapar).
- Çok sayıda ince, kontrolsüz yapay zekâ sayfası açma. Google bunu spam sayabilir.
- Başkasının sorusunu, ÖSYM'nin çıkmış sorularını ve yayınevi içeriğini kopyalama.
- Uydurma ziyaretçi sayacı, yorum, puan ya da "binlerce öğrenci" gibi gerçek olmayan bilgi yazma.

Bilinen uyarı: ana sayfanın metni kısa (yaklaşık 150 kelime). Doldurma cümle ekleme, yeni notlar geldikçe uzasın.

## Notları değiştirirken

- Yeni notlar bu tarzda ayrıca hazırlanıp `notlar/` klasörüne eklenecek. Siteyi geliştirirken not içeriğini değiştirme. Bir hata görürsen Eyup'a söyle.
- PDF'teki yazı gerçek metindir, resme çevirme.
- Notun sayfa metnini değiştirirsen PDF ile aynı bilgiyi verdiğini kontrol et.
