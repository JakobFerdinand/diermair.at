const clamp = (value: number) => Math.min(1, Math.max(0, value));

/** How far a section's photo has faded in, from the section's distance to the viewport top. */
export function blendWeight(sectionTop: number, viewportHeight: number): number {
  const t = clamp((viewportHeight * 0.75 - sectionTop) / (viewportHeight * 0.55));
  return t * t * (3 - 2 * t);
}

export interface Layer {
  colour: string;
  weight: number;
}

/** Colour of the top edge of a stack of photos, each drawn over the previous one with its weight. */
export function topColour(layers: Layer[]): string {
  const channels = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const mixed = layers.reduce(
    (below, { colour, weight }) => channels(colour).map((c, i) => below[i]! + (c - below[i]!) * weight),
    channels(layers[0]!.colour),
  );
  return '#' + mixed.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
}

const HEIGHT = 30;

export function scrollProgress(scrollY: number, maxScroll: number): number {
  return maxScroll > 0 ? clamp(scrollY / maxScroll) : 0;
}

export function metres(progress: number): number {
  return Math.round(HEIGHT * (1 - progress));
}

/** New scroll progress for a key pressed on the height control, or null if the key is not ours. */
export function progressForKey(key: string, progress: number): number | null {
  const metresDown: Record<string, number> = {
    ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1, PageDown: 5, PageUp: -5, Home: -HEIGHT, End: HEIGHT,
  };
  const step = metresDown[key];
  return step === undefined ? null : clamp(progress + step / HEIGHT);
}

export const FADE_DISTANCE = 72;

/** 1 = fully visible, 0 = hidden because the element reached `edge`. */
export function visibilityBelow(top: number, edge: number): number {
  return clamp((top - edge) / FADE_DISTANCE);
}

/** Size of the header logo relative to its full size. SiteHeader.astro's keyframes end at the same value. */
export function logoScale(scrollY: number): number {
  return 1 - 0.394 * clamp(scrollY / 240);
}

/** CSS mask for a block whose top lies `cut` px above the edge; empty while it is still far below. */
export function fadeMask(cut: number): string {
  return cut > -FADE_DISTANCE ? `linear-gradient(transparent ${cut}px, #000 ${cut + FADE_DISTANCE}px)` : '';
}
