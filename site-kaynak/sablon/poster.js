// Konu haritası: üstte büyük poster, altında konu listesi ve soru dağılımı metin olarak
const { C, LAZY, img, ust, alt, yol, pdfDugme, kunye, adimlar, notSayfasi } = require('./ortak');
const M = require('../metin');

module.exports = (n, site) => {
  const { bilgi: b, ders } = n, ic = s => M.satirIci(s, site.adres), pdf = pdfDugme(n);
  let no = 0;
  const unite = k => {
    const m = k.ad.match(/^(.+?) \{([\w-]+) (\w+)\}$/); if (!m || !M.FOS[m[3]]) throw new Error(`ünite "### Ad {çizim renk}" biçiminde olmalı: ${k.ad}`);
    const konular = k.ic.join('\n').split('\n').map(s => { if (!s.startsWith('- ')) throw new Error(`konu "- " ile başlamalı: ${s}`); return ic(s.slice(2)); });
    return `<li style="display:flex;gap:18px;align-items:flex-start"><span style="flex:0 0 58px;height:58px;display:grid;place-items:center">${img(m[2], '', 'max-height:58px;width:auto', LAZY)}</span><div style="padding-top:10px"><h3 style="margin-bottom:10px"><span class="fos" style="background:${M.FOS[m[3]]}">${++no}. ${m[1]}</span></h3><ul class="konular">${konular.map(x => `<li>${x}</li>`).join('')}</ul></div></li>`;
  };
  // Soru dağılımı: "| Ünite | 2024 | ... | Toplam |". Hücre "2 (konu, konu)" biçimindedir, son satır toplamdır. Telefonda her ünite bir kutu olur
  const tablo = s => {
    const [bas, , ...sat] = s.split('\n').map(r => r.replace(/^\||\|$/g, '').split('|').map(h => h.trim()));
    if (sat.some(r => r.length !== bas.length)) throw new Error('tablo satırlarının sütun sayısı aynı olmalı');
    const hucre = (h, i) => { const m = h.match(/^(\d+)(?: \((.+)\))?$/); if (!m) throw new Error(`tablo hücresi "2 (konu, konu)" biçiminde olmalı: ${h}`); return `<td data-ad="${bas[i + 1]}"><b>${m[1]}</b>${m[2] ? `<span>${ic(m[2])}</span>` : ''}</td>`; };
    const satir = r => `<tr><th scope="row">${ic(r[0])}</th>${r.slice(1).map(hucre).join('')}</tr>`;
    return `<table class="dagilim"><thead><tr>${bas.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${sat.slice(0, -1).map(satir).join('')}</tbody><tfoot>${satir(sat.at(-1))}</tfoot></table>`;
  };
  const bolum = {
    // Üç sütun; son satırda tek ünite kalacaksa iki sütun
    konular: x => `<section aria-labelledby="${x.id}" style="padding-block:clamp(26px,4vw,48px)"><h2 id="${x.id}"><span class="fos" style="background:${x.renk}">${x.ad}</span></h2><ul style="list-style:none;margin:30px 0 0;padding:0;display:grid;gap:36px clamp(24px,4vw,56px);grid-template-columns:repeat(auto-fill,minmax(min(100%,${M.kartlar(x.parcalar).length % 3 === 1 ? 460 : 300}px),1fr))">${M.kartlar(x.parcalar).map(unite).join('')}</ul></section>`,
    adimlar: x => adimlar(x, site),
    dagilim: x => `<section class="b" aria-labelledby="${x.id}" style="background:#fff;padding-block:clamp(36px,5vw,64px)"><h2 id="${x.id}"><span class="fos" style="background:${x.renk}">${x.ad}</span></h2>${x.parcalar.map(s => `<div style="margin-top:20px${s[0] === '>' ? ';max-width:680px' : ''}">${s[0] === '|' ? tablo(s) : M.parca(s, site.adres)}</div>`).join('')}</section>`,
  };
  for (const x of n.bolumler) if (!bolum[x.tur]) throw new Error(`posterde kullanılamayan bölüm: ${x.ad}`);
  const sec = t => n.bolumler.filter(x => x.tur === t).map(bolum[t]).join('\n');
  return notSayfasi(n, { tur: 'Konu haritası', html: `
${ust(site, '#fff', ders.zemin)}
<main>
<section class="b" style="background:${ders.zemin};color:#fff;padding-block:6px clamp(36px,5vw,64px)">${yol(b.kisa)}<div class="poster"><div><h1>${b.h1}</h1><p style="font-size:20px;margin:18px 0 26px">${b.giris}</p>${pdf}</div><div class="kagit">${img(`${b.gorsel}-1`, b.sayfa[0], '', '', '(max-width:860px) 94vw, 640px')}</div></div></section>
<article class="b kareli" style="padding-block:clamp(20px,3vw,40px)">
${sec('konular')}
</article>
${sec('dagilim')}
${sec('adimlar')}
<section class="b kareli" aria-label="Notun bilgileri" style="padding-block:clamp(32px,4vw,52px)">${pdf}<p style="margin-top:26px;font-size:15px">${b.kaynak}</p>${kunye(n, '8px')}</section>
</main>${alt(site)}` });
};
