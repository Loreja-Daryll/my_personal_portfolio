import { useEffect, useState } from 'react';

/** The href of the section in the middle of the screen, for example "#work". */
export function useActiveSection(hrefs: string[]) {
  const [active, setActive] = useState('');
  const key = hrefs.join();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const href = `#${entry.target.id}`;
          setActive((now) => (entry.isIntersecting ? href : now === href ? '' : now));
        }
      },
      { rootMargin: '-45% 0px -54% 0px' },
    );
    for (const href of key.split(',')) {
      const section = document.querySelector(href);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [key]);

  return active;
}
