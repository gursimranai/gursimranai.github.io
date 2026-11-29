
import './KnowledgeArchiveSection.css';

const knowledgeAreas = [
  {
    number: '01',
    title: 'Python & Software Engineering',
    description:
      'Programming foundations, clean code, modular design, testing and debugging.',
    topics: ['Python', 'OOP', 'Testing', 'Git'],
  },
  {
    number: '02',
    title: 'Data Science & Analysis',
    description:
      'Working with datasets, data preparation, exploratory analysis and visualisation.',
    topics: ['NumPy', 'Pandas', 'EDA', 'Visualisation'],
  },
  {
    number: '03',
    title: 'Machine Learning',
    description:
      'Learning the fundamentals of model development, feature engineering and evaluation.',
    topics: ['Supervised Learning', 'Features', 'Evaluation'],
  },
  {
    number: '04',
    title: 'AI & Generative Systems',
    description:
      'Building foundational knowledge around deep learning, language models and generative AI.',
    topics: ['Deep Learning', 'LLMs', 'GenAI'],
  },
];

function KnowledgeArchiveSection() {
  return (
    <section className="section knowledge-archive-section" id="knowledge">
      <div className="container">
        <div className="section-heading">
          <span className="section-label">10 / KNOWLEDGE ARCHIVE</span>
          <h2>
            Learn deeply. <span className="gradient-text">Build thoughtfully.</span>
          </h2>
          <p>
            An organised map of the concepts and technical subjects I am
            studying, documenting and applying through projects.
          </p>
        </div>

        <div className="knowledge-layout">
          <div className="knowledge-intro">
            <span className="knowledge-intro-label">THE LEARNING INDEX</span>
            <h3>
              Understanding the foundations behind the systems.
            </h3>
            <p>
              This archive will grow with practical explanations, code
              examples, notebooks and lessons learned from implementation.
            </p>
            <div className="knowledge-archive-status">
              <span />
              Documentation is being developed
            </div>
          </div>

          <div className="knowledge-list">
            {knowledgeAreas.map((area) => (
              <article className="knowledge-item" key={area.number}>
                <span className="knowledge-number">{area.number}</span>

                <div className="knowledge-item-content">
                  <h4>{area.title}</h4>
                  <p>{area.description}</p>

                  <div className="knowledge-topics">
                    {area.topics.map((topic) => (
                      <span key={topic}>{topic}</span>
                    ))}
                  </div>
                </div>

                <span
                  className="knowledge-item-indicator"
                  aria-hidden="true"
                >
                  ↗
                </span>
              </article>
            ))}
          </div>
        </div>

        <p className="knowledge-note">
          These are learning categories, not published articles. Individual
          notes and resources will be linked here as they become available.
        </p>
      </div>
    </section>
  );
}

export default KnowledgeArchiveSection;
