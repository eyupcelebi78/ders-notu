// Ana sayfa
const { AD, KOK, C, LAZY, img, enFazla, ust, alt, org } = require('./ortak');
const { serit } = require('./sayac');
const { fr, BUYUKLUK } = require('../metin');
const R = k => `<b style="color:${BUYUKLUK[k]}">${k}</b>`;

module.exports = (ana, site) => {
  const durum = d => {
    if (!d.sayfa) return d.durum;
    const h = d.notlar.filter(n => n.sayfa), y = d.notlar.length - h.length;
    return (h.length === 1 ? `${h[0].ad} notu hazır` : `${h.length} not hazır`) + (y ? `, ${y} not yolda` : '');
  };
  const kalemli = d => { const ilk = d.notlar.find(n => n.sayfa), git = d.sayfa ? d.yol : ilk && ilk.sayfa.yol, i = `<span style="flex:1"><span class="el fos" style="background:${d.fosfor};font-size:clamp(23px,4vw,42px);font-weight:760">${d.ad}</span><span style="display:block;margin-top:6px">${durum(d)}</span></span>${img(d.kalem, '', '', LAZY, '(max-width:1270px) 44vw, 560px')}`; return `<li>${git ? `<a class="kalemli" href="${git}">${i}</a>` : `<div class="kalemli">${i}</div>`}</li>`; };
  const vitrin = (v, i) => {
    const n = site.vitrin[i], sag = i % 2, renk = site.dersler.find(d => d.id === v.ders).zemin;
    const kagit = `<div class="kagit" style="max-width:440px;${sag ? 'justify-self:end;transform:rotate(2deg)' : 'transform:rotate(-2deg)'}">${img(...v.gorsel, '', LAZY, enFazla(440))}</div>`;
    const yazi = `<div><h2 id="${v.id}">${v.ad}</h2><p style="font-size:19px;margin:14px 0 ${n ? '24px' : '0'}">${v.metin}</p>${n ? `<a class="dug" style="background:#fff;color:${C.ink}" href="${n.yol}">${v.dugme || v.ad + ' notunu aç'}</a>` : ''}</div>`;
    return `<section aria-labelledby="${v.id}" style="background:${renk};color:#fff"><div class="b iki" style="padding-block:clamp(44px,6vw,80px)">${sag ? yazi + kagit : kagit + yazi}</div></section>`;
  };
  const g = ana.giris, ilk = site.notlar[g.not];
  const html = `
${ust(site, C.ink, C.sari)}
<main>
<section class="b" style="background:${C.sari};padding-block:clamp(20px,4vw,52px) 0;overflow:hidden"><div class="iki">
<div style="padding-bottom:clamp(4px,4vw,64px)"><h1>Keçeli kalemle çizilmiş ders notları</h1><p style="font-size:20px;margin:20px 0 26px">Bir konu, birkaç renkli sayfa. Sitede oku ya da PDF’i indirip çıktısını al. Ücretsiz, üyelik yok.</p><a class="dug" href="${ilk.yol}">${ilk.bilgi.kisa} notunu aç</a></div>
<div style="position:relative;height:clamp(360px,44vw,540px)"><div class="kagit" style="position:absolute;width:62%;max-width:400px;right:0;top:44px;transform:rotate(6deg)">${img(...g.arka, '', '', '(max-width:760px) 60vw, 400px')}</div><div class="kagit" style="position:absolute;width:64%;max-width:410px;left:0;top:10px;transform:rotate(-4deg)">${img(...g.on, '', '', '(max-width:760px) 60vw, 410px')}</div></div>
</div></section>
${serit(site.yks)}
<section id="dersler" class="b kareli" style="padding-block:clamp(48px,7vw,88px);overflow:hidden"><h2>Hangi dersin kalemi?</h2><ul style="list-style:none;margin:22px 0 0;padding:0">
${site.dersler.map(kalemli).join('\n')}
</ul></section>
${ana.vitrin.map(vitrin).join('\n')}
<section class="b kareli" style="padding-block:clamp(48px,7vw,88px)"><div class="iki"><div class="el" style="font-size:clamp(72px,13vw,150px);font-weight:800;text-align:center">${R('P')} = ${fr(R('F'), R('A'))}</div><div><h2>Renkler süs değil</h2><p style="margin:14px 0 16px">Notta her şeyin tek bir rengi var. Basınç hep mor, kuvvet hep kırmızı, alan hep mavi. Formülde gördüğün rengi çizimde de ararsın, neyin ne olduğunu renkten tanırsın.</p><p>Sayfalar A4 boyutunda. Çıktı alıp defterine yapıştırabilir, boşluklara kendi notunu yazabilirsin.</p></div></div></section>
</main>${alt(site)}`;
  return { yol: '/', tur: 'website', baslik: ana.baslik, aciklama: ana.aciklama, og: ana.paylasimGorseli, tarih: Object.values(site.notlar).map(n => n.bilgi.guncelleme).sort().at(-1), html, sema: [{ '@type': 'WebSite', name: AD, url: KOK + '/', inLanguage: 'tr', publisher: org }] };
};
