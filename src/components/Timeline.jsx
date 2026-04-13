const experience = [
  {
    year: '2024',
    role: 'Java Development Intern',
    org: 'Pinnacle Labs',
    bullets: [
      'Developed desktop applications using Java, OOP principles, and GUI frameworks',
      'Built robust backend systems with multithreading and database integration',
      'Collaborated with cross-functional teams to deliver scalable solutions',
      'Refactored legacy code to improve maintainability and performance',
    ],
    active: true,
  },
  {
    year: '2024',
    role: 'AI Training & Internship',
    org: 'Triple One Solutions',
    bullets: [
      'Mastered AI/ML fundamentals — supervised and unsupervised learning',
      'Built predictive models using real-world datasets and problem scenarios',
      'Worked with NumPy, Pandas, and Scikit-learn for data pipelines',
      'Applied data preprocessing, model evaluation, and optimization techniques',
    ],
    active: false,
  },
];

const education = [
  {
    year: '2023 – 2027',
    role: 'B.Tech Computer Science & Engineering',
    org: "Siksha 'O' Anusandhan University",
    bullets: [
      'Specializing in AI/ML, backend development, and software engineering',
      'Active participant in national-level hackathons and project fairs',
    ],
    active: true,
  },
  {
    year: '2023',
    role: 'Class XII — Science',
    org: 'Higher Secondary Education',
    bullets: ['Physics, Chemistry, Mathematics, Computer Science'],
    active: false,
  },
  {
    year: '2021',
    role: 'Class X — Secondary',
    org: 'Secondary School',
    bullets: ['Foundation in mathematics and logical reasoning'],
    active: false,
  },
];

// Alternate left/right per item for a zigzag reveal
function TimelineItem({ item, side }) {
  const revealClass = side === 'left' ? 'reveal-left' : 'reveal-right';
  return (
    <div className={`timeline-item ${revealClass}`}>
      <div className="timeline-line" />
      <div
        className="timeline-dot"
        style={{
          background: item.active ? 'var(--electric)' : 'rgba(0,200,255,0.3)',
          boxShadow: item.active ? '0 0 14px var(--electric-glow)' : 'none',
        }}
      />
      <p className="timeline-item__year">{item.year}</p>
      <h4 className="timeline-item__role">{item.role}</h4>
      <p className="timeline-item__org">{item.org}</p>
      <ul className="timeline-item__bullets">
        {item.bullets.map((b) => <li key={b}>{b}</li>)}
      </ul>
    </div>
  );
}

export default function Timeline() {
  return (
    <section className="section-shell section-tint" id="timeline">
      <div className="container">
        <div style={{ marginBottom: '64px' }}>
          <p className="section-label reveal-left">The Journey</p>
          <h2 className="section-title reveal-rise">Experience & Education</h2>
        </div>

        <div className="exp-edu__grid">
          <div className="exp-edu__col">
            <h3 className="reveal-left">Professional Experience</h3>
            {experience.map((item, i) => (
              <TimelineItem key={item.role} item={item} side={i % 2 === 0 ? 'left' : 'right'} />
            ))}
          </div>

          <div className="exp-edu__col">
            <h3 className="reveal-right">Education</h3>
            {education.map((item, i) => (
              <TimelineItem key={item.role} item={item} side={i % 2 === 0 ? 'right' : 'left'} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
