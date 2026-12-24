import type { PointerEvent } from 'react';

/** Moves the soft light inside a `.spot` card to where the mouse is. */
export function moveSpotlight(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== 'mouse') return;
  const card = (e.target as Element).closest<HTMLElement>('.spot');
  if (!card) return;
  const box = card.getBoundingClientRect();
  card.style.setProperty('--x', `${e.clientX - box.left}px`);
  card.style.setProperty('--y', `${e.clientY - box.top}px`);
}
