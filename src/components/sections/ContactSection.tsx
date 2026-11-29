function ContactSection() {
  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="contact-panel">
          <div className="contact-orb contact-orb-one" />
          <div className="contact-orb contact-orb-two" />

          <div className="contact-content">
            <span className="section-label">
              <span className="section-label-dot" />
              06 / LET'S CONNECT
            </span>

            <h2>
              Have an idea?
              <br />
              <span className="gradient-text">
                Let's build something.
              </span>
            </h2>

            <p>
              I'm always interested in exploring ideas, learning
              from other developers and connecting with people
              working in technology and AI.
            </p>

            <div className="contact-actions">
              <a
                href="https://github.com/gursimranai"
                target="_blank"
                rel="noreferrer"
                className="contact-primary-button"
              >
                Explore my GitHub
                <span>↗</span>
              </a>

              <a
                href="https://github.com/gursimranai"
                target="_blank"
                rel="noreferrer"
                className="contact-secondary-button"
              >
                Connect with me
              </a>
            </div>

            <span className="contact-note mono">
              OPEN TO LEARNING · COLLABORATION · NEW IDEAS
            </span>
          </div>

          <div className="contact-decoration" aria-hidden="true">
            <div className="contact-decoration-ring ring-one" />
            <div className="contact-decoration-ring ring-two" />
            <div className="contact-decoration-core">
              <span>GS</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;