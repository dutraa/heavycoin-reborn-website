const links = [
  { label: 'X / Twitter', value: '@HeavyCoinReborn' },
  { label: 'Telegram', value: 'Community hub coming soon' },
  { label: 'Docs', value: 'Expandable from this codebase' },
];

export function Community() {
  return (
    <section className="section" id="community">
      <div className="container community-panel glow-card">
        <div>
          <div className="section-tag">Community</div>
          <h2>Turn attention into action.</h2>
          <p>
            This call-to-action block is designed to convert visitors into followers, testers, or early
            contributors. Swap in real links when ready.
          </p>
        </div>

        <div className="community-links">
          {links.map((item) => (
            <div key={item.label} className="community-link">
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </div>
          ))}
          <a className="button button-primary" href="mailto:hello@example.com">
            Contact the team
          </a>
        </div>
      </div>
    </section>
  );
}
