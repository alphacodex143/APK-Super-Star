import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

// - "/#features" style links: scroll to that section after navigating (also from /whats-new).
// - New page without a hash: start at the top.
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const prevPath = useRef(pathname);

  useEffect(() => {
    const pathChanged = prevPath.current !== pathname;
    prevPath.current = pathname;

    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      // wait a frame so the new page is painted before scrolling
      const raf = requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      return () => cancelAnimationFrame(raf);
    }

    if (pathChanged) window.scrollTo(0, 0);
  }, [pathname, hash, key]);

  return null;
}
