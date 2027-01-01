// YKS sayacı (/yks-sayac/) ve ana sayfadaki kalan gün şeridi. Bütün tarihler icerik/yks-tarihleri.json içinden gelir.
// Kalan süre ziyaretçinin tarayıcısında hesaplanır. Sayfanın HTML'inde sayı yok, eskimesin diye tarih yazar.
const fs = require('fs'), path = require('path');
const { AD, KOK, C, LAZY, img, enFazla, tarih, ust, alt, yol, org, kirinti } = require('./ortak');
const YOL = '/yks-sayac/', KIRMIZI = '#c92a2a';
const AY = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'], GUN = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
const gunAdi = t => GUN[new Date(t + 'T12:00:00Z').getUTCDay()];
const aralik = ([a, b]) => { const [x, y] = [tarih(a), tarih(b)], [g, ay] = x.split(' '); return y.split(' ')[1] === ay ? `${g}-${y}` : `${g} ${ay} - ${y}`; };
// Türkiye saati bütün yıl UTC+3
const an = o => Date.parse(`${o.tarih}T${o.saat}:00+03:00`);
const veri = y => JSON.stringify({ y: y.yil, o: y.oturumlar.map(o => [o.ad, an(o), an(o) + o.dakika * 6e4]) });

const pdfYolu = y => path.join(__dirname, '../../notlar/pdf', y.takvimPdf);
const kontrol = y => {
  if (y.takvimPdf && (!y.takvimPdf.includes(y.yil) || !fs.existsSync(pdfYolu(y)))) throw new Error(`"takvimPdf" ${y.yil} yılına ait değil ya da notlar/pdf içinde yok. Yeni yılın takvimi hazır değilse satırı sil.`);
  const gunler = [...y.oturumlar.map(o => o.tarih), ...y.basvuru, ...y.gecBasvuru, y.sonuc];
  if (gunler.some(t => !/^\d{4}-\d\d-\d\d$/.test(t) || !t.startsWith(y.yil + '-'))) throw new Error(`bütün tarihler "${y.yil}-AA-GG" biçiminde olmalı`);
  if (y.oturumlar.some((o, i) => !an(o) || !(o.dakika > 0) || (i && an(o) <= an(y.oturumlar[i - 1])))) throw new Error('oturumların tarihi, saati ya da sırası yanlış');
  if (Date.now() > an(y.oturumlar.at(-1))) console.warn(`UYARI: ${y.yil}-YKS geçti. ÖSYM yeni takvimi açıkladıysa icerik/yks-tarihleri.json dosyasını güncelle.`);
};

// Ana sayfadaki şerit: betik çalışmazsa sınav günü okunur
const serit = y => { const o = y.oturumlar[0]; return `<section aria-label="YKS sayacı" style="background:${KIRMIZI};color:#fff"><div class="b" style="padding-block:18px;display:flex;flex-wrap:wrap;gap:12px 32px;align-items:center;justify-content:space-between"><p class="el" id="serit" style="font-size:clamp(25px,4vw,38px);font-weight:760">${y.yil} YKS: ${tarih(o.tarih)}</p><a class="dug" style="background:${C.sari};color:${C.ink}" href="${YOL}">YKS sayacını aç</a></div></section><script>(function(v){var n=Date.now(),s=v.o.filter(function(o){return o[1]>n})[0],e=document.getElementById('serit');if(s){var g=Math.floor((s[1]-n)/864e5);e.textContent=s[0]+'’ye '+(g?g+' gün':'saatler')+' kaldı'}else e.textContent=n<v.o[v.o.length-1][2]?v.y+' YKS sürüyor':v.y+' YKS bitti'})(${veri(y)})</script>`; };

