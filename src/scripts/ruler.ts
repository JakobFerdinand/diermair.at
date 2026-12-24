// The height control: keeps marker, metre readout and stage marks in step with the scroll position,
// and scrolls the page when the control is dragged, clicked or operated with the keyboard.
import { metres, progressForKey, scrollProgress } from '../lib/descent';

const ruler = document.querySelector<HTMLElement>('.ruler')!;
const range = ruler.querySelector('input')!;
const output = ruler.querySelector('output')!;
const jumps = [...ruler.querySelectorAll<HTMLButtonElement>('[data-jump]')];
const levels = [...document.querySelectorAll<HTMLElement>('[data-level]')];

const maxScroll = () => document.documentElement.scrollHeight - innerHeight;
const pageTop = (el: HTMLElement) => el.getBoundingClientRect().top + scrollY;
const level = (key: string | undefined) => levels.find((el) => el.dataset.level === key)!;
const scrollToProgress = (progress: number) => scrollTo({ top: progress * maxScroll(), behavior: 'instant' });

const update = () => {
  const progress = scrollProgress(scrollY, maxScroll());
  const height = `${metres(progress)} m`;
  let current = levels[0]!.dataset.level!;
  for (const el of levels) if (pageTop(el) <= scrollY + innerHeight / 2) current = el.dataset.level!;
  // At the very bottom the last stage counts, even if its section is short.
  if (progress > 0.999) current = levels.at(-1)!.dataset.level!;

  ruler.style.setProperty('--progress', String(progress));
  ruler.dataset.at = current;
  range.value = String(Math.round(progress * 1000));
  range.setAttribute('aria-valuetext', height);
  output.textContent = height;
  jumps.forEach((jump) => jump.toggleAttribute('aria-current', jump.dataset.jump === current));
};

const place = () => {
  for (const jump of jumps) {
    jump.style.setProperty('--at', String(scrollProgress(pageTop(level(jump.dataset.jump)), maxScroll())));
  }
  update();
};

range.addEventListener('input', () => scrollToProgress(Number(range.value) / 1000));
range.addEventListener('keydown', (event) => {
  const progress = progressForKey(event.key, scrollProgress(scrollY, maxScroll()));
  if (progress === null) return;
  event.preventDefault();
  scrollToProgress(progress);
});
for (const jump of jumps) {
  jump.addEventListener('click', () => {
    const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    scrollTo({ top: pageTop(level(jump.dataset.jump)), behavior: smooth ? 'smooth' : 'instant' });
  });
}

ruler.hidden = false;
// The ruler replaces the scrollbar.
document.documentElement.style.scrollbarWidth = 'none';
addEventListener('scroll', update, { passive: true });
addEventListener('resize', place);
new ResizeObserver(place).observe(document.body);
place();
