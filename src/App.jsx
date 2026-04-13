import { useEffect } from 'react';
import NeuralBackground  from './components/NeuralBackground';
import Navbar            from './components/Navbar';
import Hero              from './components/Hero';
import About             from './components/About';
import Skills            from './components/Skills';
import FeaturedProject   from './components/FeaturedProject';
import Projects          from './components/Projects';
import Timeline          from './components/Timeline';
import Certifications    from './components/Certifications';
import Awards            from './components/Awards';
import Contact           from './components/Contact';
import Footer            from './components/Footer';

/**
 * Global scroll reveal — handles ALL reveal-* classes with full stagger.
 * Runs once after mount, scans every element, groups siblings for cascade timing.
 */
function useGlobalReveal() {
  useEffect(() => {
    // Small tick to ensure all React children have rendered
    const timer = setTimeout(() => {
      const REVEAL_CLASSES = [
        'reveal', 'reveal-left', 'reveal-right',
        'reveal-scale', 'reveal-rise', 'reveal-blur',
      ];

      const selector = REVEAL_CLASSES.map((c) => `.${c}`).join(', ');
      const elements = Array.from(document.querySelectorAll(selector));

      // Group by parent for sibling-based stagger
      const parentMap = new Map();
      elements.forEach((el) => {
        const parent = el.parentElement;
        if (!parentMap.has(parent)) parentMap.set(parent, []);
        parentMap.get(parent).push(el);
      });

      parentMap.forEach((siblings) => {
        siblings.forEach((el, idx) => {
          // Only set if not already manually overridden
          if (!el.dataset.staggerSet) {
            el.style.transitionDelay = `${idx * 100}ms`;
            el.dataset.staggerSet = '1';
          }
        });
      });

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
      );

      elements.forEach((el) => observer.observe(el));

      // Cleanup
      return () => observer.disconnect();
    }, 120);

    return () => clearTimeout(timer);
  }, []);
}

export default function App() {
  useGlobalReveal();

  return (
    <>
      <NeuralBackground />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <FeaturedProject />
        <Projects />
        <Timeline />
        <Certifications />
        <Awards />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
