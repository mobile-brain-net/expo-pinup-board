import { Skia } from "@shopify/react-native-skia";

export function noticeRoundRect(
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const builder = Skia.PathBuilder.Make();
  builder.addRRect(Skia.RRectXY(Skia.XYWHRect(x, y, w, h), r, r));
  return builder.build();
}

export function noticeCircle(cx: number, cy: number, radius: number) {
  const builder = Skia.PathBuilder.Make();
  builder.addCircle(cx, cy, radius);
  return builder.build();
}
