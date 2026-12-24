// Subpages: the logo scrolls away with the page, so text only has to fade out before the iOS clock.
// While reading, the photo is dimmed further so that long text keeps its contrast up to the top.
import { maskAbove } from './mask';

const text = document.querySelector<HTMLElement>('[data-fade-mask]')!;
const stage = document.querySelector<HTMLElement>('.stage')!;

const update = () => {
  stage.style.setProperty('--reading', String(Math.min(1, scrollY / 240)));
  maskAbove(text, 8);
};

addEventListener('scroll', update, { passive: true });
addEventListener('resize', update);
update();
