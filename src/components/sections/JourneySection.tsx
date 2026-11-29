
import { journey } from '../../data/journey';

function JourneySection() {
  return (
    <section id="journey" className="section journey-section">
      <div className="container">
        <div className="section-heading">
          <span className="section-label">
            <span className="section-label-dot" />
            03 / THE JOURNEY
          </span>

          <h2 className="section-title">
            Progress over
            <br />
            <span className="gradient-text">perfection.</span>
          </h2>

          <p className="section-description">
            Every concept learned, experiment built and challenge
            solved becomes part of the journey.
          </p>
        </div>

        <div className="journey-timeline">
          {journey.map((item, index) => (
            <article className="journey-item" key={item.id}>
              <div className="journey-marker">
                <span>{String(index + 1).padStart(2, '0')}</span>
              </div>

              <div className="journey-content">
                <div className="journey-meta">
                  <span className="journey-period mono">
                    {item.period}
                  </span>
                  <span className="journey-type">
                    {item.type}
                  </span>
                </div>

                <h3>{item.title}</h3>

                <span className="journey-organization">
                  {item.organization}
                </span>

                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default JourneySection;