// Okul yılının başından (eylül) sınav ayına kadar duvar takvimi
const takvim = y => {
  const son = y.oturumlar.at(-1).tarih, aylar = [], sinav = {};
  for (const o of y.oturumlar) (sinav[o.tarih] = sinav[o.tarih] || []).push(o.ad);
  for (let a = new Date(Date.UTC(y.yil - 1, 8, 1)); a.toISOString().slice(0, 7) <= son.slice(0, 7); a.setUTCMonth(a.getUTCMonth() + 1)) {
    const Y = a.getUTCFullYear(), m = a.getUTCMonth(), on = a.toISOString().slice(0, 8), bos = (a.getUTCDay() + 6) % 7, kac = new Date(Date.UTC(Y, m + 1, 0)).getUTCDate();
    aylar.push(`<li data-ay="${on.slice(0, 7)}"><h3>${AY[m]} ${Y}</h3><div class="ay" aria-hidden="true">${['P', 'S', 'Ç', 'P', 'C', 'C', 'P'].map(g => `<i>${g}</i>`).join('')}${Array.from({ length: kac }, (_, i) => { const t = on + String(i + 1).padStart(2, '0'); return `<b data-g="${t}"${i ? '' : ` style="grid-column:${bos + 1}"`}${sinav[t] ? ' class="sinav"' : ''}>${i + 1}</b>`; }).join('')}</div></li>`);
  }
  return `<ul class="aylar">${aylar.join('')}</ul>`;
};

// Yazdırılan takvim (notlar/kaynak/sayac.js). "takvimPdf" satırı yoksa bölüm çıkmaz
const yazdir = y => y.takvimPdf ? `<section class="b" aria-labelledby="takvim-pdf" style="background:${C.ink};color:#fff;padding-block:clamp(44px,6vw,80px);overflow:hidden"><div class="iki"><div class="kagit" style="max-width:420px;transform:rotate(-2deg)">${img('sayac-1', `Ocak-Haziran ${y.yil} arası her güne bir kutu düşen renkli YKS geri sayım takvimi`, '', LAZY, enFazla(420))}</div><div><h2 id="takvim-pdf">Duvarına as: YKS geri sayım takvimi PDF</h2><p style="font-size:19px;margin:16px 0 0">1 Ocak’tan sınava kadar her gün için bir kutu var. Her akşam o günün kutusunu boya. Küçük sayı TYT’ye kalan gündür.</p><p style="margin:12px 0 26px">A4 kâğıda yazdır, hedefindeki bölümü ve üniversiteyi alttaki kutuya yaz. Yukarıdaki sayaç saatleri de saydığı için gün içinde takvimden bir gün az gösterebilir.</p><a class="dug" style="background:${C.sari};color:${C.ink}" href="${y.takvimPdf}" download>Takvimi indir (PDF, ${(fs.statSync(pdfYolu(y)).size / 1e6).toFixed(1).replace('.', ',')} MB)</a></div></div></section>` : '';

