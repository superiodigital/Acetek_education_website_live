'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * Drives the [data-reveal] scroll-reveal system defined in globals.css.
 * Mounted once in the root layout so section components can stay server
 * components and simply declare `data-reveal` on the elements they animate.
 */
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    /**
     * Keyed on `pathname`: the root layout does NOT remount during client-side
     * navigation, so a mount-only effect would leave every [data-reveal]
     * element on the newly rendered page stuck at opacity 0 — the page reads
     * as blank until a full reload. Re-scanning per route fixes that.
     */
    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('rv-on'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('rv-on');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
