// Row envelopes measured on a low-pass green-channel copy of the 600 × 750 source.
// Faint detached dashes are outside the envelope. Coordinates never move the core.
const left = [
  270, 228, 131, 87, 69, 69, 81, 80, 86, 86, 93, 122, 130, 156, 228, 240,
];
const right = [
  270, 315, 408, 440, 467, 466, 450, 457, 453, 450, 442, 422, 377, 315, 248,
  240,
];
export function edgeDistance(x: number, y: number) {
  const row = Math.min(14, Math.max(0, Math.floor(y / 50)));
  const f = y / 50 - row;
  const a = left[row] + (left[row + 1] - left[row]) * f;
  const b = right[row] + (right[row + 1] - right[row]) * f;
  return Math.min(x - a, b - x, y - 45, 705 - y);
}

export const ice = [153, 215, 245] as const;
export type GrainAnchor = { x: number; y: number; light: number };
