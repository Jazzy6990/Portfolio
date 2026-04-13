export default function FeaturedProject() {
  const metrics = [
    { icon: '⚡', value: '87%',       label: 'Prediction Accuracy'    },
    { icon: '⏱️', value: 'Real-Time', label: 'IoT Sensor Integration' },
    { icon: '📊', value: 'Live',      label: 'Interactive Risk Maps'  },
  ];

  const stack = [
    'Python', 'Random Forest', 'Flask API',
    'Pandas', 'Scikit-learn', 'Leaflet.js',
  ];

  return (
    <section className="section-shell section-tint" id="work">
      <div className="container">
        <div style={{ marginBottom: '48px' }}>
          <p className="section-label reveal-left">Flagship Project</p>
          <h2 className="section-title reveal-rise">AI Rockfall Predictor</h2>
        </div>

        {/* Main card — blur-in for drama */}
        <div className="featured__wrap reveal-blur">
          <div className="featured__img-wrap">
            <img
              src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=1400&q=80"
              alt="Geological terrain visualization"
            />
            <div className="featured__overlay" />
          </div>

          <div className="featured__content">
            <div className="featured__badges">
              <span className="badge badge--electric">SIH 2025</span>
              <span className="badge badge--outline">Active System</span>
              <span className="badge badge--outline">Open Source</span>
            </div>

            <h3 className="featured__title">
              AI Rockfall Predictor<br />for Open Pit Mines
            </h3>

            <p className="featured__desc">
              An ML-powered system that predicts rockfall risk in open-pit mining operations
              by analyzing geological parameters — slope angle, rock composition, weather
              conditions, and historical incident data. Processes real-time sensor data and
              provides risk probability scores, enabling proactive safety measures.
            </p>

            {/* Metrics — each staggered via sibling rule */}
            <div className="featured__metrics">
              {metrics.map((m) => (
                <div className="featured__metric reveal-scale" key={m.label}>
                  <div className="featured__metric-icon">{m.icon}</div>
                  <div className="featured__metric-value">{m.value}</div>
                  <div className="featured__metric-label">{m.label}</div>
                </div>
              ))}
            </div>

            <div className="featured__stack reveal">
              {stack.map((t) => (
                <span className="tag" key={t}>{t}</span>
              ))}
            </div>

            <div className="reveal" style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              <a
                className="btn-primary"
                href="https://github.com/vishalshobhit"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub Repository <span className="btn-arrow">→</span>
              </a>
              <a className="btn-outline" href="#contact">
                Discuss Project
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
