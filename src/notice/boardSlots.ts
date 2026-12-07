export type BoardSlot = {
  x: number;
  y: number;
  w: number;
  h: number;
};

export function boardSlots(count: number, width: number, height: number): BoardSlot[] {
  if (count <= 0 || width < 20 || height < 20) {
    return [];
  }
  const cols = count <= 1 ? 1 : count <= 4 ? 2 : count <= 9 ? 3 : 4;
  const rows = Math.ceil(count / cols);
  const gapX = 12;
  const gapY = 16;
  const pad = 14;
  const cellW = (width - pad * 2 - gapX * (cols - 1)) / cols;
  const cellH = (height - pad * 2 - gapY * (rows - 1)) / rows;
  const slots: BoardSlot[] = [];

  for (let index = 0; index < count; index += 1) {
    const col = index % cols;
    const row = Math.floor(index / cols);
    const cardW = Math.max(26, Math.min(cellW * 0.8, width * 0.42));
    const cardH = Math.max(36, Math.min(cellH * 0.72, cardW * 1.38));
    const cellX = pad + col * (cellW + gapX);
    const cellY = pad + row * (cellH + gapY);
    const nudgeX = ((index % 3) - 1) * Math.min(6, cardW * 0.05);
    const nudgeY = (index % 2 === 0 ? -1 : 1) * Math.min(5, cardH * 0.04);
    slots.push({
      x: cellX + (cellW - cardW) / 2 + nudgeX,
      y: cellY + (cellH - cardH) / 2 + nudgeY,
      w: cardW,
      h: cardH,
    });
  }

  return slots;
}
