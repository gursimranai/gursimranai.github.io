import { useEffect, useRef, useState } from 'react';

const navigationLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey', href: '#journey' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('#home');
  const menuToggleRef = useRef<HTMLButtonElement>(null);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const sections = navigationLinks
      .map((link) => document.querySelector(link.href))
      .filter((section): section is Element => section !== null);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top,
          );

        if (visibleSections.length > 0) {
          setActiveLink(`#${visibleSections[0].target.id}`);
        }
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0,
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <header className="site-header">
      <nav
        className="navbar container"
        aria-label="Main navigation"
        onKeyDown={(event) => {
          if (event.key === 'Escape' && menuOpen) {
            closeMenu();
            menuToggleRef.current?.focus();
          }
        }}
      >
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-mark">AI</span>

          <span className="brand-name">
            ENGINEERING
            <span>UNIVERSE</span>
          </span>
        </a>

        <button
          ref={menuToggleRef}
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
                activeLink === link.href ? 'active' : ''
              }`}
              aria-current={activeLink === link.href ? 'location' : undefined}
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}

          <a
            href="https://github.com/gursimranai"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-github"
          >
            GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;