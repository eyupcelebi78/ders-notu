// icerik/<ders>/<not>.md + cizim/<not>.js → notlar/<not>.html (A4 sayfalar). Site sayfası ile PDF aynı metinden çıkar.
// Bölümler sayfalara sırayla yerleşir, bölüm ortadan bölünmez. Fosfor, çerçeve ve yıldızlar yerleşimden sonra kalemle çizilir.
const fs = require('fs'), path = require('path');
const K = require('./kalem'), { PEN, ink, swipe, line, blob, seed } = K, { css, ek, fr } = require('./sayfa'), M = require('../../site-kaynak/metin'), { kose } = require('./yardim');
const KOK = path.join(__dirname, '../..'), DIZ = path.join(__dirname, 'cizim');
const adlar = () => fs.readdirSync(DIZ).filter(f => f.endsWith('.js') && f !== 'ortak.js').map(f => f.slice(0, -3));
const svg = ([w, h, ciz], en) => `<svg class="ciz" viewBox="0 0 ${w} ${h}" style="width:${en || w}px" aria-hidden="true">${typeof ciz === 'function' ? ciz() : ciz}</svg>`;
const RENK = [M.FOS.mavi, M.FOS.turuncu, M.FOS.yesil, M.FOS.pembe, M.FOS.sari, M.FOS.mor];
const stil = `.ic{position:absolute;left:44px;top:34px;width:706px}.ic h2{font-size:23px;line-height:34px;margin-bottom:10px}.ic h3{font-size:16.4px;line-height:22px;font-weight:760;margin-bottom:6px}.ic p{margin:0 0 7px}.ic svg.ciz{position:static;display:block;max-width:100%;height:auto;overflow:visible}
.iki{display:grid;gap:26px;align-items:center}.izgara{display:grid;gap:16px 26px}.or{display:flex;gap:14px;align-items:center}.or .ciz{flex:none}.or p{margin:0}.or.ust{display:block}.ust .ciz,.izgara>div>.ciz{margin:2px 0 9px}.kutu{padding:11px 18px;margin:9px 0 4px}.buyuk{font-size:27px;line-height:40px;font-weight:760;margin:6px 0 10px!important}ol,ul{padding-left:20px;margin:0 0 8px}.izgara+p{margin-top:12px}
.mad{display:flex;gap:12px;margin-bottom:9px}.mad>i{flex:none;width:24px;height:22px;text-align:center;font-style:normal;font-weight:760}.soru{padding-bottom:33px}.ans{transform:rotate(180deg);padding-top:8px}.ic h1{margin-bottom:22px;margin-left:-2px}strong{font-weight:760}svg.art{z-index:0}.ic,.foot{z-index:1}.ciz text{font-family:S}`;

