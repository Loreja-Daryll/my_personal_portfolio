// Cards rise in the first time they enter the screen.
// Nothing is hidden beforehand, so the page stays readable if this never runs.
let observer: IntersectionObserver | undefined;

function getObserver() {
  observer ??= new IntersectionObserver((entries) => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      observer?.unobserve(target);
      if (calm) continue;
      target.animate(
        [
          { opacity: 0, transform: 'translateY(32px)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 750, easing: 'cubic-bezier(.22, 1, .36, 1)' },
      );
    }
  });
  return observer;
}

/** Use as a ref: <div ref={reveal}> */
export function reveal(element: Element | null) {
  if (!element || !('IntersectionObserver' in window)) return;
  getObserver().observe(element);
  return () => getObserver().unobserve(element);
}
