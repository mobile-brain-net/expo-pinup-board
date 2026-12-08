import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";

import { renderNoticePage } from "./renderNoticePage";
import type { NoticeStackParams } from "./NoticeStack";
import { theme } from "./theme";
import { useNoticePin } from "./useNoticePin";

export function NoticePageScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<NoticeStackParams, "NoticePage">>();
  const { cards, pinnedCount } = useNoticePin();
  const html = renderNoticePage(cards, pinnedCount);

  return (
    <View style={styles.root}>
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.goBack()}
          style={({ pressed }) => [styles.link, pressed && styles.pressed]}
        >
          <Text style={styles.linkText}>Back</Text>
        </Pressable>
        <Text style={styles.title}>The board</Text>
      </View>
      <WebView
        source={{ html }}
        originWhitelist={["about:blank"]}
        javaScriptEnabled={false}
        domStorageEnabled={false}
        setSupportMultipleWindows={false}
        allowFileAccess={false}
        onShouldStartLoadWithRequest={(request) => request.url === "about:blank"}
        style={styles.page}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: theme.field,
  },
  header: {
    paddingHorizontal: 18,
    paddingBottom: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  title: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "700",
  },
  link: {
    backgroundColor: theme.card,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  linkText: {
    color: theme.mark,
    fontSize: 15,
    fontWeight: "700",
  },
  pressed: {
    opacity: 0.86,
  },
  page: {
    flex: 1,
    backgroundColor: theme.field,
  },
});
