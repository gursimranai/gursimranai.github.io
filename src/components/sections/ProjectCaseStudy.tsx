
import type { Project } from "../../data/projects";
import type { ProjectCaseStudy as ProjectCaseStudyData } from "../../data/projectCaseStudies";
import { getProjectMedia } from "../../data/projectMedia";
import "./ProjectCaseStudy.css";

interface ProjectCaseStudyProps {
  project: Project;
  caseStudy: ProjectCaseStudyData;
  onBack: () => void;
}

function ProjectCaseStudy({
  project,
  caseStudy,
  onBack,
}: ProjectCaseStudyProps) {
  const media = getProjectMedia(project.id);

  return (
    <section className="project-case-study section" aria-labelledby="case-study-title">
      <div className="container">
        <div className="case-study-topbar">
          <button
            className="case-study-back"
            type="button"
            onClick={onBack}
          >
            <span aria-hidden="true">â†</span>
            Back to all projects
          </button>

          <span className="case-study-index">
            PROJECT / {project.number}
          </span>
        </div>

        <header className="case-study-header">
          <div className="case-study-eyebrow">
            <span className="case-study-category">{project.category}</span>
            <span className="case-study-divider" aria-hidden="true" />
            <span className={`case-study-status status-${project.status.toLowerCase().replaceAll(" ", "-")}`}>
              {project.status}
            </span>
          </div>

          <h1 id="case-study-title" className="case-study-title">
            {project.title}
          </h1>

          <p className="case-study-overview">{caseStudy.overview}</p>

          <a
            className="case-study-source-link"
            href={project.repositoryUrl}
            target="_blank"
            rel="noreferrer"
          >
            View source code
            <span aria-hidden="true">â†—</span>
          </a>
        </header>

        {media.length > 0 && (
          <section className="case-study-media" aria-labelledby="case-study-media-title">
            <div className="case-study-section-heading">
              <span className="case-study-section-number">00 / VISUAL EVIDENCE</span>
              <h2 id="case-study-media-title">Project gallery</h2>
              <p>
                Screenshots and visual outputs from the project implementation.
              </p>
            </div>

            <div className="case-study-gallery">
              {media.map((item) => (
                <figure className="case-study-gallery-item" key={item.src}>
                  <div className="case-study-image-frame">
                    <img
                      src={item.src}
                      alt={item.alt}
                      width={800}
                      height={450}
                      loading="lazy"
                      decoding="async"
                      onError={(event) => {
                        event.currentTarget.closest("figure")?.classList.add(
                          "case-study-image-missing",
                        );
                      }}
                    />
                    <div className="case-study-image-fallback" aria-hidden="true">
                      <span>IMAGE UNAVAILABLE</span>
                    </div>
                  </div>
                  <figcaption>{item.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        <div className="case-study-content">
          <section className="case-study-section">
            <span className="case-study-section-number">01 / THE PROBLEM</span>
            <h2>What I wanted to solve</h2>
            <p>{caseStudy.problem}</p>
          </section>

          <section className="case-study-section">
            <span className="case-study-section-number">02 / APPROACH</span>
            <h2>How I approached it</h2>
            <ul className="case-study-list">
              {caseStudy.approach.map((item, index) => (
                <li key={`${index}-${item}`}>
                  <span className="case-study-list-marker">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="case-study-section">
            <span className="case-study-section-number">03 / IMPLEMENTATION</span>
            <h2>What I built</h2>
            <ul className="case-study-list">
              {caseStudy.implementation.map((item, index) => (
                <li key={`${index}-${item}`}>
                  <span className="case-study-list-marker">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="case-study-section">
            <span className="case-study-section-number">04 / ENGINEERING HIGHLIGHTS</span>
            <h2>Technical decisions</h2>
            <ul className="case-study-list">
              {caseStudy.engineeringHighlights.map((item, index) => (
                <li key={`${index}-${item}`}>
                  <span className="case-study-list-marker">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="case-study-section">
            <span className="case-study-section-number">05 / LEARNINGS</span>
            <h2>What I learned</h2>
            <ul className="case-study-list">
              {caseStudy.learnings.map((item, index) => (
                <li key={`${index}-${item}`}>
                  <span className="case-study-list-marker">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="case-study-section case-study-transparency">
            <span className="case-study-section-number">06 / TRANSPARENCY</span>
            <h2>Limitations and next steps</h2>
            <ul className="case-study-list">
              {caseStudy.limitations.map((item, index) => (
                <li key={`${index}-${item}`}>
                  <span className="case-study-list-marker">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <footer className="case-study-footer">
          <div>
            <span className="case-study-section-number">CURRENT PROJECT STATUS</span>
            <p>{caseStudy.currentStatus}</p>
          </div>

          <button
            className="case-study-back case-study-back-bottom"
            type="button"
            onClick={onBack}
          >
            <span aria-hidden="true">â†</span>
            Back to projects
          </button>
        </footer>
      </div>
    </section>
  );
}

export default ProjectCaseStudy;
