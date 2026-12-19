// Turns your menu strings ("400 / 800 / 1400", note: "S / M / L") into things you can actually order.
// If it ever guesses wrong for an item, add `variants` and/or `choices` to that item in Menu.tsx
// and the parser will use them instead of guessing.

export interface MenuItem {
  name: string;
  price: string;
  note?: string;
  variants?: { label: string; price: number }[]; // explicit override (sizes / separate items)
  choices?: string[]; // explicit override (flavours)
}

export interface Variant {
  label: string;
  price: number;
}

export interface ParsedItem {
  base: string; // name shown on the card
  choices: string[]; // e.g. ["Chicken Red", "Chicken White", "Chicken Paneer"]; empty if none
  variants: Variant[]; // at least 1
  // 'size'  -> variant label is a size ("Half", "Full"); cart line = choice/base + (label)
  // 'item'  -> variant label IS the product ("Paratha", "Puri"); cart line = label
  kind: 'size' | 'item';
}

const SIZE_WORDS: Record<string, string> = { S: 'Small', M: 'Medium', L: 'Large' };
const SIZE_LIKE = /^(\d+(\.\d+)?\s*(ltr|l|kg)|single|double|half|full|small|medium|large|[sml])$/i;
const LEADING_TYPES = ['Chicken', 'Mutton', 'Vegetable'];

// split on "/" but ignore slashes inside ( )
function splitTop(str: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let cur = '';
  for (const ch of str) {
    if (ch === '(') depth++;
    if (ch === ')') depth = Math.max(0, depth - 1);
    if (ch === '/' && depth === 0) {
      parts.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  parts.push(cur.trim());
  return parts.filter(Boolean);
}

function niceSize(label: string): string {
  const clean = label.replace(/\bonly\b/i, '').trim();
  return SIZE_WORDS[clean.toUpperCase()] ?? clean;
}

function defaultSizeLabels(n: number): string[] {
  if (n === 2) return ['Half', 'Full'];
  if (n === 3) return ['Small', 'Medium', 'Large'];
  return Array.from({ length: n }, (_, i) => `Option ${i + 1}`);
}

// "Chicken Red / White / Paneer" -> ["Chicken Red", "Chicken White", "Chicken Paneer"]
function completeNames(names: string[]): string[] {
  const first = names[0].split(' ')[0];
  if (names.length > 1 && LEADING_TYPES.includes(first)) {
    return names.map((n, i) => (i === 0 || n.startsWith(first) ? n : `${first} ${n}`));
  }
  return names;
}

export function parseItem(item: MenuItem): ParsedItem | null {
  if (item.variants?.length) {
    return {
      base: item.name,
      choices: item.choices ?? [],
      variants: item.variants,
      kind: item.variants.every((v) => item.name.includes(v.label)) ? 'item' : 'size',
    };
  }

  const prices = item.price.split('/').map((p) => Number(p.trim()));
  if (prices.length === 0 || prices.some((p) => !Number.isFinite(p) || p <= 0)) return null;

  let names = splitTop(item.name);
  let base = item.name;
  let choices: string[] = item.choices ?? [];
  let labels: string[] | null = null;

  // Parentheses with several options, e.g. "Chicken Karhai (Red/White/Green)" or "Cold Drink (1 Ltr / 1.5 Ltr)"
  const paren = names.length === 1 ? names[0].match(/^(.*)\(([^)]*\/[^)]*)\)\s*$/) : null;
  if (paren) {
    const inner = paren[2].split('/').map((s) => s.trim());
    const stem = paren[1].trim();
    if (inner.length === prices.length && inner.every((s) => SIZE_LIKE.test(s))) {
      labels = inner.map(niceSize);
      base = stem;
      names = [stem];
    } else if (!choices.length) {
      choices = inner.map((s) => `${stem} (${s})`);
      base = stem;
      names = [stem];
    }
  }

  // Size labels from the note ("S / M / L", "Half / Full", "M / L Only")
  if (!labels && item.note) {
    const noteParts = splitTop(item.note).map(niceSize);
    if (noteParts.length === prices.length) labels = noteParts;
  }

  // Each name has its own price: "Paratha / Puri" -> "60 / 50"
  if (!labels && names.length === prices.length && prices.length > 1 && !choices.length) {
    return {
      base: item.name,
      choices: [],
      variants: names.map((n, i) => ({ label: n, price: prices[i] })),
      kind: 'item',
    };
  }

  if (!labels) labels = prices.length > 1 ? defaultSizeLabels(prices.length) : [''];

  if (!choices.length && names.length > 1) choices = completeNames(names);

  return {
    base,
    choices,
    variants: labels.map((label, i) => ({ label, price: prices[i] })),
    kind: 'size',
  };
}

// The name that goes on the cart line / WhatsApp message
export function lineName(parsed: ParsedItem, choice: string | undefined, variant: Variant): string {
  if (parsed.kind === 'item') return variant.label;
  const name = choice ?? parsed.base;
  return variant.label ? `${name} (${variant.label})` : name;
}
