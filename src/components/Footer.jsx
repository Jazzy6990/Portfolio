const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__copy">
          © {year} Vishal Shobhit — System Ready.
        </p>

        <ul className="footer__links">
          <li><a href="#about">About</a></li>
          <li><a href="#work">Work</a></li>
          <li>
            <a
              href="https://github.com/vishalshobhit"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </li>
          <li>
            <a
              href="https://linkedin.com/in/vishalshobhit"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </li>
        </ul>

        <div className="footer__status">
          <div className="footer__status-dot" />
          <span className="footer__status-text">Available for hire</span>
        </div>
      </div>
    </footer>
  );
}
