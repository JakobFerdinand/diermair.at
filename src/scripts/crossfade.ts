// Every photo is exactly as far faded in as its section has scrolled into view: bound to the scroll
// position, without timed transitions, so fast scrolling shows the right photo at once. The page
// background and theme-color follow the colour at the top of what is visible.
import { blendWeight, topColour } from '../lib/descent';

const stages = [...document.querySelectorAll<HTMLElement>('[data-photo]')].map((layer) => ({
  layer,
  section: document.querySelector<HTMLElement>(`[data-level="${layer.dataset.photo}"]`)!,
}));
const root = document.documentElement;
const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')!;
let painted = '';

const blend = () => {
  const tops = stages.map(({ section }) => section.getBoundingClientRect().top);
  const layers = stages.map(({ layer }, i) => {
    const weight = i === 0 ? 1 : blendWeight(tops[i]!, innerHeight);
    layer.style.opacity = String(weight);
    return { colour: layer.dataset.colour!, weight };
  });

  const colour = topColour(layers);
  if (colour === painted) return;
  painted = colour;
  meta.content = colour;
  root.style.setProperty('--tint', colour);
  // Safari tints the area around the clock from the background colours, so set them explicitly.
  root.style.backgroundColor = colour;
  document.body.style.backgroundColor = colour;
};

addEventListener('scroll', blend, { passive: true });
addEventListener('resize', blend);
new ResizeObserver(blend).observe(document.body);
blend();
