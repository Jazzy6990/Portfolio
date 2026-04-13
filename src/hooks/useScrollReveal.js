import { useEffect, useRef } from 'react';

/**
 * useScrollReveal
 * ───────────────
 * Attaches an Intersection Observer to every .reveal element inside
 * the container returned by the hook. When elements enter the viewport:
 *  - adds .visible class
 *  - applies a staggered transition-delay based on sibling index
 *    within the same grid / flex parent group.
 */
export default function useScrollReveal(deps = []) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current ?? document;

    const elements = container.querySelectorAll('.reveal');

    // For each element, calculate stagger index among siblings
    // sharing the same direct parent.
    const parentMap = new Map();

    elements.forEach((el) => {
      const parent = el.parentElement;
      if (!parentMap.has(parent)) parentMap.set(parent, []);
      parentMap.get(parent).push(el);
    });

    parentMap.forEach((siblings) => {
      siblings.forEach((el, idx) => {
        el.style.transitionDelay = `${idx * 90}ms`;
      });
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Don't unobserve — keeps the stagger if user scrolls back
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return containerRef;
}
