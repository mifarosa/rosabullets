// Builds ad_index.html: the real game with its clock, canvas size and audio clock handed to the ad renderer
const fs = require('fs'), path = require('path');
let s = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('not once: ' + a.slice(0, 60)); s = s.replace(a, () => b); };
rep("  W = VIEW_W * S; H = VIEW_H * S;\n", "  if (window.AD_V) { VIEW_W = AD_V.w; VIEW_H = AD_V.h; S = AD_V.s; }\n  W = VIEW_W * S; H = VIEW_H * S;\n");
rep("requestAnimationFrame(frame);\n})();", "window.AdKit = { MUSIC, FACES, drawFace, outfitPalette, outfitById, SKIES, WALLET, MAPS, SETTINGS, WEAPONS, G: game };\n})();");
const b64 = f => fs.readFileSync(path.join(__dirname, 'fonts', f)).toString('base64');
const face = (fam, f, r) => `@font-face{font-family:'${fam}';src:url(data:font/woff2;base64,${b64(f)}) format('woff2');unicode-range:${r}}`;
const L = 'U+0000-00FF,U+0131,U+2013-2026', X = 'U+0100-0130,U+0132-02FF';
const css = face('Jersey', 'jersey-10-latin-400-normal.woff2', L) + face('Jersey', 'jersey-10-latin-ext-400-normal.woff2', X);
const head = `<style>${css}</style><script>
// Virtual clock, seeded dice, and an offline audio context that follows the virtual clock
window.AD_T = 0; { let r = 7; Math.random = () => { r = (r * 1103515245 + 12345) % 2147483648; return r / 2147483648; }; window.AD_SEED = v => { r = v; }; }
performance.now = () => AD_T * 1000; window.requestAnimationFrame = () => 0; window.confirm = () => true;
window.AudioContext = window.webkitAudioContext = function () { const c = new OfflineAudioContext(2, Math.ceil((window.AD_LEN || 60) * 48000), 48000); Object.defineProperty(c, 'currentTime', { get: () => Math.max(0, AD_T - (window.AD_T0 || 0)) }); return c; };
</script>`;
s = s.replace('<head>', () => '<head>' + head);
fs.writeFileSync(path.join(__dirname, 'ad_index.html'), s);
console.log('ad_index.html', s.length);
