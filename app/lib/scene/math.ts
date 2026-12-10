export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
export const smooth = (t: number) => t * t * (3 - 2 * t);
export const rnd = (a: number, b: number) => a + Math.random() * (b - a);
export const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
