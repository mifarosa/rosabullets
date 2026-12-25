// node magaza/push.js -> fills the App Store page (draft) from listing.js and reklam/out/store. Safe to run again.
// It never submits the app for review. Needs ASC_ISSUER_ID, ASC_KEY_ID and ASC_PRIVATE_KEY in the environment.
const fs = require('fs'), path = require('path'), crypto = require('crypto'), { api } = require('./api'), L = require('./listing');
const SHOTS = path.join(__dirname, '../reklam/out/store'), DEVICES = { iphone: 'APP_IPHONE_67', ipad: 'APP_IPAD_PRO_3GEN_129' };
const rel = (type, id) => ({ data: { type, id } });
const patch = (type, id, attributes, relationships) => api('PATCH', `/v1/${type}/${id}`, { data: { type, id, attributes, relationships } });

async function localize(type, parentPath, parentType, parentKey, parentId, fields) {
  const have = (await api('GET', `${parentPath}/${type}`)).data, ids = {};
  for (const [locale, l] of Object.entries(L.locales)) {
    const attributes = fields(l), old = have.find(h => h.attributes.locale === locale);
    if (old) await patch(type, old.id, attributes);
    ids[locale] = old ? old.id : (await api('POST', `/v1/${type}`, { data: { type, attributes: { locale, ...attributes }, relationships: { [parentKey]: rel(parentType, parentId) } } })).data.id;
  }
  return ids;
}

// Same files already there: nothing to do; otherwise the set is replaced
async function screenshots(locId, device, lang) {
  const files = fs.readdirSync(SHOTS).filter(f => f.startsWith(`${device}_${lang}_`)).sort().map(f => ({ f, b: fs.readFileSync(path.join(SHOTS, f)) }));
  const sums = files.map(x => crypto.createHash('md5').update(x.b).digest('hex'));
  if (!files.length) throw new Error(`no screenshots for ${device} ${lang}: run node reklam/store.js`);
  let set = (await api('GET', `/v1/appStoreVersionLocalizations/${locId}/appScreenshotSets`)).data.find(s => s.attributes.screenshotDisplayType === DEVICES[device]);
  if (!set) set = (await api('POST', '/v1/appScreenshotSets', { data: { type: 'appScreenshotSets', attributes: { screenshotDisplayType: DEVICES[device] }, relationships: { appStoreVersionLocalization: rel('appStoreVersionLocalizations', locId) } } })).data;
  const old = (await api('GET', `/v1/appScreenshotSets/${set.id}/appScreenshots`)).data;
  if (old.map(o => o.attributes.sourceFileChecksum).join() === sums.join()) return 'same';
  for (const o of old) await api('DELETE', `/v1/appScreenshots/${o.id}`);
  for (const [i, { f, b }] of files.entries()) {
    const s = (await api('POST', '/v1/appScreenshots', { data: { type: 'appScreenshots', attributes: { fileName: f, fileSize: b.length }, relationships: { appScreenshotSet: rel('appScreenshotSets', set.id) } } })).data;
    for (const o of s.attributes.uploadOperations) {
      const r = await fetch(o.url, { method: o.method, headers: Object.fromEntries(o.requestHeaders.map(h => [h.name, h.value])), body: b.subarray(o.offset, o.offset + o.length) });
      if (!r.ok) throw new Error(`upload ${f} ${r.status}`);
    }
    await patch('appScreenshots', s.id, { uploaded: true, sourceFileChecksum: sums[i] });
  }
  return files.length;
}

(async () => {
  const step = async (name, f) => { try { console.log('OK  ', name, (await f()) ?? ''); } catch (e) { process.exitCode = 1; console.log('FAIL', name, e.message); } };
  const app = (await api('GET', `/v1/apps?filter[bundleId]=${L.bundleId}`)).data[0].id;
  const ver = (await api('GET', `/v1/apps/${app}/appStoreVersions?filter[appVersionState]=PREPARE_FOR_SUBMISSION,DEVELOPER_REJECTED,REJECTED,METADATA_REJECTED`)).data[0];
  const info = (await api('GET', `/v1/apps/${app}/appInfos`)).data.find(i => i.attributes.state !== 'READY_FOR_DISTRIBUTION');
  if (!ver || !info) throw new Error('no editable version');
  await step('version', async () => { await patch('appStoreVersions', ver.id, { versionString: L.version, copyright: L.copyright }); });
  await step('content rights', async () => { await patch('apps', app, { contentRightsDeclaration: 'DOES_NOT_USE_THIRD_PARTY_CONTENT' }); });
  await step('categories', async () => { await patch('appInfos', info.id, undefined, Object.fromEntries(Object.entries(L.categories).map(([k, id]) => [k, rel('appCategories', id)]))); });
  await step('age rating', async () => { await patch('ageRatingDeclarations', info.id, L.age); });
  await step('name and privacy address', async () => { await localize('appInfoLocalizations', `/v1/appInfos/${info.id}`, 'appInfos', 'appInfo', info.id, l => ({ name: 'RosaBullets', subtitle: l.subtitle, privacyPolicyUrl: L.privacy })); });
  let loc = {};
  await step('texts', async () => { loc = await localize('appStoreVersionLocalizations', `/v1/appStoreVersions/${ver.id}`, 'appStoreVersions', 'appStoreVersion', ver.id, l => ({ description: l.description, keywords: l.keywords, promotionalText: l.promotionalText, supportUrl: L.support })); });
  for (const [locale, id] of Object.entries(loc)) for (const d of Object.keys(DEVICES)) await step(`screenshots ${locale} ${d}`, () => screenshots(id, d, L.locales[locale].shots));
  await step('price: free', async () => {
    const pts = (await api('GET', `/v1/apps/${app}/appPricePoints?filter[territory]=USA&limit=5`)).data, free = pts.find(p => +p.attributes.customerPrice === 0);
    await api('POST', '/v1/appPriceSchedules', { data: { type: 'appPriceSchedules', relationships: { app: rel('apps', app), baseTerritory: rel('territories', 'USA'), manualPrices: { data: [{ type: 'appPrices', id: '${p}' }] } } }, included: [{ type: 'appPrices', id: '${p}', attributes: { startDate: null }, relationships: { appPricePoint: rel('appPricePoints', free.id) } }] });
  });
  await step('countries', async () => {
    if (await api('GET', `/v1/apps/${app}/appAvailabilityV2`).catch(e => { if (e.status !== 404) throw e; })) return 'already set';
    const t = (await api('GET', '/v1/territories?limit=200')).data.map(x => x.id);
    await api('POST', '/v2/appAvailabilities', { data: { type: 'appAvailabilities', attributes: { availableInNewTerritories: true }, relationships: { app: rel('apps', app), territoryAvailabilities: { data: t.map(id => ({ type: 'territoryAvailabilities', id: `\${${id}}` })) } } }, included: t.map(id => ({ type: 'territoryAvailabilities', id: `\${${id}}`, attributes: { available: true }, relationships: { territory: rel('territories', id) } })) });
    return t.length;
  });
})().catch(e => { console.log('FAIL', e.message); process.exit(1); });
