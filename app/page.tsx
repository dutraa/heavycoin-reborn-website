const milestones = [
  { n: '01', title: 'Phase 1: Local prototype', body: 'Hybrid PoS MVP specification locked. HEFTY1 local mining and UTXO maturity proof of concept passed in Q4 2026.', stage: 'Complete', tags: [] },
  { n: '02', title: 'Phase 2: Checkpoint authentication', body: 'Real ECDSA authentication, strictly greater-than-50% quorum finality, reorganization protection and restart persistence verified on regtest.', stage: 'Complete', tags: ['phase2-regtest-v1'] },
  { n: '03', title: 'Phase 3: Consensus baseline', body: 'Steps 1 through 7D complete as of December 22, 2026. All 9/9 regtest suites passing through phase3-settlement-v1.', stage: 'Complete', tags: [] },
  { n: '04', title: 'Phase 4: Unified daemon integration and testnet prep', body: 'Steps 8A to 8E: unify the heavycoind consensus path with atomic committee snapshots and the 84M RPC cap; integrate live multi-node socket P2P; add operator staking, voting, committee and treasury RPCs; implement the 2014 snapshot Merkle claim protocol; benchmark at scale toward a Public Testnet RC.', stage: 'Up next', tags: [] },
  { n: '05', title: 'Q2 2027: Public testnet', body: 'Target: full binaries, faucet, eight weeks of testing and a bug bounty.', stage: 'Planned', tags: [] },
  { n: '06', title: 'Q3 2027: Mainnet activation', body: 'Target: clean-slate genesis with reserved legacy snapshot allocation, subject to testnet results and a minimum of six weeks of public notice.', stage: 'Planned', tags: [] },
];

const phaseThree = [
  ['phase3-certs-v1', 'Historical certificate verification from genesis.'],
  ['phase3-p2sh-v1', 'Canonical P2PKH-only staking and the v2 crypto-agility seam.'],
  ['phase3-index-v1', 'Atomic LevelDB incremental stake index.'],
  ['phase3-maturity-v1', 'Locked 21-day maturity, 84-day age cap and checked 128-bit weight math.'],
  ['phase3-monetary-audit-v1', 'Legacy 2014 monetary audit.'],
  ['phase3-issuance-v1', 'Branch-local 84M issuance cap enforcement and correction of the legacy supply-ceiling deadlock.'],
  ['phase3-voting-v1', 'Dual-chamber 3,600-block reward voting and v3 certificate ballots.'],
  ['phase3-splits-v1', '10/54/36 subsidy, 20/48/32 fee split and Stage 1 P2SH treasury.'],
  ['phase3-settlement-v1', 'PoW-bound top-256 committee and anti-trimming deferred staker settlement.'],
];

const links = [
  { id: 'about', name: 'Legacy' },
  { id: 'advantages', name: 'Design' },
  { id: 'tokenomics', name: 'Tokenomics' },
  { id: 'roadmap', name: 'Roadmap' },
  { id: 'community', name: 'Resources' },
];

const specs = [
  ['Block production', 'HEFTY1 PoW, designed to resist ASIC specialization and support CPU/GPU mining. Target block interval: 2 minutes.'],
  ['Finality', 'Mandatory PoS finality checkpoints every 5 blocks; signatures use ECDSA secp256k1 (scheme 0x00).'],
  ['MVP staking eligibility', 'Canonical unspent P2PKH outputs only. P2SH is valid for normal transactions but has zero staking weight.'],
  ['Minimum stake', '100 HVC per UTXO.'],
  ['Minimum maturity', '21 days (15,120 blocks); mined outputs must also satisfy standard 100-block coinbase maturity.'],
  ['Age weight cap', '84 days (60,480 blocks).'],
  ['Committee', 'PoW-bound deterministic top 256 eligible UTXOs, ranked by exact 320-bit integer math.'],
  ['Quorum', 'Strictly greater than 50% of selected committee weight.'],
  ['Certificate', 'Version 3, maximum 64 KB and 256 signers.'],
  ['Settlement', 'Deferred certificate-based settlement within a 50-block lag window; payouts mature after 100 blocks.'],
];

