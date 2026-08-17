import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// React Router doesn't auto-scroll to a #hash after navigating between
// routes (it only works within the same page via normal anchor behavior).
// This makes links like "/#work" (used when navigating FROM the Contact
// page BACK to a section on the home page) actually scroll to that
// section once the home page has rendered.

export default function ScrollToHash() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      // Give the page a moment to render before scrolling
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        requestAnimationFrame(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        });
      }
    } else if (location.pathname === '/') {
      window.scrollTo({ top: 0 });
    }
  }, [location]);

  return null;
}
