/**
 * Ordering utilities for Digital Bornomala Lab and Flashcards.
 * Provides unbiased Fisher-Yates shuffling and non-repeating random selection.
 */

/**
 * Returns a new array containing all items in randomized Fisher-Yates order.
 * Guarantees an order change when two or more distinct items exist.
 */
export function shuffleOrder<T>(items: readonly T[]): T[] {
  const copy = [...items];
  if (copy.length <= 1) return copy;

  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }

  // Ensure the shuffled order visibly differs from the original order when possible
  const isIdentical = copy.every((item, idx) => item === items[idx]);
  if (isIdentical) {
    const swapIdx = 1 + Math.floor(Math.random() * (copy.length - 1));
    const temp = copy[0];
    copy[0] = copy[swapIdx];
    copy[swapIdx] = temp;
  }

  return copy;
}

/**
 * Picks a random item from `items`, avoiding `currentId` when more than one item exists.
 */
export function pickRandomItem<T extends { id: string }>(
  items: readonly T[],
  currentId?: string
): T | null {
  if (items.length === 0) return null;
  if (items.length === 1) return items[0];

  const candidates = currentId
    ? items.filter((item) => item.id !== currentId)
    : items;
  const pool = candidates.length > 0 ? candidates : items;
  const idx = Math.floor(Math.random() * pool.length);
  return pool[idx] ?? null;
}

/**
 * Orders `items` according to `shuffledIds`, keeping any newly added items at the end
 * in their original relative order. Pure and deterministic during render.
 */
export function applyShuffledIdOrder<T extends { id: string }>(
  items: readonly T[],
  shuffledIds: readonly string[]
): T[] {
  if (shuffledIds.length === 0 || items.length <= 1) {
    return [...items];
  }

  const rank = new Map<string, number>();
  shuffledIds.forEach((id, idx) => rank.set(id, idx));

  const known: T[] = [];
  const missing: T[] = [];

  for (const item of items) {
    if (rank.has(item.id)) {
      known.push(item);
    } else {
      missing.push(item);
    }
  }

  known.sort((a, b) => (rank.get(a.id) ?? 0) - (rank.get(b.id) ?? 0));
  return [...known, ...missing];
}
