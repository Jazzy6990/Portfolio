import { useEffect, useRef } from 'react';

const availability = [
  'Software Engineering Internships',
  'AI/ML Development Roles',
  'Full-Stack Development Projects',
  'Research Collaborations',
];

const languages = [
  { name: 'English', sub: 'Professional Proficiency',      pct: 100 },
  { name: 'Hindi',   sub: 'Professional Working Proficiency', pct: 100 },
  { name: 'German',  sub: 'Basic Communication Skills',    pct: 30 },
];

function LangBar({ lang }) {
  const fillRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setTimeout(() => fillRef.current?.classList.add('animate'), 200);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.5 }
    );
    if (fillRef.current) observer.observe(fillRef.current.closest('.lang-bar'));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="lang-bar reveal">
      <div className="lang-bar__header">
        <span className="lang-bar__name">{lang.name}</span>
        <span className="lang-bar__pct">{lang.pct}%</span>
      </div>
      <p className="lang-bar__sub">{lang.sub}</p>
      <div className="progress-track">
        <div
          className="progress-fill"
          ref={fillRef}
          style={{ width: `${lang.pct}%` }}
        />
      </div>
    </div>
  );
}

export default function Contact() {
  return (
    <section className="section-shell" id="contact">
      <div className="container">
        <div style={{ marginBottom: '64px' }}>
          <p className="section-label reveal">Get In Touch</p>
          <h2 className="section-title reveal">Let's Build Something.</h2>
        </div>

        <div className="contact__wrap">
          {/* Left */}
          <div className="contact__left reveal">
            <p>
              I'm always interested in discussing new opportunities, collaborative
              projects, or anything related to AI and software development.
              Whether you have a role, a project idea, or just want to connect —
              my inbox is open.
            </p>

            <a
              className="contact__email"
              href="mailto:shobhitvishal377@gmail.com"
            >
              shobhitvishal377@gmail.com
            </a>

            <div className="contact__socials">
              <a
                className="btn-primary"
                href="https://linkedin.com/in/vishalshobhit"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn ↗
              </a>
              <a
                className="btn-outline"
                href="https://github.com/Jazzy6990?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>
            </div>

            {/* Language proficiencies */}
            <div style={{ marginTop: '52px' }}>
              <p className="section-label" style={{ marginBottom: '24px' }}>
                Language Proficiencies
              </p>
              {languages.map((l) => (
                <LangBar key={l.name} lang={l} />
              ))}
            </div>
          </div>

          {/* Right — availability */}
          <div>
            <p
              className="section-label reveal"
              style={{ marginBottom: '20px' }}
            >
              Available For
            </p>
            <div className="contact__right">
              {availability.map((item) => (
                <div className="contact__avail-item reveal" key={item}>
                  {item}
                </div>
              ))}
            </div>

            {/* Quick stats callout */}
            <div
              className="card reveal"
              style={{
                padding: '32px',
                marginTop: '2px',
                borderTop: '2px solid var(--electric)',
              }}
            >
              <p
                className="section-label"
                style={{ marginBottom: '16px' }}
              >
                Quick Facts
              </p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {[
                  '📍 Bhubaneswar, Odisha, India',
                  '🎓 B.Tech CSE — 2023–2027',
                  '⏱️  Open to Remote & Hybrid roles',
                  '🌐  Portfolio built with React + Vite',
                ].map((f) => (
                  <li
                    key={f}
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '11px',
                      letterSpacing: '0.1em',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
