// node still.js -> out/<name>.png for every still
const { chromium } = require('playwright'), fs = require('fs');
(async () => {
  const lang = process.argv[2] || 'tr', T = require('./lang'), b = await chromium.launch(), names = Object.keys(new Function(fs.readFileSync(__dirname + '/stills.js', 'utf8') + ';return Stills')());
  await Promise.all(names.map(async n => {
    const p = await b.newPage({ viewport: { width: 800, height: 450 }, locale: T.locale(lang) }); p.on('pageerror', e => console.log(n, e.message));
    await p.goto('file://' + __dirname + '/ad_index.html'); await p.evaluate(l => { window.AD_LANG = l; }, lang); for (const f of ['stage', 'scenes', 'compose', 'stills']) await p.addScriptTag({ content: T.load(f + '.js', lang) });
    const r = await p.evaluate(async n => { await Promise.all([document.fonts.load('40px Jersey', 'ĞŞİ'), document.fonts.load('40px Jersey', 'abcı')]); const s = Stills[n], FR = Math.round((s.at || 0) * 30) + 1;
      const sh = { dur: 30, soft: 1, scene: s.scene, phone: !!s.phone, view: s.phone ? { w: s.phone[0], h: s.phone[1], s: s.phone[2] } : { s: s.s, ...(s.vh ? { h: s.vh } : {}) }, draw(k, t, img) { s.draw(k, img); } };
      Ad.init({ w: s.w, h: s.h, fps: 30, shots: [sh] }); for (let i = 0; i < FR; i++) Ad.frame(i); return Ad.png(); }, n);
    fs.mkdirSync(__dirname + '/out', { recursive: true }); fs.writeFileSync(`${__dirname}/out/${n}${lang === 'tr' ? '' : '_' + lang}.png`, Buffer.from(r, 'base64'));
  })); await b.close();
})();
