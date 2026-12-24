// node render.js <video> [sheet|audio|full] [tr|en]  -> out/<video>.mp4, or sheets/<video>.jpg with one still per shot
const { chromium } = require('playwright'), fs = require('fs'), { spawn, execFileSync } = require('child_process');
(async () => {
  const [name, sheet, lang = 'tr'] = process.argv.slice(2), dir = __dirname, T = require('./lang'), tag = lang === 'tr' ? name : `${name}_${lang}`; for (const d of ['out', 'sheets']) fs.mkdirSync(`${dir}/${d}`, { recursive: true });
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 800, height: 450 }, locale: T.locale(lang) }); p.on('pageerror', e => console.log(name, e.message)); p.on('console', m => m.type() === 'error' && console.log(name, m.text().slice(0, 300)));
  await p.goto('file://' + dir + '/ad_index.html'); await p.evaluate(l => { window.AD_LANG = l; }, lang); for (const f of ['stage', 'scenes', 'compose', 'videos']) await p.addScriptTag({ content: T.load(f + '.js', lang) });
  const v = await p.evaluate(async n => { await Promise.all([document.fonts.load('40px Jersey', 'ĞŞİabc'), document.fonts.load('40px Jersey', 'abc')]); const V = window.V = Videos[n](), N = Ad.init(V); let t = 0; return { N, fps: V.fps, w: V.w, h: V.h, len: V.len, mids: V.shots.flatMap(s => { const a = t; t += s.dur; return s.dur > 2.5 ? [a + s.dur * 0.3, a + s.dur * 0.85] : [a + s.dur * 0.6]; }) }; }, name);
  if (sheet === 'sheet') {
    const r = await p.evaluate(({ N, fps, w, h, mids }) => { const cols = w > h ? 4 : 8, W = w > h ? 480 : 240, H = W * h / w, c = document.createElement('canvas'); c.width = cols * W; c.height = Math.ceil(mids.length / cols) * H; const g = c.getContext('2d'); let j = 0; for (let i = 0; i < N; i++) { const cv = Ad.frame(i); if (j < mids.length && i / fps >= mids[j]) { g.drawImage(cv, (j % cols) * W, Math.floor(j / cols) * H, W, H); j++; } } return c.toDataURL('image/jpeg', 0.88).split(',')[1]; }, v);
    fs.writeFileSync(`${dir}/sheets/${tag}.jpg`, Buffer.from(r, 'base64')); console.log(name, v.len.toFixed(1), 's'); await b.close(); return;
  }
  if (sheet === 'audio') await p.evaluate(N => { for (let i = 0; i < N; i++) Ad.frame(i); }, v.N); else {   // same run, picture kept from before
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', v.fps, '-i', '-', '-an', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', '-vf', 'scale=out_color_matrix=bt709:out_range=tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', `${dir}/out/${tag}_v.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < v.N; i += 10) { const fr = await p.evaluate(([i, n]) => { const o = []; for (let j = i; j < n; j++) { Ad.frame(j); o.push(Ad.jpg(0.95)); } return o; }, [i, Math.min(v.N, i + 10)]); for (const f of fr) if (!ff.stdin.write(Buffer.from(f, 'base64'))) await new Promise(r => ff.stdin.once('drain', r)); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); }
  const [n, peak] = await p.evaluate(() => Ad.audio()), parts = []; for (let a = 0; a < n; a += 3 << 20) parts.push(Buffer.from(await p.evaluate(([a, z]) => Ad.b64(a, z), [a, Math.min(n, a + (3 << 20))]), 'base64'));
  fs.writeFileSync(`${dir}/out/${tag}.pcm`, Buffer.concat(parts)); await b.close();
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', `${dir}/out/${tag}_v.mp4`, '-f', 's16le', '-ar', '48000', '-ac', '2', '-i', `${dir}/out/${tag}.pcm`, '-c:v', 'copy', '-af', 'acompressor=threshold=-18dB:ratio=3:attack=5:release=80:makeup=4,volume=4dB,alimiter=limit=0.58:level=disabled', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-shortest', `${dir}/out/${tag}.mp4`]);
  console.log(name, v.len.toFixed(1), 's peak', peak.toFixed(2));
})();
