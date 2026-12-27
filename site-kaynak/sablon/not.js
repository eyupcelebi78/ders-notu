// Konu notu sayfası
const { C, LAZY, img, enFazla, notAdi, kartlar, ust, alt, yol, pdfDugme, kunye, notSayfasi } = require('./ortak');
const M = require('../metin');

module.exports = (n, site) => {
  const { bilgi: b, ders } = n, P = s => M.parca(s, site.adres), ic = s => M.satirIci(s, site.adres);
  const pdf = pdfDugme(n);
  const bas = x => `<span class="fos" style="background:${x.renk || M.FOS.sari}">${x.ad}</span>`;
  // dersler.json içindeki "ilgili" notlar, yazılmamışsa aynı ünitenin öteki notları
  const kayit = ders.notlar.find(x => x.sayfa === n), komsu = kayit.ilgili ? kayit.ilgili.map(a => { const k = ders.notlar.find(x => x.dosya === a && x !== kayit); if (!k || !k.sayfa) throw new Error(`"ilgili" içinde olmayan not: ${a}`); return k.sayfa; }) : (ders.uniteler || []).filter(u => u.notlar.some(x => x.sayfa === n)).flatMap(u => u.notlar).map(x => x.sayfa).filter(x => x && x !== n);
  let sira = 0;
  const bolum = {
    // Yazı ve çizim yan yana, sırayla sağa ve sola geçer
    anlatim(x) {
      const g = M.gorselOku(x.parcalar[0] || ''); if (!g || !x.id) throw new Error(`"${x.ad}" bölümünde #kimlik ya da ilk satırda çizim yok`);
      const ilk = !sira, sol = sira++ % 2 === 0;
      return `<section class="iki" style="padding-block:clamp(26px,4vw,48px)" aria-labelledby="${x.id}"><div class="${sol ? '' : 'sag'}"><h2 id="${x.id}" style="margin-bottom:16px">${bas(x)}</h2><div style="display:grid;gap:12px">${x.parcalar.slice(1).map(P).join('')}</div></div><div style="display:grid;place-items:center">${img(g.ad, g.alt, `width:min(100%,${g.en}px)`, ilk ? '' : LAZY, enFazla(+g.en))}</div></section>`;
    },
    // Küçük çizim ve yanında kısa yazı. Çizimsiz parçalar altta durur. Son satırda tek örnek kalacaksa iki sütun
    ornekler(x) {
      const o = x.parcalar.map(s => [M.gorselOku(s), s]), g = o.filter(([g]) => g), alt = o.filter(([g]) => !g);
      return `<section aria-labelledby="${x.id}" style="padding-block:clamp(26px,4vw,48px)"><h2 id="${x.id}">${bas(x)}</h2><div class="iki" style="margin-top:22px${g.length > 1 && g.length % 3 === 1 ? ';grid-template-columns:repeat(auto-fit,minmax(min(100%,460px),1fr))' : ''}">${g.map(([g]) => `<div style="display:flex;gap:22px;align-items:center">${img(g.ad, g.alt, `flex:0 0 ${g.en}px;width:${g.en}px`, LAZY)}<p>${ic(g.metin)}</p></div>`).join('')}</div>${alt.map(([, s]) => `<div style="margin-top:28px">${P(s)}</div>`).join('')}</section>`;
    },
    kartlar: x => `<section aria-labelledby="${x.id}" style="padding-block:clamp(26px,4vw,48px)">${kartlar(x, site, bas(x))}</section>`,
    karisan: x => `<section class="b" aria-labelledby="karisan" style="background:${C.sari};padding-block:clamp(40px,6vw,72px)"><h2 id="karisan">${x.ad}</h2><ul class="iki" style="margin:22px 0 0;padding:0;list-style:none;align-items:start;gap:24px 56px;grid-template-columns:repeat(auto-fit,minmax(min(100%,460px),1fr))">${M.kartlar(x.parcalar).map(k => `<li><h3>${k.ad}</h3>${k.ic.map(ic).join('<br>')}</li>`).join('')}</ul></section>`,
  };
  const bul = t => n.bolumler.filter(x => x.tur === t), govde = n.bolumler.filter(x => ['anlatim', 'ornekler', 'kartlar'].includes(x.tur));
  return notSayfasi(n, { tur: 'Ders notu', html: `
${ust(site, '#fff', ders.zemin)}
<main>
<section style="background:${ders.zemin};color:#fff;padding-block:6px 14px;overflow:hidden"><div class="b">${yol(b.kisa, ders.sayfa && `<a href="${ders.yol}" style="color:#fff">${ders.ad}</a><span aria-hidden="true">/</span>`)}<h1 style="margin-top:12px">${b.h1}</h1><div style="display:flex;flex-wrap:wrap;gap:18px 32px;align-items:center;margin:18px 0 26px"><p style="font-size:20px;flex:1 1 380px">${b.giris}</p>${pdf}</div></div>
<div class="b" style="padding-right:0"><ul class="sayfalar" id="sayfalar" tabindex="0" aria-label="Notun sayfaları, yana kaydır" style="list-style:none;margin:0;padding-left:0">${b.sayfa.map((t, i) => `<li><div class="kagit">${img(`${b.gorsel}-${i + 1}`, t, '', i ? LAZY : '', '(max-width:510px) 84vw, 430px')}</div></li>`).join('')}</ul></div></section>
<article class="b kareli" style="padding-block:clamp(20px,3vw,40px)">
${govde.map(x => bolum[x.tur](x)).join('\n')}
</article>
${bul('karisan').map(bolum.karisan).join('')}
<section class="b kareli" aria-labelledby="dene" style="padding-block:clamp(40px,6vw,72px)"><h2 id="dene">${n.sorular.ad}</h2><ol style="list-style:none;margin:14px 0 34px;padding:0;max-width:820px">
${M.sorular(n.sorular).map(([s, c], i) => `<li><details><summary>${i + 1}. ${ic(s)}</summary><p style="padding:0 0 14px">${ic(c)}</p></details></li>`).join('\n')}
</ol><div style="display:flex;flex-wrap:wrap;gap:16px 28px;align-items:center">${pdf}${ders.sayfa ? `<a href="${ders.yol}" style="font-weight:600;min-height:44px;display:inline-flex;align-items:center">${ders.ad} ders notlarının hepsi</a>` : ''}</div>${komsu.length ? `<nav aria-labelledby="ilgili" style="margin-top:34px"><h3 id="ilgili">İlgili notlar</h3><ul style="list-style:none;margin:4px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:0 28px">${komsu.map(k => `<li><a href="${k.yol}" style="font-weight:600;min-height:44px;display:inline-flex;align-items:center">${notAdi(k)}</a></li>`).join('')}</ul></nav>` : ''}${kunye(n)}</section>
</main>${alt(site)}` });
};
