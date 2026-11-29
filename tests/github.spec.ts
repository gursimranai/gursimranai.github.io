
import { test, expect } from "@playwright/test";

const apiUrl = "https://api.github.com/users/gursimranai/repos*";

const mockRepositories = [
  {
    id: 101,
    name: "older-project",
    description: "An older test repository.",
    html_url: "https://github.com/gursimranai/older-project",
    language: "Python",
    stargazers_count: 2,
    forks_count: 1,
    updated_at: "2026-10-10T10:00:00Z",
    fork: false,
  },
  {
    id: 102,
    name: "newer-project",
    description: "A newer test repository.",
    html_url: "https://github.com/gursimranai/newer-project",
    language: "TypeScript",
    stargazers_count: 5,
    forks_count: 2,
    updated_at: "2026-11-20T10:00:00Z",
    fork: false,
  },
  {
    id: 103,
    name: "forked-project",
    description: "A fork that should not be displayed.",
    html_url: "https://github.com/gursimranai/forked-project",
    language: "Python",
    stargazers_count: 0,
    forks_count: 0,
    updated_at: "2026-11-25T10:00:00Z",
    fork: true,
  },
];

test.describe("GitHub repository integration", () => {
  test("renders repositories, sorts by update date and excludes forks", async ({
    page,
  }) => {
    await page.route(apiUrl, async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify(mockRepositories),
      });
    });

    await page.goto("/");

    const githubSection = page.locator("#github");

    await expect(
      githubSection.getByRole("heading", {
        name: "Recently Updated Repositories",
      }),
    ).toBeVisible();

    const repositoryCards = githubSection.locator(
      ".github-repository-card",
    );

    await expect(repositoryCards).toHaveCount(2);
    await expect(repositoryCards.nth(0)).toContainText("newer-project");
    await expect(repositoryCards.nth(1)).toContainText("older-project");

    await expect(githubSection).not.toContainText("forked-project");
  });

  test("shows an empty state when GitHub returns no repositories", async ({
    page,
  }) => {
    await page.route(apiUrl, async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify([]),
      });
    });

    await page.goto("/");

    const githubSection = page.locator("#github");

    await expect(
      githubSection.getByText(
        "No public repositories were returned by GitHub.",
      ),
    ).toBeVisible();

    await expect(
      githubSection.locator(".github-repository-card"),
    ).toHaveCount(0);
  });

 
test("shows an error and successfully retries after API failure", async ({
  page,
}) => {
  let requestCount = 0;
  let retryRequested = false;

  await page.route(apiUrl, async (route) => {
    requestCount += 1;

    if (!retryRequested) {
      await route.fulfill({
        status: 503,
        contentType: "application/json",
        body: JSON.stringify({
          message: "Service unavailable",
        }),
      });

      return;
    }

    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify(mockRepositories),
    });
  });

  await page.goto("/");

  const githubSection = page.locator("#github");
  await githubSection.scrollIntoViewIfNeeded();

  const errorMessage = githubSection.locator(".github-error");

  // Wait for the component to display its error state.
  await expect(errorMessage).toBeVisible();

  await expect(errorMessage).toContainText(
    "couldn't be loaded right now",
  );

  expect(requestCount).toBeGreaterThan(0);

  const retryButton = errorMessage.getByRole("button", {
    name: "Try again",
  });

  // Switch the mock to success before triggering the retry.
  retryRequested = true;

  const retryResponsePromise = page.waitForResponse(
    (response) =>
      response.url().includes(
        "api.github.com/users/gursimranai/repos",
      ) && response.status() === 200,
  );

  await retryButton.click();
  await retryResponsePromise;

  await expect(
    githubSection.locator(".github-repository-card"),
  ).toHaveCount(2);

  await expect(errorMessage).not.toBeVisible();

  expect(requestCount).toBeGreaterThan(1);
});


  test("handles an unexpected API response gracefully", async ({
    page,
  }) => {
    await page.route(apiUrl, async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          message: "Unexpected response format",
        }),
      });
    });

    await page.goto("/");

    const githubSection = page.locator("#github");

    await expect(
      githubSection.locator(".github-error"),
    ).toBeVisible();

    await expect(
      githubSection.locator(".github-repository-card"),
    ).toHaveCount(0);
  });
});
