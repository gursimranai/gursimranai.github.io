import { useEffect, useState } from 'react';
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

async function fetchRepositories(
  signal: AbortSignal,
): Promise<GitHubRepository[]> {
  const response = await fetch(
    'https://api.github.com/users/gursimranai/repos?sort=updated&per_page=100&type=owner',
    { signal },
  );

  if (!response.ok) {
    throw new Error(`GitHub API returned ${response.status}`);
  }

  const data: unknown = await response.json();

  if (!Array.isArray(data)) {
    throw new Error('GitHub API returned an unexpected response.');
  }

  return (data as GitHubRepository[])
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
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadRepositories() {
      setStatus('loading');

      try {
        const data = await fetchRepositories(controller.signal);

        if (controller.signal.aborted) {
          return;
        }

        setRepositories(data);
        setStatus('success');
      } catch (error: unknown) {
        if (controller.signal.aborted) {
          return;
        }

        if (error instanceof Error && error.name === 'AbortError') {
          return;
        }

        console.error('Unable to load GitHub repositories:', error);
        setStatus('error');
      }
    }

    void loadRepositories();

    return () => {
      controller.abort();
    };
  }, [retryCount]);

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
                AI &amp; Machine Learning Engineering Enthusiast
              </span>
            </div>
          </div>

          <a
            href="https://github.com/gursimranai"
            target="_blank"
            rel="noopener noreferrer"
            className="github-profile-link"
          >
            View GitHub Profile <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="github-repositories-header">
          <h3>Recently Updated Repositories</h3>

          <span className="mono">PUBLIC REPOSITORIES</span>
        </div>

        {status === 'loading' && (
          <div className="github-message" role="status" aria-live="polite">
            <span className="github-loading-dot" />
            Fetching public repositories...
          </div>
        )}

        {status === 'error' && (
          <div className="github-message github-error" role="alert">
            <p>
              GitHub repositories couldn&apos;t be loaded right now.
              The GitHub API may be temporarily unavailable or
              rate-limited.
            </p>

            <button
              type="button"
              onClick={() => setRetryCount((count) => count + 1)}
            >
              Try again
            </button>
          </div>
        )}

        {status === 'success' && repositories.length === 0 && (
          <div className="github-message" role="status">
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
                    rel="noopener noreferrer"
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
            rel="noopener noreferrer"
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