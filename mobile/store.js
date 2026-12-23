// The game's saved data, kept in a file of the app itself. The web view's own storage can be
// dropped by the phone, or lose the last writes when the app is closed; this copy cannot.
import { File, Paths } from 'expo-file-system';

const NAME = 'rosabullets-save.json';

function read(name) {
  try {
    const f = new File(Paths.document, name);
    if (!f.exists) return null;
    const s = JSON.parse(f.textSync());
    return s && s.data && s.stamp ? s : null;
  } catch (e) { return null; }
}

// The last complete copy; the temporary file counts if the app was closed between the two steps
export function loadKept() { return read(NAME) || read(`${NAME}.tmp`); }

export function keep(msg) {
  if (!msg.data || typeof msg.data !== 'object' || !msg.stamp) return;
  try {
    const tmp = new File(Paths.document, `${NAME}.tmp`);
    tmp.writeSync(JSON.stringify({ stamp: msg.stamp, data: msg.data }));
    tmp.moveSync(new File(Paths.document, NAME), { overwrite: true });
  } catch (e) { console.warn('save file', e); }
}

// The page with the kept data in front of its own scripts
export function withKept(html) {
  const s = loadKept();
  if (!s) return html;
  const json = JSON.stringify(s).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
  return html.replace('<head>', () => `<head><script>window.__rbSaved=${json};</script>`);
}
