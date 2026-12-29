/** Splits a title into up to three lines of similar length, never inside a word. */
export function titleLines(title: string, target = 14): string[] {
  const words = title.split(" ");
  const count = Math.min(3, words.length, Math.ceil(title.length / target));
  let best: string[] = [title];
  let bestWidth = Infinity;
  const walk = (from: number, lines: string[]) => {
    if (lines.length === count - 1) {
      const all = [...lines, words.slice(from).join(" ")];
      const width = Math.max(...all.map((l) => l.length));
      if (width < bestWidth) [best, bestWidth] = [all, width];
      return;
    }
    const left = count - 1 - lines.length;
    for (let to = from + 1; to <= words.length - left; to++) {
      walk(to, [...lines, words.slice(from, to).join(" ")]);
    }
  };
  walk(0, []);
  return best;
}

/** Largest size at which the longest line still fits the page width. */
export function titleSize(lines: string[]): string {
  const longest = Math.max(...lines.map((l) => l.length));
  const vw = Math.min(14, 176 / longest);
  const cap = [13, 10.5, 8.5][lines.length - 1] ?? 8.5;
  return `min(${vw.toFixed(2)}vw, ${cap}rem)`;
}
