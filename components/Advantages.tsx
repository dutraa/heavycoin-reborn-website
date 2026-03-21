const cards = [
  {
    title: 'Premium first impression',
    text: 'A more modern hero, better spacing, glassmorphism panels, and a stronger visual rhythm make the project feel intentional.',
  },
  {
    title: 'Easy to deploy',
    text: 'The project uses the Next.js App Router and is structured for a straightforward GitHub-to-Vercel flow.',
  },
  {
    title: 'Ready to extend',
    text: 'You can layer in countdowns, live chain stats, docs pages, governance proposals, or partner integrations later.',
  },
  {
    title: 'Built for narrative',
    text: 'The sections help explain legacy, purpose, and roadmap without feeling like a rough placeholder landing page.',
  },
];

export function Advantages() {
  return (
    <section className="section" id="advantages">
      <div className="container">
        <div className="section-heading">
          <div className="section-tag">Why this version is better</div>
          <h2>More than a starter. This feels like a real launch site.</h2>
          <p>
            The baseline you shared had good bones. This version sharpens the brand, simplifies the
            build, and gives you a cleaner runway for future features.
          </p>
        </div>

        <div className="card-grid four-up">
          {cards.map((card) => (
            <article key={card.title} className="info-card glow-card">
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
