const SMALL = [
  "No",
  "One",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
  "Seven",
  "Eight",
  "Nine",
  "Ten",
  "Eleven",
  "Twelve",
  "Thirteen",
  "Fourteen",
  "Fifteen",
  "Sixteen",
  "Seventeen",
  "Eighteen",
  "Nineteen",
] as const;

const TENS = [
  "",
  "",
  "Twenty",
  "Thirty",
  "Forty",
  "Fifty",
  "Sixty",
  "Seventy",
  "Eighty",
  "Ninety",
] as const;

export function noticeCountInWords(count: number): string {
  const n = Math.max(0, Math.floor(count));
  if (n < SMALL.length) {
    return SMALL[n];
  }
  if (n < 100) {
    const tens = TENS[Math.floor(n / 10)];
    const ones = n % 10;
    if (ones === 0) {
      return tens;
    }
    return `${tens}-${SMALL[ones].toLowerCase()}`;
  }
  return "Many";
}

export function pinnedLine(count: number): string {
  if (count === 1) {
    return "One card pinned";
  }
  return `${noticeCountInWords(count)} cards pinned`;
}
