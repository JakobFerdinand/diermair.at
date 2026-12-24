import { fadeMask } from '../lib/descent';

/** Hides everything of `el` above the viewport line `edge`, with a soft transition. */
export function maskAbove(el: HTMLElement, edge: number, top = el.getBoundingClientRect().top) {
  const mask = fadeMask(edge - top);
  el.style.maskImage = mask;
  el.style.setProperty('-webkit-mask-image', mask);
}
