// A plate is full at 15 spoonfuls. Pictures exist for 0..15 in public/plate/.
export const FULL_AT = 15;

// Which picture to show for a given spoonful count
export function plateStage(total: number) {
  return Math.max(0, Math.min(Math.floor(total) || 0, FULL_AT));
}
