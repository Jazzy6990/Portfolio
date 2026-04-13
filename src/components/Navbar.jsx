import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#about',    label: 'About'   },
    { href: '#skills',   label: 'Skills'  },
    { href: '#work',     label: 'Work'    },
    { href: '#timeline', label: 'Journey' },
    { href: '#awards',   label: 'Awards'  },
    { href: '#contact',  label: 'Contact' },
  ];

  const handleLink = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container navbar__inner">
          <a className="navbar__logo" href="#" onClick={(e) => handleLink(e, '#hero')}>
            VS
          </a>

          <ul className="navbar__links">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={(e) => handleLink(e, l.href)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            className="navbar__mobile-btn"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            ☰
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div className={`mobile-nav ${mobileOpen ? 'open' : ''}`} role="dialog" aria-modal="true">
        <button
          className="mobile-nav__close"
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu"
        >
          ✕
        </button>
        {links.map((l) => (
          <a key={l.href} href={l.href} onClick={(e) => handleLink(e, l.href)}>
            {l.label}
          </a>
        ))}
      </div>
    </>
  );
}
