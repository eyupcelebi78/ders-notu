// Ortak sayfa düzeni: kareli kâğıt, yazı tipi, başlık ve metin yardımcıları
const fs = require('fs'), path = require('path');
const { PEN, ink, swipe } = require('./kalem');
const F = path.join(path.dirname(require.resolve('@fontsource-variable/shantell-sans/package.json')), 'files');
const ff = (n, u) => `@font-face{font-family:S;font-weight:300 800;src:url(file://${F}/shantell-sans-${n}-full-normal.woff2);unicode-range:${u}}`;
const G = 18.9;
const T = (x, y, w, h, c = '', st = '') => `<div class="t ${c}" style="left:${x}px;top:${y}px;width:${w}px;${st}">${h}</div>`;
const css = `${ff('latin', 'U+0000-00FF,U+0131,U+2000-206F,U+2212')}${ff('latin-ext', 'U+0100-0130,U+0132-02BA,U+1E00-1EFF')}
@page{size:210mm 297mm;margin:0}*{box-sizing:border-box;margin:0;padding:0}html{-webkit-print-color-adjust:exact}
body{font:440 14.6px/${G}px S;font-variation-settings:'BNCE' 9,'INFM' 45,'SPAC' 0;color:${PEN.ink};width:794px}
section{position:relative;width:794px;height:1122.5px;overflow:hidden;break-after:page;background:#fff linear-gradient(#dcebf5 .8px,transparent .8px) 0 0/${G}px ${G}px;background-image:linear-gradient(#e3eef6 .8px,transparent .8px),linear-gradient(90deg,#e3eef6 .8px,transparent .8px)}
section:last-child{break-after:auto}svg{position:absolute;inset:0}.t{position:absolute}b{font-weight:760}
h1{white-space:nowrap;font-size:69px;line-height:92px;font-weight:800;letter-spacing:-1px;font-variation-settings:'BNCE' 22,'INFM' 60,'SPAC' 0}
h1.h1b{font-size:47px;line-height:66px}.ve{font-size:.62em;color:${PEN.ink}}.alt{font-size:.5em;color:${PEN.ink};font-weight:560;letter-spacing:0}
h2{font-size:23px;line-height:38px;font-weight:760}h2 small{font-size:16px;font-weight:460;margin-left:16px}
.big{font-size:18px;line-height:28.4px}.small{font-size:14px}.lab{font-size:13.4px;line-height:17px}.lab i{font-style:normal}.lb{line-height:19px}.lb span{font-size:13.2px;line-height:16.5px;display:block;margin-top:2px}
.step{font-size:13.6px}.ans{font-size:12.4px;line-height:17px}.foot{display:flex;justify-content:space-between;font-size:12px;color:#5b648f}
u{text-decoration:underline;text-decoration-color:${PEN.red};text-decoration-thickness:2.2px;text-underline-offset:3px}sub{font-size:.7em;line-height:0}`;

const ek = `.big{font-size:17.4px;line-height:27px}.f{font-size:46px;line-height:60px;font-weight:760;white-space:nowrap}.m{font-size:17px;line-height:30px;white-space:nowrap}
.fr{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.18;margin:0 .15em}.fr>:first-child{border-bottom:.07em solid ${PEN.ink};padding:0 .2em}.c{text-align:center}`;
const fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
module.exports = { T, fr, css, ek, yaz(dosya, baslik, alt, sayfalar) {
  const P = sayfalar.map(([a, t], i) => `<section><svg viewBox="0 0 794 1123" width="794" height="1123" aria-hidden="true">${a}</svg>${t}<div class="t foot" style="left:44px;top:1080px;width:706px"><span>${alt}</span><span>${i + 1} / ${sayfalar.length}</span></div></section>`);
  fs.writeFileSync(dosya, `<!doctype html><html lang="tr"><head><meta charset="utf-8"><title>${baslik}</title><style>${css}${ek}</style></head><body>${P.join('')}</body></html>`);
} };