// Tarayıcıda çalışan kısım
const betik = function (v, KONU) {
  const $ = id => document.getElementById(id), son = v.o[v.o.length - 1], iki = n => String(n).padStart(2, '0');
  const gun = t => new Date(t + 108e5).toISOString().slice(0, 10); // Türkiye'de o anın günü
  let cizilen = '';
  const ciz = n => {
    const bugun = gun(n); if (bugun === cizilen) return; cizilen = bugun;
    document.querySelectorAll('[data-g]').forEach(e => { e.classList.toggle('gecti', e.dataset.g < bugun); e.classList.toggle('bugun', e.dataset.g === bugun); });
    if (n < son[2]) document.querySelectorAll('[data-ay]').forEach(e => { e.hidden = e.dataset.ay < bugun.slice(0, 7); });
  };
  const at = () => {
    const n = Date.now(), s = v.o.find(o => o[1] > n), suren = v.o.find(o => o[1] <= n && n < o[2]);
    ciz(n);
    v.o.forEach(([ad, bas, bit]) => { const k = bas - n, g = Math.floor(k / 864e5), h = Math.floor(k / 36e5) % 24; $('kalan-' + ad).textContent = k > 0 ? (g ? g + ' gün ' : '') + h + ' saat' + (g ? '' : ' ' + Math.floor(k / 6e4) % 60 + ' dakika') : n < bit ? 'Sınav sürüyor' : 'Bitti'; });
    $('suren').textContent = suren && s ? suren[0] + ' şu an sürüyor.' : '';
    $('suren').hidden = !(suren && s);
    $('sayi').hidden = $('saat').hidden = !s;
    $('plan').hidden = true;
    if (!s) { $('kime').textContent = suren ? suren[0] + ' şu an sürüyor. Kolay gelsin!' : v.y + ' YKS bitti. ÖSYM yeni tarihi açıklayınca sayaç yeniden başlar.'; if (!suren) clearInterval(saat); return; }
    const k = s[1] - n, g = Math.floor(k / 864e5), h = Math.floor(k / 36e5) % 24, d = Math.floor(k / 6e4) % 60;
    $('kime').textContent = s[0] + '’ye kalan süre';
    $('buyuk').textContent = g || h; $('birim').textContent = g ? 'gün' : 'saat';
    $('s-saat').textContent = iki(h); $('s-dk').textContent = iki(d); $('s-sn').textContent = iki(Math.floor(k / 1e3) % 60);
    if (s === v.o[0] && g > KONU) { $('plan').hidden = false; $('hafta').textContent = Math.floor(g / 7); $('artan').textContent = g - KONU; }
  };
  const saat = setInterval(at, 1e3); at();
};

