// Checks the AdMob ids in app.json before a release build; repository variables
// ADMOB_<IOS|ANDROID>_<APP|REWARDED|FULL>_ID override them when set.
const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '..', 'app.json');
const app = JSON.parse(fs.readFileSync(file, 'utf8'));
const APP_ID = /^ca-app-pub-(\d{16})~\d{10}$/;
const UNIT_ID = /^ca-app-pub-(\d{16})\/\d{10}$/;
const fail = text => { console.error(`::error::${text}`); process.exit(1); };

const plugin = app.expo.plugins.find(p => Array.isArray(p) && p[0] === 'react-native-google-mobile-ads')[1];
for (const os of ['ios', 'android']) {
  const units = app.expo.extra.admob[os], env = k => (process.env[`ADMOB_${os.toUpperCase()}_${k}_ID`] || '').trim();
  plugin[`${os}AppId`] = env('APP') || plugin[`${os}AppId`];
  const account = (APP_ID.exec(plugin[`${os}AppId`]) || fail(`the ${os} AdMob app id is not valid`))[1];
  for (const kind of ['rewarded', 'full']) {
    units[kind] = env(kind.toUpperCase()) || units[kind];
    if (!units[kind]) continue;
    // A unit id works only with the app id of the same AdMob account
    if ((UNIT_ID.exec(units[kind]) || fail(`the ${os} ${kind} unit id is not valid`))[1] !== account) fail(`the ${os} app id and ${kind} unit id are from different AdMob accounts`);
  }
  console.log(`${os}: rewarded ${units.rewarded ? 'real' : 'none'}, full ${units.full ? 'real' : 'none'}${units.rewarded || units.full ? '' : ' (test ads)'}`);
}

fs.writeFileSync(file, JSON.stringify(app, null, 2) + '\n');
