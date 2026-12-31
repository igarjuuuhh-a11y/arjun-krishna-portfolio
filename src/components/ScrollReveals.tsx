import { useLayoutEffect } from 'react';

// Observe individual pieces so cards, headings and footer content can enter in sequence.
const REVEAL_TARGETS = [
  '.about-title', '.about-layout > *', '.about-summary > *',
  '#skills > div:first-child > *', '#skills .grid > *', '#skills > p',
  '#work > div:first-child > *', '.project-grid > *', '#work .text-marquees',
  '.arc-card', '#contact > .relative > :not(.grid)', '#contact .grid > *',
  '.footer-running-head > *', '.footer-invitation > *', '.footer-index > *',
  '.footer-index nav > *', '.footer-bottom > *', '.footer-wordmark',
].join(', ');

export function ScrollReveals() {
  useLayoutEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const elements = [...document.querySelectorAll<HTMLElement>(REVEAL_TARGETS)];
    const order = new Map<Element, number>();
    const show = (element: HTMLElement) => {
      element.dataset.reveal = 'visible';
    };
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) show(entry.target as HTMLElement);
      }
    }, { rootMargin: '0px 0px -5% 0px', threshold: 0.06 });
    // Reset only once the item is well outside the viewport, so reveals can replay.
    const resetObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const element = entry.target as HTMLElement;
        if (!entry.isIntersecting && !element.contains(document.activeElement)) {
          element.dataset.reveal = 'pending';
        }
      }
    }, { rootMargin: '160px 0px', threshold: 0 });

    for (const element of elements) {
      const parent = element.parentElement!;
      const index = order.get(parent) ?? 0;
      order.set(parent, index + 1);
      element.style.setProperty('--reveal-delay', `${Math.min(index, 4) * 65}ms`);
      element.dataset.reveal = 'pending';
      observer.observe(element);
      resetObserver.observe(element);
    }

    // Keyboard navigation must immediately expose focused cards and links.
    const onFocus = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return;
      for (const element of elements) {
        if (element.contains(event.target)) {
          element.dataset.reveal = 'focused';
        }
      }
    };
    document.addEventListener('focusin', onFocus);
    return () => {
      observer.disconnect();
      resetObserver.disconnect();
      document.removeEventListener('focusin', onFocus);
      elements.forEach(element => {
        delete element.dataset.reveal;
        element.style.removeProperty('--reveal-delay');
      });
    };
  }, []);
  return null;
}
