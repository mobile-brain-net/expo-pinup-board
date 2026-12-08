import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { NoticeBoard } from "./NoticeBoard";
import { pinnedLine } from "./noticeWords";
import type { NoticeStackParams } from "./NoticeStack";
import { theme } from "./theme";
import { useNoticePin } from "./useNoticePin";

export function BoardScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<NoticeStackParams, "Board">>();
  const { pinnedCount, pinNoticeCard, takeNoticeCard } = useNoticePin();

  return (
    <View style={styles.root}>
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <Text style={styles.mark}>P</Text>
        <Text style={styles.title}>Pinup board</Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate("CardList")}
          style={({ pressed }) => [styles.link, pressed && styles.pressed]}
        >
          <Text style={styles.linkText}>Cards</Text>
        </Pressable>
      </View>
      <Text style={styles.count}>{pinnedLine(pinnedCount)}</Text>
      <View style={styles.board}>
        <NoticeBoard pinned={pinnedCount} />
      </View>
      <View style={[styles.actions, { paddingBottom: insets.bottom + 16 }]}>
        <Pressable
          accessibilityRole="button"
          onPress={pinNoticeCard}
          style={({ pressed }) => [styles.pinBtn, pressed && styles.pressed]}
        >
          <Text style={styles.pinLabel}>Pin a card</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={takeNoticeCard}
          style={({ pressed }) => [styles.takeBtn, pressed && styles.pressed]}
        >
          <Text style={styles.takeLabel}>Take the last down</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate("NoticePage")}
          style={({ pressed }) => [styles.pageBtn, pressed && styles.pressed]}
        >
          <Text style={styles.pageLabel}>Open the board</Text>
        </Pressable>
      </View>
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
    paddingBottom: 6,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  mark: {
    color: theme.mark,
    fontSize: 30,
    fontWeight: "800",
    width: 32,
    textAlign: "center",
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
  count: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  board: {
    flex: 1,
    marginHorizontal: 16,
    marginBottom: 12,
  },
  actions: {
    paddingHorizontal: 16,
    paddingTop: 4,
    gap: 10,
  },
  pinBtn: {
    backgroundColor: theme.mark,
    borderRadius: 14,
    minHeight: 52,
    alignItems: "center",
    justifyContent: "center",
  },
  pinLabel: {
    color: theme.onMark,
    fontSize: 17,
    fontWeight: "700",
  },
  takeBtn: {
    backgroundColor: theme.take,
    borderRadius: 14,
    minHeight: 52,
    alignItems: "center",
    justifyContent: "center",
  },
  takeLabel: {
    color: theme.onMark,
    fontSize: 17,
    fontWeight: "700",
  },
  pageBtn: {
    backgroundColor: theme.card,
    borderRadius: 14,
    minHeight: 52,
    alignItems: "center",
    justifyContent: "center",
  },
  pageLabel: {
    color: theme.mark,
    fontSize: 17,
    fontWeight: "700",
  },
  pressed: {
    opacity: 0.86,
  },
});
