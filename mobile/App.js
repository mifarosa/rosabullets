import { useEffect, useMemo, useRef, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Linking, Share, StyleSheet, View } from 'react-native';
import { WebView } from 'react-native-webview';
import * as Haptics from 'expo-haptics';
import * as ScreenOrientation from 'expo-screen-orientation';
import GAME_HTML from './game-html';
import { createAds } from './ads';
import { keep, withKept } from './store';

// Screen rotation setting from the game: auto, portrait or landscape
const ORIENT = {
  portrait: ScreenOrientation.OrientationLock.PORTRAIT_UP,
  landscape: ScreenOrientation.OrientationLock.LANDSCAPE,
};
function setOrientation(v) {
  const lock = ORIENT[v];
  (lock ? ScreenOrientation.lockAsync(lock) : ScreenOrientation.unlockAsync()).catch(() => {});
}

// Only these pages may be opened from the game (privacy policy)
const OPEN_OK = /^https:\/\/(mifarosa\.github\.io|(www\.)?mifarosa\.com)\//;

// The game posts {type: 'haptic', kind} messages; map them to native feedback
const IMPACT = {
  light: Haptics.ImpactFeedbackStyle.Light,
  medium: Haptics.ImpactFeedbackStyle.Medium,
  heavy: Haptics.ImpactFeedbackStyle.Heavy,
};
function haptic(msg) {
  if (msg.kind === 'success') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
  else if (msg.kind === 'error') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
  else Haptics.impactAsync(IMPACT[msg.kind] || IMPACT.light).catch(() => {});
}

// The whole game is the bundled single-file web build, rendered full screen.
export default function App() {
  const web = useRef(null);
  const ads = useRef(null);
  // A new number loads the page again, with the data saved last
  const [boot, setBoot] = useState(0);
  const source = useMemo(() => ({ html: withKept(GAME_HTML), baseUrl: 'https://localhost/' }), [boot]);
  const reload = () => setBoot(n => n + 1);
  if (!ads.current) {
    // Native -> game: call the page's hook with a JSON message
    ads.current = createAds(msg => {
      if (web.current) web.current.injectJavaScript(`window.__rbNative && window.__rbNative(${JSON.stringify(msg)}); true;`);
    });
  }

  // Ask for consent and load the first ad shortly after start-up, once the menu is on screen
  useEffect(() => {
    const t = setTimeout(() => ads.current.start(), 1500);
    return () => clearTimeout(t);
  }, []);

  function onGameMessage(event) {
    let msg;
    try { msg = JSON.parse(event.nativeEvent.data); } catch (e) { return; }
    if (!msg) return;
    if (msg.type === 'haptic') haptic(msg);
    else if (msg.type === 'keep') keep(msg);
    else if (msg.type === 'hello') ads.current.hello();
    else if (msg.type === 'ad') ads.current.show(!!msg.full);
    else if (msg.type === 'adLoad') ads.current.prepare();
    else if (msg.type === 'adPrivacy') ads.current.privacyForm();
    else if (msg.type === 'openUrl' && OPEN_OK.test(String(msg.url))) Linking.openURL(msg.url).catch(() => {});
    // Result card from the game: the system share sheet
    else if (msg.type === 'orient') setOrientation(String(msg.v));
    else if (msg.type === 'share') Share.share({ message: String(msg.text || '').slice(0, 300) }).catch(() => {});
  }

  return (
    <View style={styles.root}>
      <StatusBar hidden />
      <WebView
        key={boot}
        ref={web}
        style={styles.web}
        source={source}
        originWhitelist={['*']}
        javaScriptEnabled
        domStorageEnabled
        allowsInlineMediaPlayback
        mediaPlaybackRequiresUserAction={false}
        scrollEnabled={false}
        bounces={false}
        overScrollMode="never"
        contentInsetAdjustmentBehavior="never"
        automaticallyAdjustContentInsets={false}
        setSupportMultipleWindows={false}
        allowsBackForwardNavigationGestures={false}
        allowsLinkPreview={false}
        onMessage={onGameMessage}
        // The phone may close the page to free memory while the app is in the background
        onContentProcessDidTerminate={reload}
        onRenderProcessGone={reload}
        // Draw the WebView on the GPU: the canvas game is much smoother on weak Android phones
        androidLayerType="hardware"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#17191b' },
  web: { flex: 1, backgroundColor: '#17191b' },
});
