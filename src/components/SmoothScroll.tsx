'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';

export default function SmoothScroll() {
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: no-preference) and (pointer: fine)');
    let lenis: Lenis | undefined;

    function syncPreference() {
      lenis?.destroy();
      lenis = preference.matches
        ? new Lenis({ autoRaf: true, lerp: 0.18, syncTouch: false, stopInertiaOnNavigate: true })
        : undefined;
    }

    syncPreference();
    preference.addEventListener('change', syncPreference);
    return () => {
      preference.removeEventListener('change', syncPreference);
      lenis?.destroy();
    };
  }, []);

  return null;
}
