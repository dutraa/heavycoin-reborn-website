const links = [
  { href: '#about', label: 'About' },
  { href: '#advantages', label: 'Advantages' },
  { href: '#tokenomics', label: 'Tokenomics' },
  { href: '#roadmap', label: 'Roadmap' },
  { href: '#community', label: 'Community' },
];

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand" aria-label="HeavyCoin Reborn home">
          <span className="brand-mark">H</span>
          <span>
            <strong>HeavyCoin Reborn</strong>
            <small>Revived for a new cycle</small>
          </span>
        </a>

        <nav className="nav" aria-label="Primary navigation">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <a className="button button-primary button-sm" href="#community">
          Join the Revival
        </a>
      </div>
    </header>
  );
}
