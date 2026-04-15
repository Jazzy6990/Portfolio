const projects = [
  {
    name: 'Library Manager',
    desc: 'A robust desktop dashboard built in core Java. Features a live-search inventory, full borrow/return transaction logic, and a custom UI grid built on native Swing.',
    stack: ['Java', 'Swing', 'AWT'],
    emoji: '📚',
    gradient: 'linear-gradient(135deg, rgba(72,61,139,0.3), rgba(0,200,255,0.15))',
    href: 'https://github.com/Jazzy6990/Library-Manager--Java',
    reveal: 'reveal-left',
  },
  {
    name: 'CityScout',
    desc: 'Hackathon 2nd-prize winner. Smart city navigation app suggesting optimal routes based on traffic, weather, and user preferences.',
    stack: ['React Native', 'Node.js', 'MongoDB'],
    emoji: '🗺️',
    gradient: 'linear-gradient(135deg, rgba(0,200,255,0.2), rgba(0,100,200,0.1))',
    href: 'https://github.com/Jazzy6990/CItyScout',
    reveal: 'reveal',
  },
  {
    name: 'PitchPal',
    desc: 'AI-powered pitch deck analyzer that evaluates startup presentations and provides improvement suggestions using NLP techniques.',
    stack: ['Python', 'TensorFlow', 'Flask'],
    emoji: '🤖',
    gradient: 'linear-gradient(135deg, rgba(255,100,50,0.14), rgba(123,47,255,0.2))',
    href: 'https://github.com/Jazzy6990/PitchPal',
    reveal: 'reveal-right',
  },
];

export default function Projects() {
  return (
    <section className="section-shell" id="projects">
      <div className="container">
        <div style={{ marginBottom: '56px', textAlign: 'center' }}>
          <p className="section-label reveal-blur" style={{ justifyContent: 'center' }}>
            Archive
          </p>
          <h2 className="section-title reveal-rise">Select Works</h2>
        </div>

        <div className="projects__grid">
          {projects.map((p) => (
            <a
              className={`project-card ${p.reveal}`}
              href={p.href}
              key={p.name}
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'none' }}
            >
              <div className="project-card__img">
                <div
                  className="project-card__img-placeholder"
                  style={{ background: p.gradient }}
                >
                  <span style={{ fontSize: '4rem' }}>{p.emoji}</span>
                </div>
              </div>

              <div className="project-card__corner">↗</div>

              <div className="project-card__body">
                <h3 className="project-card__name">{p.name}</h3>
                <p className="project-card__desc">{p.desc}</p>
                <div className="project-card__tags">
                  {p.stack.map((t) => (
                    <span className="tag" key={t}>{t}</span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
