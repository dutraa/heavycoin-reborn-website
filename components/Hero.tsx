const highlights = [
  'Hybrid PoW/PoS direction',
  'Governance-first revival',
  'Vercel-ready launch site',
];

export function Hero() {
  return (
    <section className="hero section" id="top">
      <div className="container hero-grid">
        <div>
          <div className="eyebrow">Legacy crypto. Modern presentation.</div>
          <h1>
            Risen. Resistant. <span>Rewarding.</span>
          </h1>
          <p className="hero-copy">
            HeavyCoin Reborn reintroduces the story of a classic community coin with a more premium,
            trustworthy presentation—built to look sharp on Vercel from day one and ready to evolve
            into a full product site, wallet portal, or launch dashboard.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#tokenomics">
              Explore the vision
            </a>
            <a className="button button-secondary" href="#roadmap">
              View roadmap
            </a>
          </div>

          <ul className="pill-row" aria-label="Key selling points">
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="hero-card-wrapper">
          <div className="hero-card glow-card">
            <div className="stat-grid">
              <div>
                <span>Consensus</span>
                <strong>Hybrid</strong>
              </div>
              <div>
                <span>Story</span>
                <strong>Community-Led</strong>
              </div>
              <div>
                <span>Focus</span>
                <strong>Security + Voting</strong>
              </div>
              <div>
                <span>Launch Stack</span>
                <strong>Next.js + Vercel</strong>
              </div>
            </div>

            <div className="fork-panel">
              <p>Target milestone</p>
              <h3>Hard Fork Activation</h3>
              <strong>Late April 2026</strong>
              <span>Use this panel later for a live countdown or network status widget.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