function bloklar(c, md) {
  const ic = s => M.satirIci(s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1'), () => ''), ciz = (g, en) => { if (!c.cizim[g.ad]) throw new Error(`cizim/${c.k}.js içinde yok: ${g.ad}`); return svg(c.cizim[g.ad], en); };
  const P = s => {
    if (s.startsWith('$ ')) return `<p class="buyuk">${ic(s.slice(2))}</p>`;
    if (s[0] === '>') { const r = s.match(/^>(\w*)/)[1] || 'turuncu'; return `<div class="kutu" data-kutu="${M.KUTU[r]}">${s.split('\n').map(x => ic(x.replace(/^>\w* ?/, ''))).join('<br>')}</div>`; }
    if (/^\d+\. /.test(s)) return `<ol>${s.split('\n').map(x => `<li>${ic(x.replace(/^\d+\. /, ''))}</li>`).join('')}</ol>`;
    if (s.startsWith('- ')) return `<ul>${s.split('\n').map(x => `<li>${ic(x.slice(2))}</li>`).join('')}</ul>`;
    const g = M.gorselOku(s); if (g) return ciz(g, Math.min(+g.en * .8, 700));
    return `<p>${s.split('\n').map(ic).join('<br>')}</p>`;
  };
  const bas = x => `<h2><span data-fos="${x.renk || M.FOS.sari}">${x.ad}</span></h2>`;
  let yan = 0;
  const T = {
    anlatim(x) { const g = M.gorselOku(x.parcalar[0]), en = Math.min(390, +g.en * .8), m = x.parcalar.slice(1).map(P).join(''), s = ciz(g, en); return `${bas(x)}<div class="iki" style="grid-template-columns:${yan++ % 2 ? `1fr ${en}px` : `${en}px 1fr`}">${yan % 2 ? `${s}<div>${m}</div>` : `<div>${m}</div>${s}`}</div>`; },
    ornekler(x) { const o = x.parcalar.map(s => [M.gorselOku(s), s]), g = o.filter(q => q[0]); return `${bas(x)}<div class="izgara" style="grid-template-columns:repeat(${g.length === 3 ? 3 : 2},1fr)">${g.map(([q]) => `<div class="or${g.length === 3 ? ' ust' : ''}">${ciz(q, +q.en * .78)}<p>${ic(q.metin)}</p></div>`).join('')}</div>${o.filter(q => !q[0]).map(q => P(q[1])).join('')}`; },
    kartlar(x) { const k = x.parcalar.indexOf('---'), son = k < 0 ? [] : x.parcalar.slice(k + 1), h = k < 0 ? x.parcalar : x.parcalar.slice(0, k), i = h.findIndex(p => p.startsWith('### ')), kk = M.kartlar(h.slice(i)), n = kk.length === 4 ? 2 : Math.min(3, kk.length);
      return `${bas(x)}${h.slice(0, i).map(P).join('')}<div class="izgara" style="grid-template-columns:repeat(${n},1fr)">${kk.map((q, j) => `<div><h3><span data-fos="${RENK[j % 6]}">${q.ad}</span></h3>${q.ic.map(P).join('')}</div>`).join('')}</div>${son.map(P).join('')}`; },
    karisan: x => `<h2><span data-fos="${M.FOS.kirmizi}">${x.ad}</span></h2>${M.kartlar(x.parcalar).map((q, i) => `<div class="mad"><i data-yildiz="${i}"></i><div><b>${q.ad}.</b> ${q.ic.map(ic).join(' ')}</div></div>`).join('')}`,
    sorular: x => `<h2><span data-fos="${M.FOS.mor}">${x.ad}</span></h2>${M.sorular(x).map(([s], i) => `<div class="mad soru" data-cizgi><i data-no="${i}">${i + 1}</i><div>${ic(s)}</div></div>`).join('')}`,
  };
  const l = c.ad.length, px = l <= 16 ? 66 : l <= 24 ? 52 : l <= 32 ? 42 : 36;
  const o = [`<p class="small" style="margin:0">${c.ust}</p><h1 style="font-size:${px}px;line-height:${Math.round(px * 1.36)}px"><span data-baslik style="color:${c.renk}">${c.ad}</span></h1>`];
  for (const x of md.bolumler) o.push(T[x.tur](x));
  const s = md.bolumler.find(x => x.tur === 'sorular');
  o.push(`<div class="ans" data-ust><b>Cevaplar</b> ${M.sorular(s).map(([, a], i) => `${i + 1}. ${ic(a)}`).join(' ')}</div>`);
  return o;
}

async function kur(k, p) {
  const c = { k, ...require(path.join(DIZ, k + '.js')) }; seed(c.tohum || 7);
  const md = M.oku(path.join(KOK, 'icerik', c.not + '.md')), b = bloklar(c, md);
  const sayfa = govde => `<!doctype html><html lang="tr"><head><meta charset="utf-8"><title>${md.bilgi.baslik}</title><style>${css}${ek}${stil}</style></head><body>${govde}</body></html>`;
  const dosya = path.join(__dirname, '..', k + '.html');
  fs.writeFileSync(dosya, sayfa(`<section><div class="ic">${b.map(x => `<div class="blok" style="display:flow-root">${x}</div>`).join('')}</div></section>`));
  await p.setViewportSize({ width: 794, height: 1123 }); await p.goto('file://' + dosya); await p.evaluate(() => document.fonts.ready);
  const { sayfalar, bos, gr } = await p.evaluate(() => {
    const SON = 1030, ARA = 20, ilk = document.querySelector('.ic'), hepsi = [...ilk.children], bos = [];
    const boy = hepsi.map(e => e.getBoundingClientRect().height), gr = [[]]; let top = 0;
    const n0 = hepsi.length, uc = boy.slice(-3).reduce((a, b) => a + b + ARA, 0) < SON ? 3 : 2; // karışanlar, sorular ve cevaplar birlikte
    // başlık ile ilk bölüm, sorular ile cevaplar aynı sayfada kalır
    hepsi.forEach((e, i) => { const h = i === n0 - uc ? boy.slice(-uc).reduce((a, b) => a + b, 0) + ARA * (uc - 1) : boy[i]; if (top && top + ARA + h > SON && i <= n0 - uc) { gr.push([]); top = 0; } top += (top ? ARA : 0) + boy[i]; gr.at(-1).push(i); });
    const govde = document.body; govde.innerHTML = '';
    gr.forEach((g, n) => {
      const s = document.createElement('section'), d = document.createElement('div'); d.className = 'ic'; s.append(d); govde.append(s);
      const kalan = SON - g.reduce((a, i) => a + boy[i], 0) - ARA * (g.length - 1), son = n === gr.length - 1, ek = Math.min(62, Math.max(0, kalan) / Math.max(1, g.length - (n ? 1 : 2) - (son ? 1 : 0))); bos.push(Math.round(kalan));
      g.forEach((i, j) => { hepsi[i].style.marginTop = j ? ARA + (n === 0 && j === 1 ? -ARA / 2 : ek) + 'px' : 0; d.append(hepsi[i]); });
      if (son) { const e = hepsi.at(-1); e.style.cssText += `position:absolute;left:0;margin:0;width:706px;top:${SON - boy.at(-1)}px`; }
    });
    return { bos, gr, sayfalar: [...document.querySelectorAll('section')].map(s => { const u = s.getBoundingClientRect(), R = e => [...e.getClientRects()].map(q => [q.x - u.x, q.y - u.y, q.width, q.height]), al = ad => [...s.querySelectorAll(`[data-${ad}]`)].map(e => [e.dataset[ad], R(e)]); return Object.fromEntries(['fos', 'kutu', 'yildiz', 'no', 'cizgi', 'baslik', 'ust'].map(a => [a, al(a)])); }) };
  });
  // sayfa görsellerinin açıklaması bölüm adlarından çıkar
  const ad = [k, ...md.bolumler.map(x => x.ad), 'Cevaplar'], md0 = path.join(KOK, 'icerik', c.not + '.md'), t = fs.readFileSync(md0, 'utf8').split('\n').filter(x => !x.startsWith('sayfa: '));
  t.splice(t.findIndex(x => x.startsWith('guncelleme:')), 0, ...gr.map((g, i) => `sayfa: ${c.ad} notu, ${i + 1}. sayfa: ${g.map(j => ad[j]).filter(x => x !== k && x !== 'Cevaplar').join(', ')}`)); fs.writeFileSync(md0, t.join('\n'));
  const T5 = [PEN.green, PEN.orange, PEN.purple, PEN.teal, PEN.red];
  const cizgi = s => [
    ...s.fos.flatMap(([c, R]) => R.map(([x, y, w, h]) => swipe(x - 5, y + h * .2, w + 10, h * .72, c, .92))),
    ...s.kutu.map(([c, [[x, y, w, h]]]) => ink(kose([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], true), 2.6, c, true)),
    ...s.yildiz.map(([i, [[x, y]]]) => [0, 60, 120].map(d => { const z = d * Math.PI / 180, X = Math.cos(z) * 9, Y = Math.sin(z) * 9; return line(x + 12 - X, y + 10 - Y, x + 12 + X, y + 10 + Y, 3.6, T5[i % 5], .6); }).join('')),
    ...s.no.map(([i, [[x, y]]]) => ink(blob(x + 12, y + 10, 12, 12, .05, 9), 2.6, T5[i % 5], true)),
    ...s.cizgi.map(([, [[x, y, w, h]]]) => line(x + 36, y + h - 5, x + w, y + h - 5, 1, '#9aa3c4', .6)),
    ...s.baslik.map(([, [[x, y, w, h]]]) => ink([[x + 6, y + h - 2], [x + w * .35, y + h - 7], [x + w * .7, y + h], [x + w, y + h - 5]], 5, PEN.teal) + ink([[x + 40, y + h + 8], [x + w * .5, y + h + 4], [x + w * .85, y + h + 8]], 3.2, PEN.teal)),
    ...s.ust.map(([, [[x, y, w]]]) => line(x, y - 8, x + w, y - 8, 1.6, PEN.ink, 2)),
  ].join('');
  await p.evaluate(([a, alt]) => document.querySelectorAll('section').forEach((s, i, h) => s.insertAdjacentHTML('afterbegin', `<svg class="art" viewBox="0 0 794 1123" width="794" height="1123" aria-hidden="true">${a[i]}</svg><div class="t foot" style="left:44px;top:1084px;width:706px"><span>${alt}</span><span>${i + 1} / ${h.length}</span></div>`)), [sayfalar.map(cizgi), `${c.ust.split(' · ')[0]} · ${c.ad}`]);
  fs.writeFileSync(dosya, '<!doctype html>' + await p.evaluate(() => document.documentElement.outerHTML));
  console.log(`${k}: ${sayfalar.length} sayfa, boş kalan piksel: ${bos.join(', ')}`);
  return c;
}
module.exports = { adlar, kur, svg, css: css + ek + stil, cizimler: k => { const c = require(path.join(DIZ, k + '.js')); seed(c.tohum || 7); return c.cizim; } };
