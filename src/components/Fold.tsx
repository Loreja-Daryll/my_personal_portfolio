import type { ReactNode } from 'react';

/** Opens and closes to the natural height of its content. */
export default function Fold({ id, open, children }: { id: string; open: boolean; children: ReactNode }) {
  return (
    <div id={id} className={open ? 'fold is-open' : 'fold'}>
      <div>{children}</div>
    </div>
  );
}
