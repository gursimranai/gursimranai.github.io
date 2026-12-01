
import { lazy, Suspense, useState } from "react";
import { projects } from "../../data/projects";
import { getProjectCaseStudy } from "../../data/projectCaseStudies";
import { getProjectMedia } from "../../data/projectMedia";
import "./ProjectCardVisuals.css";

const ProjectCaseStudy = lazy(() => import("./ProjectCaseStudy"));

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

  if (selectedProject && selectedCaseStudy) {
    return (
      <Suspense
        fallback={
          <div className="section container" role="status">
            Loading project case study...
          </div>
        }
      >
        <ProjectCaseStudy
          project={selectedProject}
          caseStudy={selectedCaseStudy}
          onBack={() => setSelectedProjectId(null)}
        />
      </Suspense>
    );
  }

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <div className="section-heading projects-heading">
          <span className="section-label">
            <span className="section-label-dot" />
            02 / SELECTED WORK
          </span>

          <h2 className="section-title">
            Projects built through <span>experimentation.</span>
          </h2>

          <p className="section-description">
            A collection of practical projects exploring machine learning,
            computer vision, data engineering and algorithmic problem-solving.
            Each project reflects an evolving engineering journey.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => {
            const media = getProjectMedia(project.id);
            const preview = media[0];

            return (
              <article className="project-card" key={project.id}>
                <div className="project-card-visual">
                  {preview ? (
                    <img
                      className="project-card-image"
                      src={preview.src}
                      alt={preview.alt}
                      width={800}
                      height={450}
                      loading="lazy"
                      decoding="async"
                      onError={(event) => {
                        event.currentTarget.style.display = "none";
                        event.currentTarget.parentElement?.classList.add(
                          "project-card-visual-fallback",
                        );
                      }}
                    />
                  ) : (
                    <div className="project-card-placeholder">
                      <span className="project-placeholder-index">
                        {project.number}
                      </span>

                      <span className="project-placeholder-title">
                        {project.title}
                      </span>

                      <span className="project-placeholder-category">
                        {project.category}
                      </span>

                      <span className="project-placeholder-orbit orbit-one" />
                      <span className="project-placeholder-orbit orbit-two" />

                      <span className="project-placeholder-core">
                        {project.number}
                      </span>
                    </div>
                  )}

                  <span className="project-card-visual-label">
                    {preview ? "PROJECT PREVIEW" : "ENGINEERING PROFILE"}
                  </span>
                </div>

                <div className="project-card-content">
                  <div className="project-card-meta">
                    <span className="project-card-number">
                      {project.number} / {project.category}
                    </span>

                    <span
                      className={`project-status status-${project.status
                        .toLowerCase()
                        .replaceAll(" ", "-")}`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <h3 className="project-card-title">{project.title}</h3>

                  <p className="project-card-description">
                    {project.description}
                  </p>

                  <p className="project-card-highlight">
                    <span aria-hidden="true">↳</span>
                    {project.highlight}
                  </p>

                  <div
                    className="project-card-technologies"
                    aria-label="Technologies used"
                  >
                    {project.technologies.map((technology) => (
                      <span className="project-tech-tag" key={technology}>
                        {technology}
                      </span>
                    ))}
                  </div>

                  <div className="project-card-actions">
                    <button
                      className="project-case-study-link"
                      type="button"
                      onClick={() => setSelectedProjectId(project.id)}
                      disabled={!getProjectCaseStudy(project.id)}
                    >
                      Explore case study
                      <span aria-hidden="true">↗</span>
                    </button>

                    <a
                      className="project-repository-link"
                      href={project.repositoryUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${project.title} source code on GitHub`}
                    >
                      GitHub
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="projects-footer">
          <p>
            More experiments, learning projects and engineering work are
            available on GitHub.
          </p>

          <a
            href="https://github.com/gursimranai?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="projects-github-link"
          >
            Explore all repositories
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default ProjectsSection;
