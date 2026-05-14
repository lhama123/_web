import { useEffect, useRef } from 'react';

interface UseParallaxOptions {
  speed?: number; // 0 = no movement, 1 = full scroll speed. Default 0.25
  direction?: 'up' | 'down';
}

/**
 * Attaches a scroll-driven translateY parallax to the returned ref element.
 * Uses IntersectionObserver to only run rAF when the element is visible.
 */
export function useParallax<T extends HTMLElement = HTMLElement>(
  options: UseParallaxOptions = {}
) {
  const { speed = 0.25, direction = 'up' } = options;
  const ref = useRef<T>(null);
  const rafId = useRef<number>(0);
  const visible = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible.current = entry.isIntersecting;
      },
      { threshold: 0 }
    );
    observer.observe(el);

    const onScroll = () => {
      if (!visible.current) return;
      cancelAnimationFrame(rafId.current);
      rafId.current = requestAnimationFrame(() => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const centerOffset = rect.top + rect.height / 2 - window.innerHeight / 2;
        const shift = centerOffset * speed * (direction === 'up' ? -1 : 1);
        el.style.transform = `scale(1.1) translateY(${shift}px)`;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId.current);
      observer.disconnect();
    };
  }, [speed, direction]);

  return ref;
}