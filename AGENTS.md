# Ders notu sitesi

Türkiye'deki öğrenciler için keçeli kalemle yazılmış gibi görünen, ücretsiz PDF ders notları sitesi. Trafik Google aramalarından gelecek. İlk hedef günde 10 tekil ziyaretçi.

Proje sahibi: Eyup. Onunla Türkçe konuş. Sitedeki bütün metin Türkçe.

## Kapsam

İlk sürümde yalnızca notlar ve onları gösteren sayfalar var. Üyelik, yorum, soru çözme, arama ve mobil uygulama ekleme. Bunlar notlar trafik getirirse sonra konuşulacak.

## Yayından önce mutlaka

- **Hiçbir notu öğretmen kontrol etmedi.** Yedi not da yapay zekâyla hazırlandı. Fizik notlarını fizik, hücre notunu biyoloji, 7. sınıf notlarını fen bilimleri öğretmeni okumadan siteyi yayına alma. "Öğretmen kontrol etti" gibi bir cümleyi de gerçekten olmadan yazma.
- **"Yazılı Gecesi" notunun 5. ünite kısmı tahmin.** `7-sinif-fen-2-donem-1-yazili-gecesi-notu.pdf` 4. üniteyi (ışığın kırılması) ve 5. ünitenin atom, element, bileşik ve periyodik tablo kısmını kapsıyor. Karışımlar yok. MEB bu yazılının konu ve soru tablosunu 26 Aralık 2026'da henüz yayımlamamıştı. Tablo çıkınca kapsam kontrol edilmeli. O zamana kadar sayfada "yazılının kesin konuları" ya da "MEB tablosuna göre" yazma, konu sınırının okula göre değişebileceğini belirt.
- **Site adı geçici.** "Keçeli Not" bir yer tutucu. Gerçek ad gelince `site-kaynak/uret.js` içindeki `AD` değişir.
- **Adres geçici.** `https://example.com` yerine gerçek alan adını `KOK` sabitine yaz. Canonical, Open Graph, JSON-LD, robots.txt ve sitemap.xml buradan beslenir.
- **Boş alanlar:** alt menüdeki `[E-POSTA ADRESİ]` ve Basınç sayfasındaki `[ÖĞRETMENİN ADI, FİZİK ÖĞRETMENİ]`.
- Yayından önce `[` ile başlayan yer tutucuları ve `example.com` geçen yerleri ara, hiçbiri kalmasın.

## Klasörler

| Yol | Ne |
|---|---|
| `site/` | Üretilen site: düz HTML, sunucu kodu yok. Doğrudan yayınlanabilir. |
| `site-kaynak/uret.js` | Sayfaların kaynağı. `site/` buradan üretilir. |
| `site-kaynak/gorsel.js` | Çizimleri notlardan zeminsiz keser, kalemleri çizer. |
| `site-kaynak/a/` | Üretilen görseller (webp). `boyut.json` ölçülerini tutar. |
| `notlar/pdf/` | Yedi bitmiş not. |
| `notlar/kaynak/` | Notların kodu. `kalem.js` çizim kiti, `sayfa.js` ve `yardim.js` ortak düzen, `optik.js` ışın ve mercek, `kimya.js` atom ve molekül çizimleri, her not için bir dosya. |

`site/` içindeki HTML'i elle değiştirme, bir sonraki üretimde silinir. Kaynağı değiştir. Siteyi Next.js, Astro gibi bir yapıya taşırsan `site/` klasörünü görünüş ve SEO için örnek al, sonra bu bölümü güncelle.

## Komutlar

```
npm install
npm run site      # sayfaları üretir
npm run onizle    # site/ klasörünü tarayıcıda açar
npm run notlar    # PDF'leri yeniden üretir (Chrome gerekir)
npm run gorsel    # görselleri yeniden keser, önce "notlar" çalışmalı
```

Chrome bulunamazsa yolunu `CHROME` ortam değişkeniyle ver. Sayfalar arası bağlantılar `/` ile başladığı için HTML'i çift tıklayarak değil `npm run onizle` ile aç.

## Sayfalar

| Adres | Durum | Hedef arama |
|---|---|---|
| `/` | Hazır | |
| `/9-sinif/fizik/` | Hazır, toplama sayfası | 9 sınıf fizik notları (ayda 1.300) |
| `/9-sinif/fizik/basinc/` | Hazır | 9. sınıf fizik basınç ders notu |
| `/9-sinif/fizik/kaldirma-kuvveti/` | **Yapılacak**, PDF hazır (5 sayfa, Bernoulli ilkesi dahil) | 9. sınıf fizik kaldırma kuvveti ve bernoulli ilkesi ders notu |
| `/tyt/fizik-konulari/` | **Yapılacak**, tek sayfalık poster PDF hazır | tyt fizik konuları (ayda 14.800) |
| `/9-sinif/biyoloji/hucre-ve-organeller/` | **Yapılacak**, PDF hazır | hücre ve organeller ders notu |
| `/7-sinif/fen-bilimleri/` | **Yapılacak**, toplama sayfası | 7. sınıf fen bilimleri konu anlatımı pdf |
| `/7-sinif/fen-bilimleri/isigin-kirilmasi-ve-mercekler/` | **Yapılacak**, PDF hazır | 7. sınıf fen ışığın kırılması ve mercekler ders notu |
| `/7-sinif/fen-bilimleri/maddenin-dogasina-yolculuk/` | **Yapılacak**, PDF hazır | 7. sınıf fen maddenin doğasına yolculuk ders notu |
| `/7-sinif/fen-bilimleri/2-donem-1-yazili/` | **Yapılacak**, PDF hazır, kapsamı kesin değil | 7 sınıf fen bilimleri 2 dönem 1 yazılı (ayda 4.400) |

