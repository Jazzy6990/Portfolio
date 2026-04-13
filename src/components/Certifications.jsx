const certs = [
  {
    icon: '🪟',
    issuer: 'Microsoft & LinkedIn',
    name: 'Software Development Essentials',
    desc: 'Comprehensive training covering programming fundamentals, software architecture, and development best practices.',
    reveal: 'reveal-left',
  },
  {
    icon: '🐙',
    issuer: 'GitHub',
    name: 'GitHub Professional Certificate',
    desc: 'Advanced Git workflows, collaboration strategies, and GitHub ecosystem tools for professional development.',
    reveal: 'reveal-right',
  },
  {
    icon: '🤖',
    issuer: 'Microsoft',
    name: 'Generative AI for Productivity',
    desc: 'Practical applications of LLMs for content creation, code generation, and workflow automation.',
    reveal: 'reveal-left',
  },
  {
    icon: '☁️',
    issuer: 'Infosys Springboard',
    name: 'Cloud Computing & DevOps',
    desc: 'Cloud infrastructure fundamentals, CI/CD pipelines, containerization, and deployment automation.',
    reveal: 'reveal-right',
  },
];

export default function Certifications() {
  return (
    <section className="section-shell" id="certifications">
      <div className="container">
        <div style={{ marginBottom: '56px' }}>
          <p className="section-label reveal-left">Validated Expertise</p>
          <h2 className="section-title reveal-rise">Certifications</h2>
        </div>

        <div className="certs__grid">
          {certs.map((c) => (
            <div className={`card cert-card ${c.reveal}`} key={c.name}>
              <div className="cert-card__icon">{c.icon}</div>
              <div>
                <p className="cert-card__issuer">{c.issuer}</p>
                <h3 className="cert-card__name">{c.name}</h3>
                <p className="cert-card__desc">{c.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