function SplitCard({ title, description, shares }: { title: string; description: string; shares: { label: string; percent: number; detail: string }[] }) {
  return (
    <article className="allocation-card">
      <h3>{title}</h3><p>{description}</p>
      <div className="allocation-bar" aria-hidden="true">{shares.map((share, index) => <span key={share.label} className={`allocation-part shade-${index}`} style={{width: `${share.percent}%`}}/>)}</div>
      <dl className="allocation-list">{shares.map(share => <div key={share.label}><dt>{share.label}</dt><dd><strong>{share.percent}%</strong><p>{share.detail}</p></dd></div>)}</dl>
    </article>
  );
}

function Mark({ className }: { className: string }) {
  return <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M13 10h7v11h8V10h7v28h-7V27h-8v11h-7z" fill="currentColor"/><path d="M8 9v30m32-30v30" stroke="currentColor" strokeWidth="1" opacity=".45"/></svg>;
}

function Instrument() {
  return (
    <div className="instrument">
      <div className="instrument-cap"><span>HVC / CONSENSUS BASELINE</span><span>FIG. 01</span></div>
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
      <div className="instrument-label"><span>01 / MINERS PRODUCE BLOCKS</span><span>02 / STAKERS SIGN CHECKPOINTS</span></div>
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
            <p className="tag status"><span/> Phase 3 complete / 9 of 9 regtest suites</p>
            <h1 id="hero-title">HeavyCoin<br/><em>Reborn.</em></h1>
            <p className="lede">A community-led revival of the 2014 proof-of-work coin that put block rewards to a vote. The hybrid consensus baseline is verified on regtest; unified daemon integration comes next.</p>
            <div className="actions"><a className="button primary" href="#roadmap">See the roadmap <span aria-hidden="true">↓</span></a><a className="button" href="#advantages">Read the design</a></div>
          </div>
          <Instrument/>
        </section>
        <section className="spec-strip" aria-label="Project at a glance"><div className="shell spec-grid">
          <div><small>01 / LIFETIME ISSUANCE CAP</small><strong>84M HVC</strong></div>
          <div><small>02 / BLOCK TARGET</small><strong>2 minutes</strong></div>
          <div><small>03 / FINALITY CHECKPOINT</small><strong>Every 5 blocks</strong></div>
        </div></section>
        <section className="shell section split" id="about">
          <div><p className="tag">01 / THE LEGACY</p><h2>A coin that asked miners to vote.</h2></div>
          <div><p>HeavyCoin’s original design combined HEFTY1 proof-of-work mining with miner voting on block rewards. The revival retains those ideas while adding stake-authenticated finality and a dual-chamber reward vote. The new rules are verified in the local consensus baseline, not yet activated on mainnet.</p><a className="text-link" href="https://heavycoin.github.io/about.html">Read the original project history <span aria-hidden="true">↗</span></a></div>
        </section>
        <section className="band" id="advantages"><div className="shell section">
          <p className="tag">02 / CONSENSUS DESIGN</p><h2>Mining and checkpoints, with distinct roles.</h2>
          <p className="section-intro">Locked MVP specifications as of December 22, 2026. Phase 3 is complete on regtest; these are not live mainnet parameters yet.</p>
          <div className="cards">
            <article><p className="tag">01 / PROOF OF WORK</p><h3>Miners produce blocks.</h3><p>Hybrid consensus keeps HEFTY1 proof-of-work with two-minute target blocks. HEFTY1 is designed to be ASIC-resistant and CPU/GPU-friendly.</p></article>
            <article><p className="tag">02 / PROOF OF STAKE</p><h3>Stakers sign checkpoints.</h3><p>Mandatory checkpoints every five blocks use real ECDSA secp256k1 signatures. A deterministic committee must reach strictly more than half of its selected weight.</p></article>
            <article><p className="tag">03 / GOVERNANCE</p><h3>Block rewards stay in the conversation.</h3><p>Miners and stake-weighted stakers each control half of the reward vote. The voting cycle is 3,600 blocks, approximately five days.</p></article>
          </div>
          <h3 className="subheading">Protocol specifications</h3>
          <dl className="spec-list">{specs.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          <h3 className="subheading" id="staking">Staking and checkpoint mechanics</h3>
          <div className="detail-grid">
            <article><h3>Canonical staking outputs</h3><p>Only unspent pay-to-public-key-hash (P2PKH) outputs qualify at MVP. Pay-to-script-hash (P2SH) remains usable for normal transactions but carries zero staking weight, so unrevealed or unsupported redeem scripts cannot inflate the quorum denominator. Verified P2SH multisig staking is deferred to post-MVP governance.</p></article>
            <article><h3>Capped integer weight</h3><p>A UTXO must hold at least 100 HVC and reach 21 days (15,120 blocks) of age. Freshly mined coins must satisfy both coinbase maturity and the stake-age rule.</p><code className="formula">floor(value_in_base_units / 100,000,000) * min(depth, 60,480)</code><p>The 84-day age cap prevents indefinitely dormant outputs from accumulating unlimited age weight.</p></article>
            <article><h3>PoW-bound committee</h3><p>At each checkpoint, rank eligible outpoints by the ratio (h + 1) / weight using exact 320-bit integer cross-multiplication. The hash binds the domain <code>HVC/committee/v1</code>, checkpoint height, HEFTY1 PoW block hash and outpoint, preventing advance grinding against known selection entropy. Select up to 256.</p><code className="formula">2 * verified_weight &gt; committee_weight</code><p>If 256 or fewer UTXOs qualify, the committee is the entire eligible pool. The maturity reset and capped age ramp support an anti-Sybil design goal; above 256 eligible UTXOs, splitting can change selection and payouts through displacement. Payout invariance is not guaranteed.</p></article>
            <article><h3>Certificates and crypto-agility</h3><p>Version 3 certificates include a one-byte <code>sig_scheme</code> and variable-length signature buffers. Scheme <code>0x00</code> is ECDSA secp256k1; unknown bytes fail closed. This seam enables future post-quantum hybrid signatures without changing historical verification. Those signatures are not an MVP feature.</p><p>Certificates are bounded to 64 KB and 256 signers. A 40-byte coinbase <code>OP_RETURN</code> commits to the certificate; the full payload is validated in a deterministic block extension.</p><code className="formula">&quot;HVC_CERT&quot; || Hash(cert_wire)</code></article>
            <article className="wide"><h3>Anti-trimming staker settlement</h3><p>Rewards accrue to the consensus-tracked <code>pending_staker</code> balance and settle via verified certificates within a 50-block lag window. Each selected candidate has a fixed slice of the pot at checkpoint height H:</p><code className="formula">floor(pot_at_H * w_i / committee_weight)</code><p>Unsigned slices and rounding dust stay in <code>pending_staker</code>, not with miners or other signers. This removes the direct payout incentive to censor additional signatures. Settlement uses each signer&apos;s historical P2PKH script at H, even if the original UTXO was spent before settlement. Payouts inherit standard 100-block coinbase maturity.</p></article>
          </div>
        </div></section>
        <section className="shell section" id="tokenomics">
          <p className="tag">03 / TOKENOMICS AND GOVERNANCE</p><h2>Bounded issuance. Community reward voting.</h2>
          <div className="detail-grid">
            <article><h3>84,000,000 HVC lifetime cap</h3><p>Clean-slate genesis with a one-time reserved allocation for proven 2014-era holders. Signed-message Merkle claims require no KYC and have a 24-month claim window. Unclaimed reserve remains permanently unminted. Fee burns reduce circulating supply without restoring minting capacity.</p></article>
            <article><h3>Dual-chamber reward voting</h3><p>Every 3,600 blocks (about five days), non-overlapping voting periods compute a 50/50 split between PoW miners and stake-weighted PoS stakers using integer-only math. The permanent ballot range is 0 to 1,024 HVC. Stakers may explicitly abstain, so a 0 HVC ballot is a real deflationary vote. If staker quorum is missed, the prior rate carries over unclipped.</p></article>
          </div>
          <div className="detail-grid">
            <SplitCard title="Block subsidy" description="Treasury allocation first, followed by the miner and staker split of the remaining 90%." shares={[
              {label:'Community treasury',percent:10,detail:'Stage 1 MVP: consensus-locked P2SH multisig at coinbase vout[1]. Stage 2 post-MVP: staker-governed on-chain consensus treasury account.'},
              {label:'PoW miners',percent:54,detail:'60% of the remaining 90%, for HEFTY1 block production.'},
              {label:'PoS stakers',percent:36,detail:'40% of the remaining 90%, accrued in pending_staker and settled via certificates.'},
            ]}/>
            <SplitCard title="Transaction fees" description="A permanent fee burn, with the rest distributed to miners and stakers." shares={[
              {label:'Permanent burn',percent:20,detail:'Stateless floor(F/5), deducted from allowable coinbase payouts without an extra burn output. Burns never reopen issuance capacity.'},
              {label:'PoW miners',percent:48,detail:'Miner share of transaction fees.'},
              {label:'PoS stakers',percent:32,detail:'Staker share of transaction fees, accrued for certificate settlement.'},
            ]}/>
          </div>
        </section>
        <section className="band" id="roadmap"><div className="shell section">
          <p className="tag">04 / RELEASE PATH</p><h2>Test first. Announce after.</h2>
          <p className="section-intro">Engineering status as of December 22, 2026. Phases 1 to 3 are complete on regtest (9/9 suites passing). Phase 4 is next. The 2027 dates are targets, not guarantees or a live network launch.</p>
          <ol className="timeline">{milestones.map(item => <li key={item.n}><span className="step">{item.n}</span><div><h3>{item.title}</h3><p>{item.body}</p>{item.tags.map(tag => <code className="release-tag" key={tag}>{tag}</code>)}{item.n === '03' && <details className="phase-details"><summary>View completed Phase 3 milestones</summary><ul>{phaseThree.map(([tag, body]) => <li key={tag}><code>{tag}</code><span>{body}</span></li>)}</ul></details>}</div><span className={`stage ${item.stage === 'Complete' ? 'stage-complete' : ''}`}>{item.stage}</span></li>)}</ol>
        </div></section>
        <section className="shell section" id="whitepaper">
          <p className="tag">05 / WHITEPAPER SUMMARY</p><h2>The consensus baseline, in plain language.</h2>
          <p className="section-intro">The December 22, 2026 specification combines HEFTY1 mining with P2PKH-only checkpoint staking, capped stake weight, a PoW-bound committee and deferred, certificate-based settlement. It also defines the 84 million HVC lifetime issuance cap, dual-chamber voting, treasury allocation and permanent fee burn. Phase 3 completes the regtest consensus baseline; unified daemon integration, public testnet and mainnet activation remain separate milestones.</p>
          <div className="actions"><a className="button" href="#staking">Staking specification</a><a className="button" href="#tokenomics">Tokenomics</a><a className="button" href="#roadmap">Build tracker</a></div>
          <h3 className="subheading" id="faq">Frequently asked questions</h3>
          <div className="faq">
            <details><summary>Is the upgraded network live?</summary><p>No. Phase 3 is complete on regtest with all nine suites passing. Phase 4 integrates the daemon and prepares public testing. Staking, voting and legacy claims are not available on a public revival network yet.</p></details>
            <details><summary>Can I stake from P2SH?</summary><p>Not in the MVP. P2SH is valid for transfers, but only canonical unspent P2PKH outputs count toward stake weight. Verified P2SH multisig staking is deferred.</p></details>
            <details><summary>Does splitting HVC into multiple outputs guarantee the same reward?</summary><p>No. Maturity resets and the 84-day cap help discourage fragmentation. With more than 256 eligible outputs, committee membership and payouts may change when outputs are split.</p></details>
            <details><summary>How are legacy holders included?</summary><p>The clean-slate genesis plans a one-time reserve for verified 2014-era holders, claimable by signed-message Merkle proofs without KYC for 24 months. Phase 4 includes implementing the claim protocol. Any unclaimed allocation stays permanently unminted.</p></details>
            <details><summary>Can burned fees be minted again?</summary><p>No. The 84 million HVC lifetime issuance limit is independent of circulating supply. Fee burns are permanent and do not create new minting capacity.</p></details>
            <details><summary>Does the MVP use post-quantum signatures?</summary><p>No. Checkpoint authentication uses ECDSA secp256k1. The certificate format includes a crypto-agility seam so future schemes can be introduced without breaking historical verification.</p></details>
          </div>
        </section>
        <section className="band" id="community"><div className="shell section split">
          <div><p className="tag">06 / RESOURCES</p><h2>Start with the original.</h2></div>
          <div><p>The original HeavyCoin site is a historical reference. Its old downloads and service listings aren’t revival instructions.</p><div className="actions"><a className="button" href="https://heavycoin.github.io/">Original site <span aria-hidden="true">↗</span></a><a className="button" href="https://github.com/heavycoin/heavycoin">Original code <span aria-hidden="true">↗</span></a></div></div>
        </div></section>
      </main>
      <footer className="site-footer"><div className="shell footer-inner"><a className="brand" href="#top"><Mark className="brand-mark"/><span>HEAVYCOIN <small>REBORN</small></span></a><span>Phase 3 complete on regtest · Mainnet not active</span></div></footer>
    </>
  );
}
