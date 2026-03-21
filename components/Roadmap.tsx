const phases = [
  {
    phase: 'Phase 01',
    title: 'Narrative and site launch',
    text: 'Publish the branded landing page, refine messaging, establish social links, and collect early community interest.',
  },
  {
    phase: 'Phase 02',
    title: 'Fork preparation',
    text: 'Document the network story, finalize technical direction, and turn milestone messaging into a public roadmap.',
  },
  {
    phase: 'Phase 03',
    title: 'Community activation',
    text: 'Add docs, FAQs, governance explainers, countdown components, and calls to action for holders and builders.',
  },
  {
    phase: 'Phase 04',
    title: 'Product expansion',
    text: 'Extend the site with dashboards, wallet hooks, validator resources, launch metrics, and governance surfaces.',
  },
];

export function Roadmap() {
  return (
    <section className="section" id="roadmap">
      <div className="container">
        <div className="section-heading">
          <div className="section-tag">Roadmap</div>
          <h2>A clean roadmap section that can grow with the project.</h2>
        </div>

        <div className="timeline">
          {phases.map((item) => (
            <article key={item.phase} className="timeline-item glow-card">
              <span>{item.phase}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
