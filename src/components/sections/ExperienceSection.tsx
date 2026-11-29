const experiences = [
  {
    number: '01',
    title: 'Independent Project Development',
    category: 'PERSONAL ENGINEERING',
    description:
      'Designing and developing practical software projects to apply programming, data science, machine learning and computer vision concepts.',
    points: [
      'Building reusable Python modules',
      'Writing tests and improving code quality',
      'Documenting projects and development decisions',
    ],
  },
  {
    number: '02',
    title: 'Continuous Technical Learning',
    category: 'SELF-DIRECTED LEARNING',
    description:
      'Strengthening computer science fundamentals and exploring modern AI technologies through structured learning and experimentation.',
    points: [
      'Machine learning fundamentals',
      'Data analysis and visualisation',
      'Algorithms and problem-solving',
    ],
  },
];

function ExperienceSection() {
  return (
    <section
      id="experience"
      className="section experience-section"
    >
      <div className="container">
        <div className="section-heading">
          <span className="section-label">
            <span className="section-label-dot" />
            05 / EXPERIENCE & PRACTICE
          </span>

          <h2 className="section-title">
            Learning through
            <br />
            <span className="gradient-text">building.</span>
          </h2>

          <p className="section-description">
            My current experience is centred on independent
            development, practical projects and continuous
            technical learning.
          </p>
        </div>

        <div className="experience-list">
          {experiences.map((experience) => (
            <article
              className="experience-card"
              key={experience.number}
            >
              <span className="experience-number mono">
                / {experience.number}
              </span>

              <div className="experience-main">
                <span className="experience-category mono">
                  {experience.category}
                </span>

                <h3>{experience.title}</h3>

                <p>{experience.description}</p>

                <ul>
                  {experience.points.map((point) => (
                    <li key={point}>
                      <span>↗</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              <span className="experience-symbol">✳</span>
            </article>
          ))}
        </div>

        <div className="experience-disclaimer">
          <span>TRANSPARENCY NOTE</span>
          <p>
            This section describes independent learning and
            personal project work. It does not represent
            professional employment.
          </p>
        </div>
      </div>
    </section>
  );
}

export default ExperienceSection;