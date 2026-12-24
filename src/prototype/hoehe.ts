// PROTOTYPE: verbindet Scrollposition und Höhenschieber (30 m oben, 0 m unten).
// Setzt --p (0..1) und data-stufe am Wurzelelement, die Optik macht jede Variante selbst.
for (const root of document.querySelectorAll<HTMLElement>('[data-hoehe]')) {
  const range = root.querySelector<HTMLInputElement>('input[type="range"]')!;
  const output = root.querySelector('output')!;
  const jumps = [...root.querySelectorAll<HTMLElement>('[data-jump]')];
  const sections = [...root.querySelectorAll<HTMLElement>('[data-stufe-name]')];
  const max = () => Math.max(1, document.documentElement.scrollHeight - innerHeight);
  const top = (el: HTMLElement) => el.getBoundingClientRect().top + scrollY;
  const scroll = (y: number, behavior: ScrollBehavior) => scrollTo({ top: y, behavior });

  const update = () => {
    if (!root.getClientRects().length) return;
    const p = Math.min(1, Math.max(0, scrollY / max()));
    root.style.setProperty('--p', String(p));
    range.value = String(Math.round(p * 1000));
    const meter = `${Math.round(30 * (1 - p))} m`;
    output.textContent = meter;
    range.setAttribute('aria-valuetext', meter);
    let active = sections[0]?.dataset.stufeName ?? '';
    for (const s of sections) if (top(s) <= scrollY + innerHeight / 2) active = s.dataset.stufeName!;
    // Am Seitenende zählt immer die letzte Stufe, auch wenn ihr Abschnitt niedrig ist.
    if (p > 0.999) active = sections.at(-1)?.dataset.stufeName ?? active;
    root.dataset.stufe = active;
    jumps.forEach((j) => j.toggleAttribute('aria-current', j.dataset.jump === active));
  };

  const place = () => {
    if (!root.getClientRects().length) return;
    for (const jump of jumps) {
      const section = sections.find((s) => s.dataset.stufeName === jump.dataset.jump);
      if (section) jump.style.setProperty('--at', String(Math.min(1, top(section) / max())));
    }
    update();
  };

  range.addEventListener('input', () => scroll((Number(range.value) / 1000) * max(), 'instant'));
  for (const jump of jumps) {
    jump.addEventListener('click', () => {
      const section = sections.find((s) => s.dataset.stufeName === jump.dataset.jump);
      if (section) scroll(top(section), 'smooth');
    });
  }
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', place);
  new ResizeObserver(place).observe(root);
}
