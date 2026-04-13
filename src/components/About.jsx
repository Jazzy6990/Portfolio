export default function About() {
  const stats = [
    { num: '2+',  label: 'Years Coding'      },
    { num: '5+',  label: 'Projects Built'    },
    { num: '87%', label: 'ML Model Accuracy' },
    { num: '2nd', label: 'Hackathon Prize'   },
  ];

  const values = [
    'Continuous Learning',
    'Collaborative Problem-Solving',
    'Impactful Technology',
    'Clean Architecture',
  ];

  return (
    <section className="section-shell section-tint" id="about">
      <div className="container">
        <div className="about__grid">
          {/* Left */}
          <div>
            <p className="section-label reveal-left">The Persona</p>
            <h2 className="section-title reveal-rise" style={{ marginBottom: '16px' }}>
              Architecting<br />the future.
            </h2>

            {/* Stats — each box staggered via sibling rule */}
            <div className="about__stats">
              {stats.map((s) => (
                <div className="about__stat-box reveal-scale" key={s.label}>
                  <div className="about__stat-num">{s.num}</div>
                  <div className="about__stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right */}
          <div className="about__bio">
            <p className="reveal-right">
              I'm a Computer Science undergraduate at Siksha 'O' Anusandhan University,
              passionate about leveraging artificial intelligence to solve meaningful
              problems. My journey combines a strong foundation in data structures and
              algorithms with hands-on experience in AI/ML systems and full-stack web
              development.
            </p>
            <p className="reveal-right">
              I thrive on transforming complex technical challenges into elegant solutions —
              whether building predictive models for disaster management or creating
              responsive web applications — balancing academic coursework with industry
              internships to bridge theory and practice.
            </p>
            <div className="about__values reveal">
              {values.map((v) => (
                <span className="tag" key={v}>{v}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
