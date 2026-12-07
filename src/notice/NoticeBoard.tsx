import { Canvas, Path } from "@shopify/react-native-skia";
import { useMemo, useState } from "react";
import { View } from "react-native";

import { boardSlots } from "./boardSlots";
import { noticeCircle, noticeRoundRect } from "./noticePaths";
import { theme } from "./theme";

type NoticeBoardProps = {
  pinned: number;
};

export function NoticeBoard({ pinned }: NoticeBoardProps) {
  const [size, setSize] = useState({ width: 0, height: 0 });

  const drawn = useMemo(() => {
    const { width, height } = size;
    if (width < 20 || height < 20) {
      return null;
    }
    const inset = 10;
    const innerX = 22;
    const innerY = 22;
    const frame = noticeRoundRect(inset, inset, width - inset * 2, height - inset * 2, 22);
    const face = noticeRoundRect(innerX, innerY, width - innerX * 2, height - innerY * 2, 16);
    const slots = boardSlots(pinned, width - innerX * 2, height - innerY * 2);
    const cards = slots.map((slot) => {
      const x = slot.x + innerX;
      const y = slot.y + innerY;
      const pinRadius = Math.max(5, Math.min(10, slot.w * 0.075));
      const pinX = x + slot.w / 2;
      const pinY = y + pinRadius * 0.35;
      return {
        shadow: noticeRoundRect(x + 2, y + 5, slot.w, slot.h, 12),
        card: noticeRoundRect(x, y, slot.w, slot.h, 12),
        pin: noticeCircle(pinX, pinY, pinRadius),
        core: noticeCircle(pinX, pinY, pinRadius * 0.38),
      };
    });
    return { frame, face, cards };
  }, [pinned, size]);

  return (
    <View
      style={{ flex: 1 }}
      onLayout={(event) => {
        const { width, height } = event.nativeEvent.layout;
        setSize((prev) =>
          prev.width === width && prev.height === height ? prev : { width, height },
        );
      }}
    >
      {drawn ? (
        <Canvas style={{ width: size.width, height: size.height }}>
          <Path path={drawn.frame} color={theme.mark} />
          <Path path={drawn.face} color={theme.board} />
          {drawn.cards.map((card, index) => (
            <Path key={`shadow-${index}`} path={card.shadow} color={theme.shadow} />
          ))}
          {drawn.cards.map((card, index) => (
            <Path key={`card-${index}`} path={card.card} color={theme.card} />
          ))}
          {drawn.cards.map((card, index) => (
            <Path key={`pin-${index}`} path={card.pin} color={theme.pin} />
          ))}
          {drawn.cards.map((card, index) => (
            <Path key={`core-${index}`} path={card.core} color={theme.pinCore} />
          ))}
        </Canvas>
      ) : null}
    </View>
  );
}
