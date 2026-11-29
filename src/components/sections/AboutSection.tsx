
const focusAreas = [
  {
    number: '01',
    title: 'Artificial Intelligence',
    description:
      'Exploring machine learning, deep learning and intelligent systems.',
  },
  {
    number: '02',
    title: 'Data & Engineering',
    description:
      'Turning raw data into structured, useful and reliable solutions.',
  },
  {
    number: '03',
    title: 'Generative AI',
    description:
      'Learning how LLMs and generative models can power useful applications.',
  },
];

function AboutSection() {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <div className="section-heading">
          <span className="section-label">
            <span className="section-label-dot" />
            01 / ABOUT ME
          </span>

          <h2 className="section-title">
            Curious by nature.
            <br />
            <span className="gradient-text">
              Engineer by ambition.
            </span>
          </h2>

          <p className="section-description">
            A little about the person behind the experiments,
            projects and ideas.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-copy">
            <p className="about-lead">
              I'm Gursimran Singh, a Computer Science undergraduate
              specialising in Artificial Intelligence and Machine
              Learning.
            </p>

            <p>
              I'm building my foundation in programming, mathematics,
              data science and machine learning while turning what I
              learn into practical projects.
            </p>

            <p>
              I believe in learning by building: understanding the
              fundamentals, experimenting with ideas, writing code,
              testing assumptions and improving through iteration.
            </p>

            <div className="about-education">
              <span className="about-education-icon" aria-hidden="true">
                ⌘
              </span>

              <div>
                <span className="about-education-label">
                  CURRENT EDUCATION
                </span>
                <h3>B.Tech — Computer Science Engineering</h3>
                <p>
                  Artificial Intelligence &amp; Machine Learning
                  <br />
                  Chitkara University · Expected 2030
                </p>
              </div>
            </div>
          </div>

          <div className="focus-panel">
            <div className="focus-panel-header">
              <span className="mono">CURRENT INTERESTS</span>
              <span className="focus-indicator">
                <span />
                EXPLORING
              </span>
            </div>

            {focusAreas.map((area) => (
              <article className="focus-item" key={area.number}>
                <span className="focus-number mono">
                  {area.number}
                </span>

                <div>
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                </div>

                <span className="focus-arrow" aria-hidden="true">
                  ↗
                </span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
