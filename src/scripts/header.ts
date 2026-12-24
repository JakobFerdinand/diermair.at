// Content fades out before it reaches the logo and the iOS clock: iOS lets the page scroll under
// the status bar, where a fixed gradient does not reliably reach.
//   data-fade       element fades as a whole
//   data-fade-mask  tall block (white sheet) is cut off softly from the top
import { FADE_DISTANCE, logoScale, visibilityBelow } from '../lib/descent';

const logo = document.querySelector<HTMLElement>('.site-header .logo')!;
const faded = [...document.querySelectorAll<HTMLElement>('[data-fade]')];
const masked = [...document.querySelectorAll<HTMLElement>('[data-fade-mask]')];

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const needsShrinkFallback = !CSS.supports('(animation-timeline: scroll()) and (animation-range: 0% 100%)');

const update = () => {
  // Not measured from the scaled logo: during a fast jump the scroll event runs before the
  // scroll-driven animation has caught up, and the stale size would stick.
  const scale = reducedMotion.matches ? 1 : logoScale(scrollY);
  if (needsShrinkFallback) logo.style.scale = String(scale);
  // From the lower edge of the logo upwards everything is invisible.
  const edge = logo.parentElement!.getBoundingClientRect().top + logo.offsetTop + logo.offsetHeight * scale;
  const fadedTops = faded.map((el) => el.getBoundingClientRect().top);
  const maskedTops = masked.map((el) => el.getBoundingClientRect().top);

  faded.forEach((el, i) => {
    const visible = visibilityBelow(fadedTops[i]!, edge);
    el.style.opacity = visible === 1 ? '' : String(visible);
    el.style.pointerEvents = visible === 0 ? 'none' : '';
  });
  masked.forEach((el, i) => {
    const cut = edge - maskedTops[i]!;
    const mask = cut > -FADE_DISTANCE ? `linear-gradient(transparent ${cut}px, #000 ${cut + FADE_DISTANCE}px)` : '';
    el.style.maskImage = mask;
    el.style.setProperty('-webkit-mask-image', mask);
  });
};

addEventListener('scroll', update, { passive: true });
addEventListener('resize', update);
new ResizeObserver(update).observe(document.body);
update();
