// node store.js -> out/store/<device>_<lang>_<n>.png: App Store screenshots, the real game screen under a caption
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const DEVICES = { iphone: { w: 440, h: 956, dpr: 3, cap: 176, font: 66 }, ipad: { w: 1032, h: 1376, dpr: 2, cap: 236, font: 112 } };
const SHOTS = [
  { scene: 'boss', at: 0.3, bg: '#b3164f', tr: ['8 BİNA,', '8 KOMUTAN'], en: ['8 BUILDINGS,', '8 COMMANDERS'] },
  { scene: 'brawl', at: 0.35, bg: '#2b3a78', tr: ['YUMRUĞUNA', 'GÜVEN'], en: ['TRUST', 'YOUR FISTS'] },
  { scene: 'slow', at: 1.34, bg: '#17564b', tr: ['ZAMANI', 'YAVAŞLAT'], en: ['SLOW', 'TIME DOWN'] },
  { scene: 'toss', at: 0.6, bg: '#8a2f1d', tr: ['NE BULURSAN', 'FIRLAT'], en: ['THROW', 'WHAT YOU FIND'] },
  { scene: 'site', at: 1.6, bg: '#7a4a00', tr: ['KOMBOYU', 'BÜYÜT'], en: ['KEEP', 'THE COMBO UP'] },
  { scene: 'metro', at: 0.7, bg: '#5a2a7a', tr: ['METRODA', 'TEK ELLE'], en: ['ONE HAND', 'ON THE METRO'] },
];
// In the page: play the scene up to its best moment, with the ammo and spare lives a real run has
const storeShot = s => {
  const { api, open, frame } = Stage, { G } = api;
  Stage.size(innerWidth, innerHeight); open(Scenes[s.scene]);
  for (let t = 0; t < s.at; t += 1 / 30) frame(1 / 30);
  const p = G.player; p.weapon.ammo = Math.min(p.weapon.ammo, G.maxAmmo(p.weapon.type)); G.lives = 2; G.updateHotbar(); G.renderer.render(G, 0);
};
const b64 = f => fs.readFileSync(path.join(__dirname, f)).toString('base64');
// The ad stage without its film look: HUD, buttons and screen size stay as on the phone
const stage = fs.readFileSync(path.join(__dirname, 'stage.js'), 'utf8').split('\n')
  .filter(l => !/^\s*R\.drawHUD =/.test(l)).join('\n').replace('window.AD_V = { w, h, s }; ', '');
(async () => {
  const b = await chromium.launch(), out = path.join(__dirname, 'out/store'); fs.mkdirSync(out, { recursive: true });
  const jobs = Object.entries(DEVICES).flatMap(([dev, d]) => ['tr', 'en'].flatMap(lang => SHOTS.map((s, i) => ({ dev, d, lang, s, i }))));
  const one = async ({ dev, d, lang, s, i }) => {
    const c = await b.newContext({ viewport: { width: d.w, height: d.h - d.cap }, deviceScaleFactor: d.dpr, isMobile: true, hasTouch: true, locale: lang === 'tr' ? 'tr-TR' : 'en-US' }), p = await c.newPage();
    p.on('pageerror', e => console.log(dev, lang, i, e.message));
    await p.goto('file://' + path.join(__dirname, 'ad_index.html')); await p.evaluate(l => { window.AD_LANG = l; }, lang);
    await p.addScriptTag({ content: stage }); await p.addScriptTag({ path: path.join(__dirname, 'scenes.js') });
    await p.evaluate(storeShot, s);
    const shot = (await p.screenshot()).toString('base64'); await c.close();
    const c2 = await b.newContext({ viewport: { width: d.w, height: d.h }, deviceScaleFactor: d.dpr }), q = await c2.newPage();
    await q.setContent(`<style>@font-face{font-family:J;src:url(data:font/woff2;base64,${b64('fonts/jersey-10-latin-400-normal.woff2')});unicode-range:U+0000-00FF,U+0131}@font-face{font-family:J;src:url(data:font/woff2;base64,${b64('fonts/jersey-10-latin-ext-400-normal.woff2')});unicode-range:U+0100-0130,U+0132-02FF}
      body{margin:0;background:${s.bg}}h1{margin:0;height:${d.cap}px;display:flex;flex-direction:column;justify-content:center;text-align:center;font:400 ${d.font}px/0.84 J;color:#fff;text-shadow:0 ${d.font / 16}px 0 rgba(0,0,0,.45)}img{display:block;width:100%}</style><h1>${s[lang].map(l => `<span>${l}</span>`).join('')}</h1><img src="data:image/png;base64,${shot}">`);
    await q.evaluate(() => document.fonts.ready); await q.screenshot({ path: `${out}/${dev}_${lang}_${i + 1}.png` }); await c2.close();
  };
  await Promise.all([1, 2, 3, 4].map(async () => { for (let j; (j = jobs.shift());) await one(j); }));
  await b.close();
})();
