
function HeroSection() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-glow hero-glow-cyan" aria-hidden="true" />
      <div className="hero-glow hero-glow-violet" aria-hidden="true" />

      <div className="hero-content container">
        <div className="hero-copy">
          <div className="hero-eyebrow">
            <span className="status-dot" />
            <span>WELCOME TO MY DIGITAL UNIVERSE</span>
          </div>

          <p className="hero-intro">Hello, I'm</p>

          <h1 className="hero-title">
            Gursimran
            <br />
            <span className="gradient-text">Singh.</span>
          </h1>

          <h2 className="hero-role">
            AI &amp; Machine Learning
            <span> Engineering Enthusiast</span>
          </h2>

          <p className="hero-description">
            Exploring the intersection of artificial intelligence,
            machine learning and software engineering. Building
            projects, experimenting with ideas and turning curiosity
            into working systems.
          </p>

          <div className="hero-actions">
            <a className="button-primary" href="#projects">
              Explore my work
              <span aria-hidden="true">↗</span>
            </a>

            <a
              className="button-secondary"
              href="https://github.com/gursimranai"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub profile
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="hero-technologies">
            <span>FOCUS AREAS</span>
            <div>
              <span>PYTHON</span>
              <i aria-hidden="true" />
              <span>MACHINE LEARNING</span>
              <i aria-hidden="true" />
              <span>GENAI</span>
            </div>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-orbit orbit-three" />

          <div className="visual-core">
            <div className="core-inner">
              <span className="core-symbol">AI</span>
              <span className="core-caption">INTELLIGENCE</span>
            </div>
          </div>

          <div className="floating-label label-top">
            <span className="label-indicator" />
            NEURAL SYSTEMS
          </div>

          <div className="floating-label label-bottom">
            <span className="label-indicator violet" />
            DIGITAL FRONTIER
          </div>

          <div className="visual-coordinate">
            AI / ML / SOFTWARE ENGINEERING
          </div>
        </div>
      </div>

      <div className="hero-bottom container">
        <span>SCROLL TO EXPLORE</span>
        <span className="scroll-line" aria-hidden="true" />
        <span>01 — INTRODUCTION</span>
      </div>
    </section>
  );
}

export default HeroSection;
