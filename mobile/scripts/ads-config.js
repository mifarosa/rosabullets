// Writes the real AdMob ids into app.json before a release build.
// Reads ADMOB_IOS_APP_ID, ADMOB_IOS_REWARDED_ID, ADMOB_ANDROID_APP_ID and
// ADMOB_ANDROID_REWARDED_ID; any that is missing keeps Google's test id.
const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '..', 'app.json');
const app = JSON.parse(fs.readFileSync(file, 'utf8'));
const env = k => (process.env[k] || '').trim();
const APP_ID = /^ca-app-pub-\d{16}~\d{10}$/;
const UNIT_ID = /^ca-app-pub-\d{16}\/\d{10}$/;

function pick(name, re) {
  const v = env(name);
  if (!v) { console.log(`${name}: not set, using the test id`); return null; }
  if (!re.test(v)) { console.error(`::error::${name} does not look like an AdMob id (${re})`); process.exit(1); }
  console.log(`${name}: set`);
  return v;
}

const plugin = app.expo.plugins.find(p => Array.isArray(p) && p[0] === 'react-native-google-mobile-ads');
const iosApp = pick('ADMOB_IOS_APP_ID', APP_ID);
const androidApp = pick('ADMOB_ANDROID_APP_ID', APP_ID);
if (iosApp) plugin[1].iosAppId = iosApp;
if (androidApp) plugin[1].androidAppId = androidApp;

const admob = app.expo.extra.admob;
admob.iosRewarded = pick('ADMOB_IOS_REWARDED_ID', UNIT_ID) || '';
admob.androidRewarded = pick('ADMOB_ANDROID_REWARDED_ID', UNIT_ID) || '';
// A real unit id needs the matching real app id, or the SDK rejects every request
if (admob.iosRewarded && !iosApp) { console.error('::error::ADMOB_IOS_REWARDED_ID needs ADMOB_IOS_APP_ID'); process.exit(1); }
if (admob.androidRewarded && !androidApp) { console.error('::error::ADMOB_ANDROID_REWARDED_ID needs ADMOB_ANDROID_APP_ID'); process.exit(1); }

fs.writeFileSync(file, JSON.stringify(app, null, 2) + '\n');
