export const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** 0 before `from`, 1 after `to`, with a soft start and end. */
export const smooth = (value: number, from: number, to: number) => {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

/** Same number between 0 and 1 for the same seed. */
export const random = (seed: number) => {
  const x = Math.sin(seed * 127.1 + 11.7) * 43758.5453;
  return x - Math.floor(x);
};
