
import { useState } from 'react';

const navigationLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey', href: '#journey' },
  { label: 'Skills', href: '#skills' },
  { label: 'GitHub', href: '#github' },
  { label: 'Contact', href: '#contact' },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        <a
          href="#home"
          className="brand"
          onClick={closeMenu}
          aria-label="AI Engineering Universe home"
        >
          <span className="brand-mark">AI</span>

          <span className="brand-name">
            ENGINEERING
            <span>UNIVERSE</span>
          </span>
        </a>

        <button
          className={`menu-toggle ${menuOpen ? 'is-open' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          aria-controls="navigation-links"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <div
          id="navigation-links"
          className={`navigation-links ${menuOpen ? 'is-open' : ''}`}
        >
          {navigationLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`navigation-link ${
                link.label === 'Home' ? 'active' : ''
              }`}
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}

          <a
            href="https://github.com/gursimranai"
            target="_blank"
            rel="noreferrer"
            className="nav-github"
          >
            GitHub Profile <span aria-hidden="true">↗</span>
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
