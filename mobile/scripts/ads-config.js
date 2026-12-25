// Checks the AdMob ids in app.json before a release build; repository variables override them.
// Reads ADMOB_IOS_APP_ID, ADMOB_IOS_REWARDED_ID, ADMOB_ANDROID_APP_ID and
// ADMOB_ANDROID_REWARDED_ID; any that is missing keeps what app.json has.
const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '..', 'app.json');
const app = JSON.parse(fs.readFileSync(file, 'utf8'));
const env = k => (process.env[k] || '').trim();
const APP_ID = /^ca-app-pub-\d{16}~\d{10}$/;
const UNIT_ID = /^ca-app-pub-\d{16}\/\d{10}$/;

function pick(name, re) {
  const v = env(name);
  if (!v) { console.log(`${name}: not set, keeping app.json`); return null; }
  if (!re.test(v)) { console.error(`::error::${name} does not look like an AdMob id (${re})`); process.exit(1); }
  console.log(`${name}: set`);
  return v;
}

const plugin = app.expo.plugins.find(p => Array.isArray(p) && p[0] === 'react-native-google-mobile-ads');
const units = app.expo.extra.admob;
const set = (o, k, v) => { if (v) o[k] = v; };
set(plugin[1], 'iosAppId', pick('ADMOB_IOS_APP_ID', APP_ID));
set(plugin[1], 'androidAppId', pick('ADMOB_ANDROID_APP_ID', APP_ID));
set(units, 'iosRewarded', pick('ADMOB_IOS_REWARDED_ID', UNIT_ID));
set(units, 'androidRewarded', pick('ADMOB_ANDROID_REWARDED_ID', UNIT_ID));

// A unit id works only with the app id of the same AdMob account, or the SDK rejects every request
const account = id => id.match(/^ca-app-pub-(\d{16})/)[1];
for (const os of ['ios', 'android']) {
  const unit = units[`${os}Rewarded`], id = plugin[1][`${os}AppId`];
  if (unit && account(unit) !== account(id)) { console.error(`::error::the ${os} AdMob app id and rewarded unit id are from different accounts`); process.exit(1); }
  console.log(`${os}: ${unit ? 'real ads' : 'test ads'}`);
}

fs.writeFileSync(file, JSON.stringify(app, null, 2) + '\n');
