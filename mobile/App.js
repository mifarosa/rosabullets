import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { WebView } from 'react-native-webview';
import * as Haptics from 'expo-haptics';
import GAME_HTML from './game-html';

// The game posts {type: 'haptic', kind} messages; map them to native feedback
const IMPACT = {
  light: Haptics.ImpactFeedbackStyle.Light,
  medium: Haptics.ImpactFeedbackStyle.Medium,
  heavy: Haptics.ImpactFeedbackStyle.Heavy,
};
function onGameMessage(event) {
  let msg;
  try { msg = JSON.parse(event.nativeEvent.data); } catch (e) { return; }
  if (!msg || msg.type !== 'haptic') return;
  if (msg.kind === 'success') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
  else if (msg.kind === 'error') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
  else Haptics.impactAsync(IMPACT[msg.kind] || IMPACT.light).catch(() => {});
}

// The whole game is the bundled single-file web build, rendered full screen.
export default function App() {
  return (
    <View style={styles.root}>
      <StatusBar hidden />
      <WebView
        style={styles.web}
        source={{ html: GAME_HTML, baseUrl: 'https://localhost/' }}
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
        textInteractionEnabled={false}
        onMessage={onGameMessage}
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
