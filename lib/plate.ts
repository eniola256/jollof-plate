// A plate is full at 15 spoonfuls. Pictures exist for 0..15 in public/plate/.
// Spoonful 16 starts a second plate, 31 a third, and so on.
// Nothing is stored: the plate number is worked out from the total.
export const FULL_AT = 15;

export function plateInfo(total: number) {
  const t = Math.max(0, Math.floor(total) || 0);
  const completed = t === 0 ? 0 : Math.floor((t - 1) / FULL_AT);
  const count = t - completed * FULL_AT; // 0..15 on the current plate
  return { number: completed + 1, completed, count, full: count === FULL_AT };
}

// Which picture to show for a given total
export function plateStage(total: number) {
  return plateInfo(total).count;
}
