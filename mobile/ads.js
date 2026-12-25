// Rewarded and full-screen ads for the game running in the WebView.
// Order matters: consent (UMP), then App Tracking Transparency on iOS,
// then SDK initialize, then load. A rewarded ad is always kept
// ready; a full-screen one is loaded only when the game asks (adLoad), to
// save memory. The game is told which are ready, asks for one with
// {type: 'ad', full}, and gets {type: 'adResult', ok} back.
import { Platform } from 'react-native';
import Constants from 'expo-constants';
import { getTrackingPermissionsAsync, requestTrackingPermissionsAsync } from 'expo-tracking-transparency';
import mobileAds, {
  AdEventType,
  AdsConsent,
  AdsConsentPrivacyOptionsRequirementStatus,
  InterstitialAd,
  RewardedAd,
  RewardedAdEventType,
  TestIds,
} from 'react-native-google-mobile-ads';

const KINDS = {
  rewarded: { Ad: RewardedAd, loaded: RewardedAdEventType.LOADED, test: TestIds.REWARDED },
  full: { Ad: InterstitialAd, loaded: AdEventType.LOADED, test: TestIds.INTERSTITIAL },
};

// Real ad unit ids are in app.json (checked by scripts/ads-config.js). Google's test units are used in
// development and while an app has no real unit at all; a kind that alone has no unit is not shown
function unitId(kind) {
  const all = (Constants.expoConfig && Constants.expoConfig.extra && Constants.expoConfig.extra.admob) || {};
  const ids = all[Platform.OS] || {};
  return __DEV__ || !Object.values(ids).some(Boolean) ? KINDS[kind].test : ids[kind] || null;
}

const RETRY = [15, 30, 60, 120, 300];   // seconds between failed loads

// One ad of a kind: load it, show it, report the end. onDone(ok): the reward was earned, or the full-screen ad was seen
function createSlot(kind, onChange, onDone) {
  const { Ad, loaded: LOADED } = KINDS[kind], id = unitId(kind);
  let ad = null, unsubs = [], loaded = false, showing = false, ok = false, fails = 0, retryTimer = null;

  function drop() {
    clearTimeout(retryTimer);
    unsubs.forEach(u => u());
    unsubs = [];
    ad = null;
    loaded = false;
  }

  function load() {
    if (!id || ad) return;
    clearTimeout(retryTimer);
    ad = Ad.createForAdRequest(id);
    const on = (type, fn) => unsubs.push(ad.addAdEventListener(type, fn));
    on(LOADED, () => { loaded = true; fails = 0; onChange(); });
    on(kind === 'rewarded' ? RewardedAdEventType.EARNED_REWARD : AdEventType.OPENED, () => { ok = true; });
    on(AdEventType.CLOSED, finish);
    on(AdEventType.ERROR, () => {
      if (showing) { finish(); return; }
      drop();
      onChange();
      // The full-screen ad is asked for again at the end of the next run
      if (kind === 'rewarded') retryTimer = setTimeout(load, RETRY[Math.min(fails++, RETRY.length - 1)] * 1000);
    });
    ad.load();
  }

  function finish() {
    if (!showing) return;
    showing = false;
    drop();
    onDone(ok);
  }

  return {
    load, drop,
    ready: () => loaded && !showing,
    showing: () => showing,
    show() {
      showing = true;
      ok = false;
      onChange();
      ad.show().catch(finish);
    },
  };
}

export function createAds(send) {
  let canRequest = false, privacy = false, started = false, live = false;   // live: the SDK is initialized
  const state = () => send({ type: 'adState', ready: rewarded.ready(), full: full.ready(), privacy });
  const done = ok => { send({ type: 'adResult', ok }); state(); };
  const rewarded = createSlot('rewarded', state, ok => { done(ok); rewarded.load(); });
  const full = createSlot('full', state, done);

  async function start() {
    if (started) return;
    started = true;
    try {
      const info = await AdsConsent.gatherConsent();
      canRequest = !!info.canRequestAds;
      privacy = info.privacyOptionsRequirementStatus === AdsConsentPrivacyOptionsRequirementStatus.REQUIRED;
    } catch (e) {
      // No consent message set up in AdMob (or offline): fall back to what the SDK already knows
      try { canRequest = !!(await AdsConsent.getConsentInfo()).canRequestAds; } catch (e2) { canRequest = true; }
    }
    if (Platform.OS === 'ios') {
      try {
        const { status } = await getTrackingPermissionsAsync();
        if (status === 'undetermined') await requestTrackingPermissionsAsync();
      } catch (e) { /* tracking prompt unavailable */ }
    }
    if (!canRequest) { state(); return; }
    try { await mobileAds().initialize(); } catch (e) { /* load still reports errors */ }
    live = true;
    rewarded.load();
  }

  return {
    start,
    // The game finished loading (or reloaded): repeat the current state
    hello: state,
    // The game wants a full-screen ad soon
    prepare() { if (live && canRequest) full.load(); },
    show(wantFull) {
      const slot = wantFull ? full : rewarded;
      if (!slot.ready() || rewarded.showing() || full.showing()) send({ type: 'adResult', ok: false });
      else slot.show();
    },
    async privacyForm() {
      try {
        const info = await AdsConsent.showPrivacyOptionsForm();
        canRequest = !!info.canRequestAds;
      } catch (e) { /* form unavailable */ }
      if (!canRequest) { rewarded.drop(); full.drop(); }
      else if (live) rewarded.load();
      else { started = false; await start(); }
      state();
    },
  };
}
