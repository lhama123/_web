const easeInOutCubic = (t: number): number =>
  t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;

export const smoothScrollTo = (href: string, delay = 500): void => {
  setTimeout(() => {
    const el = document.querySelector(href);
    if (!el) return;

    const targetY = el.getBoundingClientRect().top + window.scrollY;
    const startY = window.scrollY;
    const distance = targetY - startY;

    // Proportional duration: 700ms short, up to 1100ms for long distances
    const duration = Math.min(700 + Math.abs(distance) * 0.2, 1100);

    let startTime: number | null = null;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      window.scrollTo(0, startY + distance * easeInOutCubic(progress));
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, delay);
};