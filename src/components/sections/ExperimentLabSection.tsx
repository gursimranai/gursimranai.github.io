
import './ExperimentLabSection.css';

const experiments = [
  {
    number: '01',
    category: 'COMPUTER VISION',
    title: 'Visual Intelligence',
    description:
      'Exploring object detection, face detection, confidence thresholds and practical computer vision workflows.',
    technologies: ['Python', 'YOLO', 'OpenCV'],
    status: 'Exploration',
  },
  {
    number: '02',
    category: 'RECOMMENDER SYSTEMS',
    title: 'Recommendation Logic',
    description:
      'Investigating content-based recommendations, text representations and similarity-based retrieval.',
    technologies: ['Python', 'TF-IDF', 'Scikit-learn'],
    status: 'In progress',
  },
  {
    number: '03',
    category: 'PROCEDURAL SYSTEMS',
    title: 'Generated Worlds',
    description:
      'Experimenting with procedural environments, terrain costs, graph search and pathfinding strategies.',
    technologies: ['Python', 'NumPy', 'Algorithms'],
    status: 'In progress',
  },
];

function ExperimentLabSection() {
  return (
    <section className="section experiment-lab-section" id="lab">
      <div className="container">
        <div className="section-heading">
          <span className="section-label">09 / EXPERIMENT LAB</span>
          <h2>
            Curiosity becomes <span className="gradient-text">experimentation.</span>
          </h2>
          <p>
            A look inside the technical ideas, prototypes and problem-solving
            approaches I explore while building my engineering foundation.
          </p>
        </div>

        <div className="experiment-grid">
          {experiments.map((experiment) => (
            <article className="experiment-card" key={experiment.number}>
              <div className="experiment-card-top">
                <span className="experiment-number">{experiment.number}</span>
                <span className="experiment-status">{experiment.status}</span>
              </div>

              <span className="experiment-category">{experiment.category}</span>
              <h3>{experiment.title}</h3>
              <p>{experiment.description}</p>

              <div className="experiment-technologies">
                {experiment.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <p className="experiment-disclaimer">
          These entries represent areas of practical exploration, not claims
          of completed research or production-ready systems.
        </p>
      </div>
    </section>
  );
}

export default ExperimentLabSection;