const sayfa = (y, site) => {
  const [t] = y.oturumlar, konu = 42, url = KOK + YOL;
  const html = `
<div style="background:${KIRMIZI};color:#fff">${ust(site, '#fff', KIRMIZI)}
<div class="b" style="padding-block:4px clamp(40px,6vw,72px)">${yol('YKS sayaç')}
<div class="iki" style="margin-top:8px"><div><h1>YKS’ye kaç gün kaldı?</h1>
<p id="kime" style="font-size:20px;margin-top:16px">${y.yil} YKS, ${tarih(t.tarih)} ${gunAdi(t.tarih)} günü TYT ile başlıyor.</p>
<div role="timer"><p id="sayi" class="el" hidden><span id="buyuk"></span> <span id="birim"></span></p>
<div id="saat" class="el" hidden><span><b id="s-saat"></b> saat</span><span><b id="s-dk"></b> dakika</span><span><b id="s-sn"></b> saniye</span></div></div>
<p id="suren" style="margin-top:14px;font-weight:600" hidden></p></div>
<ul class="oturum kagit">${y.oturumlar.map(o => `<li><h2>${o.ad}’ye kaç gün kaldı?</h2><p class="el" id="kalan-${o.ad}">${tarih(o.tarih)}</p><p>${tarih(o.tarih)} ${gunAdi(o.tarih)}, ${o.saat.replace(':', '.')}</p></li>`).join('')}</ul></div></div></div>
<main>
<section class="b kareli" aria-labelledby="takvim" style="padding-block:clamp(44px,6vw,80px)"><h2 id="takvim"><span class="fos" style="background:#ffc9c9">Geçen günlerin üstünü çizdik</span></h2><p style="margin-top:16px">Sarı kutu bugün, kırmızı kutular sınav günleri. Takvim her gün kendiliğinden ilerler.</p>${takvim(y)}</section>
${yazdir(y)}
<section class="b" aria-labelledby="calis" style="background:${C.sari};padding-block:clamp(40px,6vw,72px)"><h2 id="calis">Kalan günleri konuya çevir</h2><p id="plan" style="margin-top:16px;font-size:19px" hidden>TYT’ye <b id="hafta"></b> tam hafta var. TYT fizikte ${konu} konu var: bugün başlayıp günde bir konu bitirirsen sınava <b id="artan"></b> gün kala hepsi biter.</p><p style="margin-top:16px">Konu haritasını yazdır, çalıştığın konunun kutusunu boya. Arkasında hangi üniteden kaç soru çıktığı var.</p><div style="display:flex;flex-wrap:wrap;gap:14px;margin-top:24px"><a class="dug" href="${site.adres('tyt/fizik-konulari')}">TYT fizik konuları</a><a class="dug" href="${site.adres('ayt/fizik-konulari')}">AYT fizik konuları</a></div><p style="margin-top:22px">Askerî okul da düşünüyorsan <a href="${site.adres('msu/konulari')}" style="color:${C.ink};font-weight:600">MSÜ konuları</a> ayrı sayfada.</p></section>
<section class="b" aria-labelledby="ne-zaman" style="background:#fff;padding-block:clamp(40px,6vw,72px)"><h2 id="ne-zaman"><span class="fos" style="background:#ffe48a">${y.yil} YKS ne zaman?</span></h2><p style="margin-top:16px">${y.yil} YKS, ${tarih(y.oturumlar[0].tarih)} ${gunAdi(y.oturumlar[0].tarih)} ve ${tarih(y.oturumlar.at(-1).tarih)} ${gunAdi(y.oturumlar.at(-1).tarih)} günü üç oturumda yapılacak.</p>
<table class="duz" style="margin-top:20px"><thead><tr><th scope="col">Oturum</th><th scope="col">Gün</th><th scope="col">Saat</th><th scope="col">Süre</th></tr></thead><tbody>${y.oturumlar.map(o => `<tr><th scope="row">${o.ad}<span style="display:block;font-weight:400;font-size:15px">${o.uzun}</span></th><td>${tarih(o.tarih)} ${gunAdi(o.tarih)}</td><td>${o.saat.replace(':', '.')}</td><td>${o.dakika} dakika</td></tr>`).join('')}</tbody></table>
${y.saatlerKesin ? '' : `<p style="margin-top:16px">Günleri ÖSYM açıkladı. <b>Saatler ve süreler ${y.yil - 1} YKS kılavuzundan</b>, ${y.yil} kılavuzu çıkınca burada güncellenecek.</p>`}
<h3 style="margin-top:36px">Başvuru ve sonuç tarihleri</h3><dl class="tarihler">${[['Başvuru', aralik(y.basvuru)], ['Geç başvuru', aralik(y.gecBasvuru)], ['Sonuçlar', tarih(y.sonuc)]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
<h3 style="margin-top:36px">${y.yil + 1} YKS ne zaman?</h3><p>ÖSYM ${y.yil + 1} tarihini henüz açıklamadı. ${y.yil} takvimini ${tarih(y.takvimAciklandi)} günü duyurmuştu. Yeni tarih açıklanınca bu sayfa güncellenir.</p>
<p style="margin-top:30px;font-size:15px">Kaynak: <a href="https://www.osym.gov.tr/Sayfa/SinavTakvimi">ÖSYM ${y.yil} sınav takvimi</a>. ÖSYM tarihleri değiştirebilir, başvurmadan önce oradan da bak. Son kontrol: ${tarih(y.guncelleme)}.</p></section>
</main>${alt(site)}<script>(${betik.toString()})(${veri(y)},${konu})</script>`;
  const baslik = `YKS Kaç Gün Kaldı? ${y.yil} YKS, TYT ve AYT Sayaç`;
  return { yol: YOL, tur: 'website', baslik, aciklama: `${y.yil} TYT, AYT ve YDT’ye kalan gün, saat ve dakika. ${tarih(t.tarih)} için canlı sayaç, günleri çizen takvim ve ÖSYM başvuru tarihleri tek sayfada.`, og: '/paylasim.png', tarih: y.guncelleme, html, sema: [{ '@type': 'WebPage', name: baslik, url, inLanguage: 'tr', dateModified: y.guncelleme, isPartOf: { '@type': 'WebSite', name: AD, url: KOK + '/' }, publisher: org }, kirinti([['Ana sayfa', '/'], ['YKS sayaç', YOL]])] };
};
module.exports = { YOL, pdfYolu, kontrol, serit, sayfa };
