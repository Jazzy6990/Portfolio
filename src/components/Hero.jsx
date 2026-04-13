export default function Hero() {
  return (
    <section className="hero" id="hero">
      {/* Eyebrow */}
      <p className="hero__eyebrow">
        Computer Science · AI · Full-Stack
      </p>

      {/* Giant name — two lines, massive weight */}
      <h1 className="hero__name">
        <span className="hero__name-line">Vishal</span>
        <span className="hero__name-line hero__name-line--accent">Shobhit</span>
      </h1>

      {/* One-liner tagline — kept very short so it doesn't clutter */}
      <p className="hero__sub">
        Engineering intelligent systems at the intersection of<br />
        <span className="hero__sub-highlight">AI</span> and elegant digital experiences.
      </p>

      {/* CTA row */}
      <div className="hero__cta">
        <a className="btn-primary" href="#work">
          Explore Work <span className="btn-arrow">→</span>
        </a>
        <a
          className="btn-outline"
          href="https://github.com/vishalshobhit"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub ↗
        </a>
        <a
          className="btn-outline"
          href="https://linkedin.com/in/vishalshobhit"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn ↗
        </a>
      </div>

      {/* Scroll hint */}
      <div className="hero__scroll-hint" aria-hidden="true">
        <span>scroll</span>
        <div className="hero__scroll-arrow" />
      </div>

      {/* Decorative corner marks — pure CSS, no images */}
      <div className="hero__corner hero__corner--tl" aria-hidden="true" />
      <div className="hero__corner hero__corner--tr" aria-hidden="true" />
      <div className="hero__corner hero__corner--bl" aria-hidden="true" />
      <div className="hero__corner hero__corner--br" aria-hidden="true" />
    </section>
  );
}
