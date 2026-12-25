// Minimal App Store Connect client; the key stays in the environment and is never printed
const crypto = require('crypto');
const b64 = x => Buffer.from(x).toString('base64url');
function token() {
  const now = Math.floor(Date.now() / 1000);
  let k = process.env.ASC_PRIVATE_KEY.replace(/\\n/g, '\n').trim();
  if (!k.includes('BEGIN')) k = /^[A-Za-z0-9+/=\s]+$/.test(k) && Buffer.from(k, 'base64').toString().includes('BEGIN') ? Buffer.from(k, 'base64').toString() : `-----BEGIN PRIVATE KEY-----\n${k.replace(/\s+/g, '').match(/.{1,64}/g).join('\n')}\n-----END PRIVATE KEY-----`;
  else { const m = k.match(/-----BEGIN PRIVATE KEY-----([\s\S]*?)-----END PRIVATE KEY-----/); k = `-----BEGIN PRIVATE KEY-----\n${m[1].replace(/\s+/g, '').match(/.{1,64}/g).join('\n')}\n-----END PRIVATE KEY-----`; }
  const h = b64(JSON.stringify({ alg: 'ES256', kid: process.env.ASC_KEY_ID, typ: 'JWT' })) + '.' + b64(JSON.stringify({ iss: process.env.ASC_ISSUER_ID, iat: now, exp: now + 900, aud: 'appstoreconnect-v1' }));
  return h + '.' + crypto.sign('sha256', Buffer.from(h), { key: k, dsaEncoding: 'ieee-p1363' }).toString('base64url');
}
exports.api = async (method, path, body) => {
  const r = await fetch(path.startsWith('http') ? path : 'https://api.appstoreconnect.apple.com' + path, { method, headers: { authorization: 'Bearer ' + token(), 'content-type': 'application/json' }, body: body && JSON.stringify(body) });
  const t = await r.text(); let j = null; try { j = t ? JSON.parse(t) : null; } catch { j = t.slice(0, 300); }
  if (!r.ok) { const e = new Error(`${method} ${path} ${r.status} ` + JSON.stringify(j && j.errors ? j.errors.map(x => [x.code, x.title, x.detail]) : j).slice(0, 900)); e.status = r.status; throw e; }
  return j;
};