"Yapılacak" yazan adresler öneridir. Hacimler Semrush'ın Türkiye tahminidir (Aralık 2026).

Bu sayfaları yaparken:

- Metni PDF'ten uydurmadan al: `notlar/kaynak/` içinde `kaldirma.js`, `tyt-fizik.js`, `hucre.js`, `isik.js`, `madde.js`, `gece7.js`. Sayfa görselleri `site-kaynak/a/` içinde hazır (`kaldirma-1.webp`, `isik-1.webp`, `madde-1.webp`, `gece7-1.webp` gibi). Tek tek çizim gerekiyorsa `gorsel.js` içine kesim koordinatı ekle, Basınç satırı örnektir.
- Basınç sayfasının düzenini izle. TYT haritası tek sayfalık posterdir: sayfayı büyük göster, konu listesini altında metin olarak da ver.
- Eski durum yazılarını düzelt. Ana sayfa "5 not yolda", "Tek sayfalık konu haritaları yolda" ve "Yazılı notları yolda" diyor, 9. sınıf fizik sayfası da kaldırma kuvvetini "Hazırlanıyor" gösteriyor. PDF'ler artık hazır, ama yazıyı sayfa yapılınca değiştir.
- 7. sınıf notları yeni programa göredir. Sayfaya programda olmayan sınır açısı, tam yansıma, görüntü çizimi, katyon ve anyon terimlerini ekleme.

## Tasarım kuralları

Görünüşün kaynağı notların kendisi. Site, keçeli kalemle çalışılmış kareli bir defter gibi durur.

- **Her dersin bir kalemi var.** Fizik mor `#7446b8`, biyoloji yeşil `#23803a`, TYT ve AYT kırmızı `#c92a2a`, 7. sınıf fen turuncu (`#f5862a`; üstüne beyaz yazı gelecekse koyusu `#b85607`). Dersin sayfaları o rengin düz zeminiyle açılır. Ana sayfa ve vurgu bölümleri sarı `#ffd23f`, yazı ve alt menü mürekkep laciverti `#20295c`.
- **Formüllerde renk anlam taşır.** Bir büyüklük bir sayfanın her yerinde aynı renktedir: basınç mor, kuvvet kırmızı, alan mavi, derinlik turkuaz, yoğunluk turuncu, yer çekimi yeşil. Süs için kullanma.
- **Yazı:** başlık ve formüllerde Shantell Sans, gövdede Figtree. İkisi de Türkçe harfleri destekler.
- **Zemin:** okuma bölümleri beyaz kareli kâğıt, bölüm geçişleri düz renk. Renk geçişi (gradient) kullanma.
- **Alt başlıklar** fosforlu kalemle çizilmiş gibi `.fos` sınıfını alır.
- **Çizimler** notlardan gelir. Hazır ikon seti, emoji ve stok fotoğraf ekleme.
- **Cümleler** kısa ve sade olsun, küçük harfle başlayan doğal başlıklar kullan. Hedef okur 13-18 yaşında.
- 360 px genişlikte yatay kaydırma olmamalı. Dokunma alanı en az 44 px, klavye odağı görünür, yazı kontrastı en az 4,5:1.

## SEO kuralları

Kurallar [claude-seo](https://github.com/AgriciDaniel/claude-seo) kontrol listesine dayanıyor.

- **Notun metni sayfada HTML olarak bulunur.** PDF yalnızca indirme düğmesidir. Metni resim olarak verme.
- Her sınıf ve ders için bir **toplama sayfası** olur, konu notları ona, o da notlara bağlanır. Öğrenci çoğunlukla tek konuyu değil dersin bütün notlarını arıyor.
- Her sayfada tek `h1`, sırayı atlamayan `h2` ve `h3`, kendine ait canonical adres.
- Başlık 30-60, açıklama 120-160 karakter. Her sayfanınki farklı olsun, açıklama başlığı tekrarlamasın.
- Adresler küçük harfli, tireli, Türkçe karaktersiz.
- JSON-LD: ana sayfada `WebSite`, toplama sayfasında `CollectionPage`, notta `Article` + `LearningResource`, alt sayfalarda `BreadcrumbList`. `FAQPage` ve `HowTo` ekleme, Google artık onlarla zengin sonuç göstermiyor.
- Görsellerde açıklayıcı `alt`, `width` ve `height` bulunur. İlk ekran dışındakiler `loading="lazy"` alır.
- Yeni sayfayı `sitemap.xml` dosyasına ekle (`uret.js` kendisi yapar).
- Çok sayıda ince, kontrolsüz yapay zekâ sayfası açma. Google bunu spam sayabilir.
- Başkasının sorusunu, ÖSYM'nin çıkmış sorularını ve yayınevi içeriğini kopyalama.
- Sayaç, yorum, puan ya da "binlerce öğrenci" gibi gerçek olmayan bilgi yazma.

Bilinen uyarı: ana sayfanın metni kısa (yaklaşık 150 kelime). Doldurma cümle ekleme, yeni notlar geldikçe uzasın.

## Notları değiştirirken

- Yeni notlar bu tarzda ayrıca hazırlanıp `notlar/` klasörüne eklenecek. Siteyi geliştirirken not içeriğini değiştirme. Bir hata görürsen Eyup'a söyle.
- PDF'teki yazı gerçek metindir, resme çevirme.
- Notun sayfa metnini değiştirirsen PDF ile aynı bilgiyi verdiğini kontrol et.
