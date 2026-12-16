/** Staggered, single-use entrance gains. */
export type LightGroup = "desk" | "floor" | "accent" | "screens" | "ambient";
export const LEVELS: Record<LightGroup, number> = { desk: 0, floor: 0, accent: 0, screens: 0, ambient: 0.35 };
