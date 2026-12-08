import { theme } from "./theme";
import type { NoticeCard } from "./useNoticePin";
import { pinnedLine } from "./noticeWords";

function escapeNoticePage(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function renderNoticePage(cards: readonly NoticeCard[], pinnedCount: number): string {
  const rows =
    cards.length === 0
      ? '<p class="empty">No cards on the board.</p>'
      : `<ul>${cards
          .map((card, index) => {
            const state = card.pinned ? "Pinned" : "Down";
            return `<li><span>Card ${index + 1}</span><em>${state}</em></li>`;
          })
          .join("")}</ul>`;

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<style>
  body { margin: 0; padding: 24px 20px 48px; background: ${theme.field}; color: ${theme.ink}; font-family: sans-serif; }
  h1 { font-size: 28px; margin: 0 0 8px; }
  .lead { font-size: 16px; margin: 0; }
  ul { list-style: none; padding: 0; margin: 16px 0 0; }
  li { padding: 12px 0; border-top: 1px solid rgba(6,40,36,0.25); font-size: 18px; font-weight: 700; }
  em { font-style: normal; display: block; margin-top: 2px; color: ${theme.mark}; font-size: 14px; font-weight: 600; }
  .empty { font-size: 16px; }
</style>
</head>
<body>
  <h1>The board</h1>
  <p class="lead">${escapeNoticePage(pinnedLine(pinnedCount))} Blank cards only.</p>
  ${rows}
</body>
</html>`;
}
