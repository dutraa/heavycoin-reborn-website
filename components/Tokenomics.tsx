const stats = [
  { label: 'Core identity', value: 'HEFTY1 legacy' },
  { label: 'Governance angle', value: 'You decide' },
  { label: 'Consensus direction', value: 'PoW + PoS hybrid' },
  { label: 'Positioning', value: 'Security-oriented revival' },
];

export function Tokenomics() {
  return (
    <section className="section" id="tokenomics">
      <div className="container">
        <div className="section-heading">
          <div className="section-tag">Tokenomics and positioning</div>
          <h2>Tell the economic story without overcommitting too early.</h2>
          <p>
            These blocks are phrased so you can refine details later as the project evolves, while the
            page still looks complete right now.
          </p>
        </div>

        <div className="tokenomics-layout">
          <div className="glow-card chart-card">
            <div className="ring-chart" aria-hidden="true">
              <div className="ring-center">HVC</div>
            </div>
            <p>
              Use this area later for emissions, staking allocation, treasury splits, validator rewards,
              or community governance metrics.
            </p>
          </div>

          <div className="metrics-list">
            {stats.map((stat) => (
              <div key={stat.label} className="metric-row">
                <span>{stat.label}</span>
                <strong>{stat.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
