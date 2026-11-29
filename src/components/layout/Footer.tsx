
const footerLinks = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey', href: '#journey' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Resume', href: '#resume' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Experiment Lab', href: '#lab' },
  { label: 'Knowledge Archive', href: '#knowledge' },
  { label: 'GitHub Projects', href: '#github' },
  { label: 'Contact', href: '#contact' },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <a
              href="#home"
              className="footer-logo"
              aria-label="Back to home"
            >
              GS<span>.</span>
            </a>

            <p>
              Building intelligence.
              <br />
              Engineering possibilities.
            </p>

            <span className="footer-location mono">
              AI / ML / SOFTWARE ENGINEERING
            </span>
          </div>

          <div className="footer-navigation">
            <span className="footer-heading mono">
              EXPLORE THE UNIVERSE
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
              rel="noopener noreferrer"
            >
              GitHub <span aria-hidden="true">↗</span>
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
            DESIGNED &amp; BUILT WITH PURPOSE
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
