// Toplama sayfası: bir dersin üniteleri ve notları
const { KOK, C, LAZY, img, enFazla, ilgililer, ilgiliMenu, ust, alt, yol, org, kirinti, adimlar, kartlar } = require('./ortak');
const M = require('../metin');

module.exports = (d, site) => {
  const { bilgi: b, bolumler } = d.sayfa, k = M.gorselOku(b.kapak), hazir = d.notlar.filter(n => n.sayfa).map(n => n.sayfa);
  const satir = ({ ad, sayfa: n }) => n
    ? `<li><a href="${n.yol}" style="display:flex;gap:18px;align-items:center;color:${C.ink};text-decoration:none"><span class="kagit" style="flex:0 0 108px">${img(n.bilgi.gorsel + '-1', '', '', LAZY, '108px')}</span><span><span class="el" style="display:block;font-size:26px;font-weight:760;color:#5b32a0;text-decoration:underline;text-underline-offset:5px">${ad}</span>${n.bilgi.sayfa.length} sayfa, cevaplı ${n.sorular.parcalar.length} soru</span></a></li>`
    : `<li style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:2px 16px;padding:10px 0"><span class="el" style="font-size:20px;font-weight:600">${ad}</span><span>Hazırlanıyor</span></li>`;
  const unite = (u, i) => `<section style="padding-block:30px;border-top:3px solid ${C.ink}"><div class="iki" style="align-items:start"><div><h2 style="font-size:clamp(25px,3vw,34px)"><span class="fos" style="background:${M.FOS[u.renk]}">${i + 1}. ünite: ${u.ad}</span></h2><p style="margin-top:12px">${u.konu}</p></div><ul style="list-style:none;margin:0;padding:0;display:grid;gap:12px">${u.notlar.length ? u.notlar.map(satir).join('') : '<li style="padding:10px 0">Bu ünitenin notu henüz yok.</li>'}</ul></div></section>`;
  const bolum = {
    kartlar: x => `<section class="b" aria-labelledby="${x.id}" style="padding-block:clamp(40px,6vw,72px)">${kartlar(x, site)}</section>`,
    adimlar: x => adimlar(x, site),
  };
  const html = `
${ust(site, '#fff', d.zemin)}
<main>
<section class="b" style="background:${d.zemin};color:#fff;padding-block:6px 0;overflow:hidden">${yol(d.ad)}<div class="iki" style="margin-top:14px"><div style="padding-bottom:clamp(8px,4vw,56px)"><h1>${b.h1}</h1><p style="font-size:20px;margin-top:18px">${b.giris}</p></div><div style="height:clamp(270px,30vw,380px)"><div class="kagit" style="width:min(88%,430px);margin:14px auto 0;transform:rotate(3deg)">${img(k.ad, k.alt, '', '', enFazla(430))}</div></div></div></section>
<div class="b kareli" style="padding-block:clamp(36px,5vw,64px)">
${d.uniteler.map(unite).join('\n')}
</div>
${bolumler.map(x => { if (!bolum[x.tur]) throw new Error(`toplama sayfasında kullanılamayan bölüm: ${x.ad}`); return bolum[x.tur](x); }).join('\n')}
${d.ilgili ? `<section class="b kareli" style="padding-block:6px 40px">${ilgiliMenu(ilgililer(d.ilgili, d, site), 'Bunlara da bak', 'h2')}</section>\n` : ''}</main>${alt(site)}`;
  return { yol: d.yol, tur: 'website', baslik: b.baslik, aciklama: b.aciklama, og: b.paylasimGorseli || k.ad, tarih: hazir.map(n => n.bilgi.guncelleme).sort().at(-1), html, sema: [{ '@type': 'CollectionPage', name: d.ad + ' ders notları', url: KOK + d.yol, inLanguage: 'tr', hasPart: hazir.map(n => ({ '@type': 'LearningResource', name: n.bilgi.kisa + ' ders notu', url: KOK + n.yol })) }, kirinti([['Ana sayfa', '/'], [d.ad, d.yol]])] };
};
