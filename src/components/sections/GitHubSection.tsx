
import { useCallback, useEffect, useState } from 'react';
import './GitHubSection.css';

interface GitHubRepository {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
}

type LoadStatus = 'loading' | 'success' | 'error';

async function fetchRepositories(): Promise<GitHubRepository[]> {
  const response = await fetch(
    'https://api.github.com/users/gursimranai/repos?sort=updated&per_page=100&type=owner',
  );

  if (!response.ok) {
    throw new Error(`GitHub API returned ${response.status}`);
  }

  const data: GitHubRepository[] = await response.json();

  return data
    .filter((repository) => !repository.fork)
    .sort(
      (first, second) =>
        new Date(second.updated_at).getTime() -
        new Date(first.updated_at).getTime(),
    )
    .slice(0, 6);
}

function GitHubSection() {
  const [repositories, setRepositories] = useState<GitHubRepository[]>([]);
  const [status, setStatus] = useState<LoadStatus>('loading');

  useEffect(() => {
    let active = true;

    fetchRepositories()
      .then((data) => {
        if (!active) return;

        setRepositories(data);
        setStatus('success');
      })
      .catch((error: unknown) => {
        if (!active) return;

        console.error('Unable to load GitHub repositories:', error);
        setStatus('error');
      });

    return () => {
      active = false;
    };
  }, []);

  const handleRetry = useCallback(() => {
    setStatus('loading');

    fetchRepositories()
      .then((data) => {
        setRepositories(data);
        setStatus('success');
      })
      .catch((error: unknown) => {
        console.error('Unable to reload GitHub repositories:', error);
        setStatus('error');
      });
  }, []);

  return (
    <section id="github" className="section github-section">
      <div className="container">
        <div className="section-heading">
          <span className="section-label">
            <span className="section-label-dot" />
            07 / OPEN SOURCE
          </span>

          <h2 className="section-title">
            Code, experiments
            <br />
            <span className="gradient-text">
              and continuous building.
            </span>
          </h2>

          <p className="section-description">
            Explore my public repositories and follow my journey
            through software development, artificial intelligence
            and machine learning.
          </p>
        </div>

        <div className="github-profile-panel">
          <div className="github-profile-info">
            <div className="github-avatar" aria-hidden="true">
              GS
            </div>

            <div className="github-profile-details">
              <h3>Gursimran Singh</h3>
              <p className="mono">@gursimranai</p>
              <span>
                AI & Machine Learning Engineering Enthusiast
              </span>
            </div>
          </div>

          <a
            href="https://github.com/gursimranai"
            target="_blank"
            rel="noreferrer"
            className="github-profile-link"
          >
            View GitHub Profile <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="github-repositories-header">
          <h3>Recently Updated Repositories</h3>

          <span className="mono">
            PUBLIC REPOSITORIES
          </span>
        </div>

        {status === 'loading' && (
          <div className="github-message" role="status">
            <span className="github-loading-dot" />
            Fetching public repositories...
          </div>
        )}

        {status === 'error' && (
          <div className="github-message github-error" role="alert">
            <p>
              GitHub repositories couldn't be loaded right now.
              The GitHub API may be temporarily unavailable or
              rate-limited.
            </p>

            <button type="button" onClick={handleRetry}>
              Try again
            </button>
          </div>
        )}

        {status === 'success' && repositories.length === 0 && (
          <div className="github-message">
            No public repositories were returned by GitHub.
          </div>
        )}

        {status === 'success' && repositories.length > 0 && (
          <div className="github-repositories-grid">
            {repositories.map((repository) => (
              <article
                className="github-repository-card"
                key={repository.id}
              >
                <div className="github-repository-top">
                  <span className="mono">REPOSITORY</span>
                  <span aria-hidden="true">↗</span>
                </div>

                <h4>
                  <a
                    href={repository.html_url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {repository.name}
                  </a>
                </h4>

                <p className="github-repository-description">
                  {repository.description ||
                    'No description provided yet.'}
                </p>

                <div className="github-repository-meta">
                  {repository.language && (
                    <span>
                      <span className="language-dot" />
                      {repository.language}
                    </span>
                  )}

                  <span>
                    <span aria-hidden="true">★</span>{' '}
                    {repository.stargazers_count}
                  </span>

                  <span>
                    <span aria-hidden="true">⑂</span>{' '}
                    {repository.forks_count}
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="github-bottom-link">
          <a
            href="https://github.com/gursimranai?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="text-link"
          >
            Explore all repositories <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default GitHubSection;
