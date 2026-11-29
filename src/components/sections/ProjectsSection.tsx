
import { useState } from 'react';
import { projects } from '../../data/projects';
import { getProjectCaseStudy } from '../../data/projectCaseStudies';
import ProjectCaseStudy from './ProjectCaseStudy';

function ProjectsSection() {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null,
  );

  const selectedProject = projects.find(
    (project) => project.id === selectedProjectId,
  );

  const selectedCaseStudy = selectedProject
    ? getProjectCaseStudy(selectedProject.id)
    : undefined;

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <div className="section-heading projects-heading">
          <span className="section-label">
            <span className="section-label-dot" />
            02 / SELECTED WORK
          </span>

          <h2 className="section-title">
            Ideas turned into
            <br />
            <span className="gradient-text">
              experiments and engineering.
            </span>
          </h2>

          <p className="section-description">
            A growing collection of projects documenting what I
            build, explore and learn.
          </p>
        </div>

        {selectedProject && selectedCaseStudy ? (
          <ProjectCaseStudy
            project={selectedProject}
            caseStudy={selectedCaseStudy}
            onBack={() => setSelectedProjectId(null)}
          />
        ) : (
          <>
            <div className="projects-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.id}>
                  <div className="project-card-top">
                    <span className="project-number mono">
                      / {project.number}
                    </span>

                    <span
                      className={`project-status status-${project.status
                        .toLowerCase()
                        .replaceAll(' ', '-')}`}
                    >
                      <span />
                      {project.status}
                    </span>
                  </div>

                  <div className="project-card-content">
                    <span className="project-category mono">
                      {project.category}
                    </span>

                    <h3>{project.title}</h3>

                    <p className="project-description">
                      {project.description}
                    </p>
                  </div>

                  <div className="project-highlight">
                    <span>KEY FOCUS</span>
                    <p>{project.highlight}</p>
                  </div>

                  <div className="project-technologies">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>

                  <div className="project-card-footer">
                    <span>PROJECT {project.number}</span>

                    <div className="project-card-actions">
                      <button
                        type="button"
                        className="project-case-study-link"
                        onClick={() => setSelectedProjectId(project.id)}
                      >
                        Case study
                        <span aria-hidden="true">→</span>
                      </button>

                      <a
                        className="project-repository-link"
                        href={project.repositoryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} source code on GitHub (opens in a new tab)`}
                      >
                        GitHub
                        <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="projects-footer">
              <p>
                More experiments, technical explorations and projects
                will be added as the journey progresses.
              </p>

              <a
                href="https://github.com/gursimranai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                Explore GitHub <span aria-hidden="true">↗</span>
              </a>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default ProjectsSection;
