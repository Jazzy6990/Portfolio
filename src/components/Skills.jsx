import { useEffect, useRef } from 'react';

const skillGroups = [
  {
    icon: '☕',
    category: 'Programming',
    title: 'Core Languages',
    wide: true,
    bars: [
      { name: 'Java — Core, OOP, Multithreading, GUI', pct: 85 },
      { name: 'Python — AI/ML, Data Analysis, Automation', pct: 82 },
      { name: 'JavaScript — Frontend, Node.js, React', pct: 78 },
    ],
  },
  {
    icon: '🧠',
    category: 'AI & Data Science',
    title: 'ML & Intelligence',
    tags: ['NumPy', 'Pandas', 'Scikit-learn', 'TensorFlow', 'Keras', 'Random Forest', 'LLMs', 'Prompt Engineering'],
  },
  {
    icon: '⚙️',
    category: 'Web & Backend',
    title: 'Full-Stack',
    tags: ['Flask', 'Django', 'Express.js', 'Spring Boot', 'MySQL', 'MongoDB', 'PostgreSQL', 'REST APIs', 'GraphQL'],
  },
  {
    icon: '☁️',
    category: 'Tools & DevOps',
    title: 'Cloud & Tooling',
    wide: true,
    tags: ['Git', 'GitHub', 'GitLab', 'AWS', 'Docker', 'CI/CD', 'Figma', 'Leaflet.js'],
  },
];

// Stagger classes for each bento card
const revealVariants = ['reveal-left', 'reveal', 'reveal-right', 'reveal-scale'];

function SkillCard({ group, idx }) {
  const fillRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            fillRefs.current.forEach((el, i) => {
              if (el) setTimeout(() => el.classList.add('animate'), i * 150);
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );
    const card = fillRefs.current[0]?.closest('.card');
    if (card) observer.observe(card);
    return () => observer.disconnect();
  }, []);

  const revealClass = revealVariants[idx % revealVariants.length];

  return (
    <div
      className={`card ${revealClass} ${group.wide ? 'card--wide' : ''}`}
      style={{ padding: '32px' }}
    >
      <div className="skill-group__icon">{group.icon}</div>
      <p className="skill-group__title">{group.category}</p>
      <h3 className="skill-group__name">{group.title}</h3>

      {group.bars && (
        <div style={{ marginTop: '8px' }}>
          {group.bars.map((bar, bIdx) => (
            <div className="skill-item" key={bar.name}>
              <div className="skill-item__header">
                <span className="skill-item__name">{bar.name}</span>
                <span className="skill-item__pct">{bar.pct}%</span>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill"
                  ref={(el) => (fillRefs.current[bIdx] = el)}
                  style={{ width: `${bar.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {group.tags && (
        <div className="skills__tags">
          {group.tags.map((t) => (
            <span className="tag" key={t}>{t}</span>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Skills() {
  return (
    <section className="section-shell" id="skills">
      <div className="container">
        <div style={{ marginBottom: '56px' }}>
          <p className="section-label reveal-left">Technical Arsenal</p>
          <h2 className="section-title reveal-rise">The Quantum Stack</h2>
        </div>
        <div className="skills__bento">
          {skillGroups.map((g, i) => (
            <SkillCard group={g} idx={i} key={g.title} />
          ))}
        </div>
      </div>
    </section>
  );
}
