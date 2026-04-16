import { useEffect, useRef, useState } from 'react';

/**
 * NeuralBackground — Full 4-Part Architecture
 * ─────────────────────────────────────────────
 * Part 1: Dual-layer stacked images (dim base + bright activation)
 * Part 2: CSS mask-image radial gradient acting as a "flashlight"
 * Part 3: JS mousemove tracker updates mask position in real time
 * Part 4: Subtle magnetic parallax warp on the container
 */
export default function NeuralBackground() {
  const containerRef = useRef(null);
  const glowRef      = useRef(null);
  const rafRef       = useRef(null);

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 640);
  const isMobileRef = useRef(window.innerWidth <= 640);

  // Track raw mouse coords
  const mouse = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  // Smoothed coords for the parallax (lerped)
  const smooth = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });

  useEffect(() => {
    const container = containerRef.current;
    const glow      = glowRef.current;
    if (!container || !glow) return;

    /* ── Breakpoint Listener ── */
    const handleResize = () => {
      const mobile = window.innerWidth <= 640;
      isMobileRef.current = mobile;
      setIsMobile(mobile);
    };

    window.addEventListener('resize', handleResize);

    /* ── Part 3: Mouse tracker ── */
    const handleMouseMove = (e) => {
      if (!isMobileRef.current) {
        mouse.current.x = e.clientX;
        mouse.current.y = e.clientY;
      }
    };

    /* ── Animate loop: mask + parallax ── */
    const tick = () => {
      if (isMobileRef.current) {
        // Auto-wandering glow effect for mobile (Lissajous curve)
        const time = Date.now() * 0.0008;
        mouse.current.x = (Math.sin(time * 0.8) * 0.4 + 0.5) * window.innerWidth;
        mouse.current.y = (Math.cos(time * 0.5) * 0.4 + 0.5) * window.innerHeight;
      }

      const mx = mouse.current.x;
      const my = mouse.current.y;

      /* Part 2: Update CSS mask so flashlight follows cursor exactly */
      const mask = `radial-gradient(
        circle 280px at ${mx}px ${my}px,
        rgba(0,0,0,1)   0%,
        rgba(0,0,0,0.82) 35%,
        rgba(0,0,0,0.4)  60%,
        rgba(0,0,0,0)   100%
      )`;
      glow.style.webkitMaskImage = mask;
      glow.style.maskImage       = mask;

      /* Part 4: Magnetic parallax — lerp smooth coords toward mouse */
      const lerpFactor = 0.055;
      smooth.current.x += (mx - smooth.current.x) * lerpFactor;
      smooth.current.y += (my - smooth.current.y) * lerpFactor;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      // Offset range: ±50px, centred at 50% of viewport
      const offsetX = ((smooth.current.x / vw) - 0.5) * -50;
      const offsetY = ((smooth.current.y / vh) - 0.5) * -50;

      container.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(1.08)`;

      rafRef.current = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    /* Fixed wrapper — slightly oversized so the parallax shift never shows edges */
    <div
      style={{
        position: 'fixed',
        inset: '-2%',
        zIndex: -1,
        overflow: 'hidden',
        willChange: 'transform',
      }}
      aria-hidden="true"
    >
      {/* Inner container that moves with parallax */}
      <div
        ref={containerRef}
        style={{
          position: 'absolute',
          inset: 0,
          transition: 'transform 0.05s linear',
          willChange: 'transform',
        }}
      >
        {/* Part 1a: Dim base layer — always visible */}
        <div
          className="neural-bg__dim"
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: isMobile ? "url('/mobile_bg_1.jpg')" : "url('/background_image1.jpg')",
            backgroundSize: isMobile ? '100% auto' : 'cover',
            backgroundPosition: isMobile ? 'top center' : 'center',
            backgroundRepeat: 'no-repeat',
            backgroundColor: isMobile ? '#000' : 'transparent',
          }}
        />

        {/* Part 1b: Bright activation layer — revealed by CSS mask */}
        <div
          ref={glowRef}
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: isMobile ? "url('/mobile_bg_2.jpg')" : "url('/background_image2.jpg')",
            backgroundSize: isMobile ? '100% auto' : 'cover',
            backgroundPosition: isMobile ? 'top center' : 'center',
            backgroundRepeat: 'no-repeat',
            backgroundColor: isMobile ? '#000' : 'transparent',
            /* Start with mask fully hidden until first mousemove */
            WebkitMaskImage:
              'radial-gradient(circle 280px at -999px -999px, black 0%, transparent 100%)',
            maskImage:
              'radial-gradient(circle 280px at -999px -999px, black 0%, transparent 100%)',
          }}
        />

        {/* Soft vignette to help text contrast in hero */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse 80% 70% at 50% 50%, transparent 30%, rgba(0,0,0,0.55) 100%)',
            pointerEvents: 'none',
          }}
        />
      </div>
    </div>
  );
}
