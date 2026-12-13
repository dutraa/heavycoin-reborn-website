const milestones = [
  { n: '01', title: 'Local prototype', body: 'Test the revival design in a controlled local environment.', stage: 'Engineering' },
  { n: '02', title: 'Multi-node checks', body: 'Verify that independent nodes agree on checkpoints and reject insufficient signatures.', stage: 'Engineering' },
  { n: '03', title: 'Public testnet', body: 'Open participation after multi-node checks and publish setup instructions.', stage: 'Planned' },
  { n: '04', title: 'Mainnet decision', body: 'Review testnet results before announcing any activation date or block height.', stage: 'Not scheduled' },
];

const links = [
  { id: 'about', name: 'Legacy' },
  { id: 'advantages', name: 'Design' },
  { id: 'roadmap', name: 'Roadmap' },
  { id: 'community', name: 'Resources' },
];

function Mark({ className }: { className: string }) {
  return <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M13 10h7v11h8V10h7v28h-7V27h-8v11h-7z" fill="currentColor"/><path d="M8 9v30m32-30v30" stroke="currentColor" strokeWidth="1" opacity=".45"/></svg>;
}

function Instrument() {
  return (
    <div className="instrument">
      <div className="instrument-cap"><span>HVC / DESIGN NOTES</span><span>FIG. 01</span></div>
      <div className="emblem" aria-hidden="true">
        <svg viewBox="0 0 350 290" fill="none" className="dial">
          <defs><radialGradient id="core"><stop stopColor="#b16d38" stopOpacity=".34"/><stop offset="1" stopColor="#b16d38" stopOpacity="0"/></radialGradient><linearGradient id="ring" x1="72" y1="40" x2="300" y2="290" gradientUnits="userSpaceOnUse"><stop stopColor="#f7c397"/><stop offset=".49" stopColor="#77503b"/><stop offset="1" stopColor="#e19c66"/></linearGradient></defs>
          <circle cx="175" cy="145" r="133" fill="url(#core)"/>
          <path d="M15 145h320M175 5v280M59 29l232 232M291 29 59 261" stroke="#625144" strokeDasharray="2 6" opacity=".75"/>
          <circle cx="175" cy="145" r="127" stroke="#65554b" strokeDasharray="1 6"/>
          <circle cx="175" cy="145" r="112" stroke="url(#ring)"/>
          <circle cx="175" cy="145" r="104" stroke="#70523c" strokeDasharray="2 5"/>
          <path d="M175 53l80 46v92l-80 46-80-46V99z" fill="#201914" stroke="url(#ring)" strokeWidth="2"/>
          <path d="M175 64l71 41v80l-71 41-71-41v-80z" stroke="#6f4d37"/>
          <path d="M175 53v11m80 35-9 6m9 86-9-6m-71 52v-11m-80-35 9-6m-9-86 9 6" stroke="#d29a70"/>
          <path d="M143 105h16v33h32v-33h16v80h-16v-32h-32v32h-16z" fill="url(#ring)"/>
          <path d="M130 105v80m90-80v80" stroke="#855d43"/>
        </svg>
      </div>
      <div className="instrument-label"><span>01 / MINERS PRODUCE BLOCKS</span><span>02 / PROPOSED STAKE CHECKPOINTS</span></div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#content">Skip to content</a>
      <header className="site-header" id="top">
        <div className="shell header-inner">
          <a className="brand" href="#top"><Mark className="brand-mark"/><span>HEAVYCOIN <small>REBORN</small></span></a>
          <nav aria-label="Primary">{links.map(({ id, name }) => <a key={id} href={'#' + id}>{name}</a>)}</nav>
        </div>
      </header>
      <main id="content">
        <section className="hero shell" aria-labelledby="hero-title">
          <div>
            <p className="tag status"><span/> Revival in development</p>
            <h1 id="hero-title">HeavyCoin<br/><em>Reborn.</em></h1>
            <p className="lede">A community-led revival of the 2014 proof-of-work coin that put block rewards to a vote.</p>
            <div className="actions"><a className="button primary" href="#roadmap">See the roadmap <span aria-hidden="true">↓</span></a><a className="button" href="#advantages">Read the design</a></div>
          </div>
          <Instrument/>
        </section>
        <section className="spec-strip" aria-label="Project at a glance"><div className="shell spec-grid">
          <div><small>01 / ORIGINAL LAUNCH</small><strong>2014</strong></div>
          <div><small>02 / MINING ROOTS</small><strong>HEFTY1</strong></div>
          <div><small>03 / REVIVAL DESIGN</small><strong>Hybrid PoW / PoS</strong></div>
        </div></section>
        <section className="shell section split" id="about">
          <div><p className="tag">01 / THE LEGACY</p><h2>A coin that asked miners to vote.</h2></div>
          <div><p>HeavyCoin’s original design combined HEFTY1 proof-of-work mining with miner voting on block rewards. The revival starts with those two ideas and explores how to add a second layer for checkpoint verification.</p><a className="text-link" href="https://heavycoin.github.io/about.html">Read the original project history <span aria-hidden="true">↗</span></a></div>
        </section>
        <section className="band" id="advantages"><div className="shell section">
          <p className="tag">02 / THE PROPOSED DESIGN</p><h2>Mining and checkpoints, with distinct roles.</h2>
          <div className="cards">
            <article><p className="tag">01 / PROOF OF WORK</p><h3>Miners produce blocks.</h3><p>The proposal keeps HEFTY1 mining as the way new blocks are made.</p></article>
            <article><p className="tag">02 / PROOF OF STAKE</p><h3>Stakers sign checkpoints.</h3><p>A proposed staking layer would verify checkpoints. Independent nodes need to agree before the design is ready for public testing.</p></article>
            <article id="tokenomics"><p className="tag">03 / GOVERNANCE</p><h3>Block rewards stay in the conversation.</h3><p>The revival takes inspiration from HeavyCoin’s original on-chain reward vote. Any new network rules should be tested before activation.</p></article>
          </div>
        </div></section>
        <section className="shell section" id="roadmap">
          <p className="tag">03 / RELEASE PATH</p><h2>Test first. Announce after.</h2>
          <p className="section-intro">These are milestones, not launch dates. The proposed upgrade is not presented as live.</p>
          <ol className="timeline">{milestones.map(item => <li key={item.n}><span className="step">{item.n}</span><div><h3>{item.title}</h3><p>{item.body}</p></div><span className="stage">{item.stage}</span></li>)}</ol>
        </section>
        <section className="band" id="community"><div className="shell section split">
          <div><p className="tag">04 / RESOURCES</p><h2>Start with the original.</h2></div>
          <div><p>The original HeavyCoin site is a historical reference. Its old downloads and service listings aren’t revival instructions.</p><div className="actions"><a className="button" href="https://heavycoin.github.io/">Original site <span aria-hidden="true">↗</span></a><a className="button" href="https://github.com/heavycoin/heavycoin">Original code <span aria-hidden="true">↗</span></a></div></div>
        </div></section>
      </main>
      <footer className="site-footer"><div className="shell footer-inner"><a className="brand" href="#top"><Mark className="brand-mark"/><span>HEAVYCOIN <small>REBORN</small></span></a><span>Project overview · In development</span></div></footer>
    </>
  );
}
