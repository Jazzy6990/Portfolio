const awards = [
  {
    year: '2025',
    title: 'Smart India Hackathon',
    subtitle: 'Journey Participant — AI for Disaster Management',
    desc: 'Selected among top teams nationwide to develop AI-powered solutions for disaster prediction and management. Project focused on early warning systems using satellite imagery and ML algorithms for the Rockfall Predictor.',
    reveal: 'reveal-left',
  },
  {
    year: '2024',
    title: 'Xensis Project Fair',
    subtitle: '2nd Prize Winner — CityScout',
    desc: 'Awarded second place for innovative city navigation application among 50+ student projects. Key features included real-time routing, traffic prediction, and multi-modal transit integration using React Native.',
    reveal: 'reveal-right',
  },
];

export default function Awards() {
  return (
    <section className="section-shell section-tint" id="awards">
      <div className="container">
        <div style={{ marginBottom: '56px' }}>
          <p className="section-label reveal-left">Recognition</p>
          <h2 className="section-title reveal-rise">Honors & Awards</h2>
        </div>

        <div className="awards__grid">
          {awards.map((a) => (
            <div className={`card award-card ${a.reveal}`} key={a.title}>
              <p className="award-card__year">{a.year}</p>
              <h3 className="award-card__title">{a.title}</h3>
              <p className="award-card__subtitle">{a.subtitle}</p>
              <p className="award-card__desc">{a.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
