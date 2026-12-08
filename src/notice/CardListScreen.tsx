import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { pinnedLine } from "./noticeWords";
import type { NoticeStackParams } from "./NoticeStack";
import { theme } from "./theme";
import { useNoticePin, type NoticeCard } from "./useNoticePin";

export function CardListScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NativeStackNavigationProp<NoticeStackParams, "CardList">>();
  const { cards, pinnedCount } = useNoticePin();

  return (
    <View style={styles.root}>
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <Text style={styles.mark}>P</Text>
        <Text style={styles.title}>Cards</Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate("Board")}
          style={({ pressed }) => [styles.link, pressed && styles.pressed]}
        >
          <Text style={styles.linkText}>Board</Text>
        </Pressable>
      </View>
      <Text style={styles.count}>{pinnedLine(pinnedCount)}</Text>
      <FlatList
        data={cards}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: insets.bottom + 20, paddingHorizontal: 16 }}
        renderItem={({ item, index }) => <CardRow card={item} index={index} />}
        ListEmptyComponent={<Text style={styles.empty}>No cards pinned</Text>}
      />
    </View>
  );
}

function CardRow({ card, index }: { card: NoticeCard; index: number }) {
  return (
    <View style={styles.row}>
      <View style={styles.blank}>
        {card.pinned ? <View style={styles.pin} /> : null}
      </View>
      <View style={styles.rowText}>
        <Text style={styles.cardName}>Card {index + 1}</Text>
        <Text style={[styles.state, card.pinned ? styles.pinned : styles.down]}>
          {card.pinned ? "Pinned" : "Down"}
        </Text>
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
    paddingBottom: 12,
  },
  row: {
    backgroundColor: theme.card,
    borderRadius: 16,
    padding: 12,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  blank: {
    width: 46,
    height: 64,
    borderRadius: 8,
    backgroundColor: "#F7FFFD",
    borderWidth: 1,
    borderColor: theme.board,
    alignItems: "center",
  },
  pin: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginTop: 6,
    backgroundColor: theme.pinCore,
  },
  rowText: {
    flex: 1,
    gap: 4,
  },
  cardName: {
    color: theme.ink,
    fontSize: 17,
    fontWeight: "700",
  },
  state: {
    fontSize: 15,
    fontWeight: "700",
  },
  pinned: {
    color: theme.mark,
  },
  down: {
    color: theme.ink,
  },
  empty: {
    color: "#FFFFFF",
    fontSize: 16,
    paddingVertical: 12,
  },
  pressed: {
    opacity: 0.86,
  },
});
