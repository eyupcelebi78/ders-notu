// Konu haritası: üstte büyük poster, altında bölümler dosyadaki sırayla metin olarak
const { C, LAZY, img, enFazla, ilgililer, ilgiliMenu, ust, alt, yol, pdfDugme, kunye, adimlar, notSayfasi } = require('./ortak');
const M = require('../metin');

module.exports = (n, site) => {
  if (!n.bilgi.altyazi) throw new Error('"altyazi" eksik');
  const { bilgi: b, ders } = n, ic = s => M.satirIci(s, site.adres), pdf = pdfDugme(n);
  let no = 0;
  const unite = k => {
    const m = k.ad.match(/^(.+?) \{(?:([\w-]+) )?(\w+)\}$/); if (!m || !M.FOS[m[3]]) throw new Error(`ünite "### Ad {çizim renk}" ya da "### Ad {renk}" biçiminde olmalı: ${k.ad}`);
    const konular = k.ic.join('\n').split('\n').map(s => { if (!s.startsWith('- ')) throw new Error(`konu "- " ile başlamalı: ${s}`); return ic(s.slice(2)); });
    return `<li style="display:flex;gap:18px;align-items:flex-start">${m[2] ? `<span style="flex:0 0 58px;height:58px;display:grid;place-items:center">${img(m[2], '', 'max-height:58px;width:auto', LAZY)}</span>` : ''}<div style="padding-top:10px"><h3 style="margin-bottom:10px"><span class="fos" style="background:${M.FOS[m[3]]}">${m[2] ? `${++no}. ` : ''}${m[1]}</span></h3><ul class="konular">${konular.map(x => `<li>${x}</li>`).join('')}</ul></div></li>`;
  };
  const satirlar = s => {
    const [bas, , ...sat] = s.split('\n').map(r => r.replace(/^\||\|$/g, '').split('|').map(h => h.trim()));
    if (sat.some(r => r.length !== bas.length)) throw new Error('tablo satırlarının sütun sayısı aynı olmalı');
    return [bas, sat];
  };
  const tabloBasi = bas => `<thead><tr>${bas.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead>`;
  // Soru dağılımı: "| Ünite | 2018 | ... | Toplam |", hücreler sayı, son satır toplam. Telefonda yana kayar, ünite adı yerinde kalır. Toplamlar tutmazsa durur
  const dagilimTablosu = (s, ad) => {
    const [bas, sat] = satirlar(s), son = sat.at(-1), top = l => l.reduce((a, b) => a + b, 0), S = sat.map(r => r.slice(1).map(Number));
    if (son[0] !== 'Toplam' || S.flat().some(n => !Number.isInteger(n))) throw new Error('dağılım tablosunda hücreler sayı, son satır "Toplam" olmalı');
    S.forEach((r, i) => { if (top(r.slice(0, -1)) !== r.at(-1)) throw new Error(`dağılım tablosunda satır toplamı yanlış: ${sat[i][0]}`); });
    bas.slice(1).forEach((y, i) => { if (top(S.slice(0, -1).map(r => r[i])) !== S.at(-1)[i]) throw new Error(`dağılım tablosunda sütun toplamı yanlış: ${y}`); });
    const satir = (r, i) => `<tr><th scope="row">${ic(r[0])}</th>${S[i].map((n, k) => `<td>${k === S[i].length - 1 || i === S.length - 1 ? n : n ? `<b class="k${Math.min(n, 4)}">${n}</b>` : '<span>0</span>'}</td>`).join('')}</tr>`;
    return `<div class="kaydir" tabindex="0" role="region" aria-label="${ad}, yana kaydır"><table class="dagilim">${tabloBasi(bas)}<tbody>${sat.slice(0, -1).map(satir).join('')}</tbody><tfoot>${satir(son, sat.length - 1)}</tfoot></table></div>`;
  };
  // Düz tablo: hücrede her yazı olur, telefonda da tablo kalır. "Toplam" ile başlayan son satır ayrılır
  const duzTablo = s => {
    const [bas, sat] = satirlar(s), son = sat.at(-1)[0] === 'Toplam' ? [sat.pop()] : [];
    const satir = r => `<tr><th scope="row">${ic(r[0]).replace(/\([^)]+\)/, '<span style="white-space:nowrap">$&</span>')}</th>${r.slice(1).map(h => `<td>${ic(h)}</td>`).join('')}</tr>`;
    return `<table class="duz">${tabloBasi(bas)}<tbody>${sat.map(satir).join('')}</tbody>${son.length ? `<tfoot>${satir(son[0])}</tfoot>` : ''}</table>`;
  };
  // Bölümdeki yazı: "### ara başlık", "![açıklama](görsel 520) altyazı" ya da düz parça
  const yazi = s => {
    if (s.startsWith('### ')) return `<h3 style="margin-top:34px">${ic(s.slice(4))}</h3>`;
    const g = M.gorselOku(s); if (!g) return M.parca(s, site.adres);
    if (!g.en || !g.metin) throw new Error(`görsel "![açıklama](ad genişlik) altyazı" biçiminde olmalı: ${s.slice(0, 60)}`);
    return `<figure style="margin:30px 0 0;max-width:${g.en}px"><div class="kagit">${img(g.ad, g.alt, '', LAZY, enFazla(+g.en))}</div><figcaption style="margin-top:12px;font-size:15px">${ic(g.metin)}</figcaption></figure>`;
  };
  const beyaz = (x, tablo) => `<section class="b" aria-labelledby="${x.id}" style="background:#fff;padding-block:clamp(36px,5vw,64px)"><h2 id="${x.id}"><span class="fos" style="background:${x.renk}">${x.ad}</span></h2>${x.parcalar.map(s => `<div style="margin-top:20px${s[0] === '|' ? '' : ';max-width:680px'}">${s[0] === '|' ? tablo(s, x.ad) : yazi(s)}</div>`).join('')}</section>`;
  const bolum = {
    // Üç sütun; son satırda tek ünite kalacaksa iki sütun
    konular: x => { const i = x.parcalar.findIndex(p => p.startsWith('### ')), U = M.kartlar(x.parcalar.slice(i)); return `<section aria-labelledby="${x.id}" style="padding-block:clamp(26px,4vw,48px)"><h2 id="${x.id}"><span class="fos" style="background:${x.renk}">${x.ad}</span></h2>${x.parcalar.slice(0, i).map(s => `<div style="margin-top:20px;max-width:680px">${yazi(s)}</div>`).join('')}<ul style="list-style:none;margin:30px 0 0;padding:0;display:grid;gap:36px clamp(24px,4vw,56px);grid-template-columns:repeat(auto-fill,minmax(min(100%,${U.length % 3 === 1 ? 460 : 300}px),1fr))">${U.map(unite).join('')}</ul></section>`; },
    adimlar: x => adimlar(x, site),
    dagilim: x => beyaz(x, dagilimTablosu),
    tablo: x => beyaz(x, duzTablo),
    tarihler: x => `<section class="b" aria-labelledby="${x.id}" style="background:#fff;padding-block:clamp(36px,5vw,64px) 0"><h2 id="${x.id}"><span class="fos" style="background:${x.renk}">${x.ad}</span></h2><dl class="tarihler">${x.parcalar[0].split('\n').map(s => { const m = s.match(/^- (.+?): (.+)$/); if (!m) throw new Error(`tarih "- Ad: tarih" biçiminde olmalı: ${s}`); return `<div><dt>${m[1]}</dt><dd>${m[2]}</dd></div>`; }).join('')}</dl></section>`,
  };
  for (const x of n.bolumler) if (!bolum[x.tur]) throw new Error(`posterde kullanılamayan bölüm: ${x.ad}`);
  // Art arda gelen konu bölümleri tek kareli kâğıtta durur
  const govde = n.bolumler.map((x, i, hepsi) => { const konu = j => hepsi[j] && hepsi[j].tur === 'konular', h = bolum[x.tur](x); return !konu(i) ? h : (konu(i - 1) ? '' : '<article class="b kareli" style="padding-block:clamp(20px,3vw,40px)">\n') + h + (konu(i + 1) ? '' : '\n</article>'); }).join('\n');
  return notSayfasi(n, { tur: 'Konu haritası', html: `
${ust(site, '#fff', ders.zemin)}
<main>
<section class="b" style="background:${ders.zemin};color:#fff;padding-block:6px clamp(36px,5vw,64px)">${yol(b.kisa)}<div class="poster"><div><h1>${b.h1}</h1><p style="font-size:20px;margin:18px 0 26px">${b.giris}</p>${pdf}</div><figure style="margin:0"><div class="kagit">${img(`${b.gorsel}-1`, b.sayfa[0], '', '', '(max-width:860px) 94vw, 640px')}</div><figcaption style="margin-top:12px;font-size:15px">${b.altyazi}</figcaption></figure></div></section>
${govde}
<section class="b kareli" aria-label="Notun bilgileri" style="padding-block:clamp(32px,4vw,52px)">${pdf}${ilgiliMenu(ilgililer(ders.notlar.find(x => x.sayfa === n).ilgili || [], ders, site), 'Bunlara da bak', 'h2')}<p style="margin-top:26px;font-size:15px">${b.kaynak}</p>${kunye(n, '8px')}</section>
</main>${alt(site)}` });
};
