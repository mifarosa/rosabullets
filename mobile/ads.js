// Rewarded ads for the game running in the WebView.
// Order matters: consent (UMP), then App Tracking Transparency on iOS,
// then SDK initialize, then load. The game is told whether an ad is ready
// and asks for one with {type: 'ad'}; it gets {type: 'adResult', ok} back.
import { Platform } from 'react-native';
import Constants from 'expo-constants';
import { getTrackingPermissionsAsync, requestTrackingPermissionsAsync } from 'expo-tracking-transparency';
import mobileAds, {
  AdEventType,
  AdsConsent,
  AdsConsentPrivacyOptionsRequirementStatus,
  RewardedAd,
  RewardedAdEventType,
  TestIds,
} from 'react-native-google-mobile-ads';

// Real ad unit ids are written into app.json at build time (scripts/ads-config.js);
// Google's test units are used until then, and always in development
function unitId() {
  const ids = (Constants.expoConfig && Constants.expoConfig.extra && Constants.expoConfig.extra.admob) || {};
  const id = Platform.OS === 'ios' ? ids.iosRewarded : ids.androidRewarded;
  return !__DEV__ && id ? id : TestIds.REWARDED;
}

const RETRY = [15, 30, 60, 120, 300];   // seconds between failed loads

export function createAds(send) {
  let ad = null, unsubs = [], loaded = false, showing = false, earned = false;
  let canRequest = false, privacy = false, fails = 0, retryTimer = null, started = false;

  const state = () => send({ type: 'adState', ready: loaded && !showing, privacy });

  function drop() {
    unsubs.forEach(u => u());
    unsubs = [];
    ad = null;
    loaded = false;
  }

  function load() {
    if (!canRequest || ad) return;
    clearTimeout(retryTimer);
    ad = RewardedAd.createForAdRequest(unitId());
    unsubs.push(ad.addAdEventListener(RewardedAdEventType.LOADED, () => { loaded = true; fails = 0; state(); }));
    unsubs.push(ad.addAdEventListener(RewardedAdEventType.EARNED_REWARD, () => { earned = true; }));
    unsubs.push(ad.addAdEventListener(AdEventType.CLOSED, () => finish()));
    unsubs.push(ad.addAdEventListener(AdEventType.ERROR, () => {
      if (showing) { finish(); return; }
      drop();
      state();
      retryTimer = setTimeout(load, RETRY[Math.min(fails++, RETRY.length - 1)] * 1000);
    }));
    ad.load();
  }

  // The ad went away: report whether it paid out and fetch the next one
  function finish() {
    const ok = earned;
    showing = false;
    earned = false;
    drop();
    send({ type: 'adResult', ok });
    state();
    load();
  }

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
    load();
  }

  return {
    start,
    // The game finished loading (or reloaded): repeat the current state
    hello: state,
    show() {
      if (!ad || !loaded || showing) { send({ type: 'adResult', ok: false }); return; }
      showing = true;
      earned = false;
      state();
      ad.show().catch(() => finish());
    },
    async privacyForm() {
      try {
        const info = await AdsConsent.showPrivacyOptionsForm();
        canRequest = !!info.canRequestAds;
      } catch (e) { /* form unavailable */ }
      if (!canRequest) drop(); else load();
      state();
    },
  };
}
