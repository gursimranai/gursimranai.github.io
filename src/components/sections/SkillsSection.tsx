
import { skillGroups } from '../../data/skills';

function SkillsSection() {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <div className="section-heading">
          <span className="section-label">
            <span className="section-label-dot" />
            04 / TECHNICAL ARSENAL
          </span>

          <h2 className="section-title">
            Tools I use.
            <br />
            <span className="gradient-text">
              Skills I keep building.
            </span>
          </h2>

          <p className="section-description">
            A transparent overview of my current technical
            foundation and areas of active learning.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <article className="skill-card" key={group.id}>
              <div className="skill-card-top">
                <span className="skill-index mono">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <span className="skill-level">
                  {group.level}
                </span>
              </div>

              <h3>{group.title}</h3>
              <p className="skill-description">
                {group.description}
              </p>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <p className="skills-note">
          My toolkit is continuously evolving as I learn,
          experiment and build.
        </p>
      </div>
    </section>
  );
}

export default SkillsSection;
