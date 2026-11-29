const footerLinks = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey', href: '#journey' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              GS<span>.</span>
            </a>

            <p>
              Building intelligence.
              <br />
              Engineering possibilities.
            </p>
          </div>

          <div className="footer-navigation">
            <span className="footer-heading mono">
              EXPLORE
            </span>

            <nav aria-label="Footer navigation">
              {footerLinks.map((link) => (
                <a href={link.href} key={link.href}>
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="footer-social">
            <span className="footer-heading mono">
              FIND ME ONLINE
            </span>

            <a
              href="https://github.com/gursimranai"
              target="_blank"
              rel="noreferrer"
            >
              GitHub <span>↗</span>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {currentYear} Gursimran Singh. All rights reserved.
          </span>

          <a href="#home" className="back-to-top">
            BACK TO TOP ↑
          </a>

          <span className="footer-built">
            DESIGNED & BUILT WITH PURPOSE
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;