import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Restores scroll position on POP navigation (browser back / iPhone swipe-back)
 * and scrolls cleanly to top on fresh forward navigation when no hash anchor is set.
 */
export function useScrollRestoration() {
  const location = useLocation();
  const scrollPositions = useRef<Record<string, number>>({});

  useEffect(() => {
    const key = `${location.pathname}${location.search}`;
    const handleScroll = () => {
      scrollPositions.current[key] = window.scrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace(/^#/, '');
      const el = document.getElementById(targetId);
      if (el) {
        requestAnimationFrame(() => {
          el.scrollIntoView({ behavior: 'auto', block: 'start' });
        });
        return;
      }
    }

    const key = `${location.pathname}${location.search}`;
    const saved = scrollPositions.current[key];
    // For non-chapter routes, restore or reset to top; ChapterPage handles its own fine-grained restore
    if (!location.pathname.startsWith('/chapter/')) {
      window.scrollTo({ top: typeof saved === 'number' ? saved : 0, behavior: 'auto' });
    }
  }, [location.pathname, location.search, location.hash]);
}
