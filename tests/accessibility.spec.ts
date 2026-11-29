
import AxeBuilder from "@axe-core/playwright";
import { test, expect } from "@playwright/test";

function removeInjectedOverlayViolations(violations: Awaited<ReturnType<AxeBuilder["analyze"]>>["violations"]) {
  return violations
    .map((violation) => ({
      ...violation,
      nodes: violation.nodes.filter(
        (node) =>
          !JSON.stringify(node.target).includes("devframes-dock-embedded"),
      ),
    }))
    .filter((violation) => violation.nodes.length > 0);
}

function getSeriousOrCritical(violations: Awaited<ReturnType<AxeBuilder["analyze"]>>["violations"]) {
  return removeInjectedOverlayViolations(violations).filter(
    (violation) =>
      violation.impact === "serious" ||
      violation.impact === "critical",
  );
}

test.describe("Accessibility audit", () => {
  test("homepage has no serious or critical accessibility violations", async ({
    page,
  }) => {
    await page.goto("/");

    const results = await new AxeBuilder({ page }).analyze();

    const seriousOrCritical = getSeriousOrCritical(results.violations);

    expect(
      seriousOrCritical,
      JSON.stringify(seriousOrCritical, null, 2),
    ).toEqual([]);
  });

  test("projects section has no serious or critical violations", async ({
    page,
  }) => {
    await page.goto("/");

    const projectsSection = page.locator("section.projects-section");

    const results = await new AxeBuilder({ page })
      .include("section.projects-section")
      .analyze();

    const seriousOrCritical = getSeriousOrCritical(results.violations);

    expect(
      seriousOrCritical,
      JSON.stringify(seriousOrCritical, null, 2),
    ).toEqual([]);

    await expect(projectsSection).toBeAttached();
  });

  test("case study has no serious or critical violations", async ({
    page,
  }) => {
    await page.goto("/");

    const projectsSection = page.locator("section.projects-section");

    const caseStudyButton = projectsSection.getByRole("button", {
      name: /explore case study/i,
    });

    await caseStudyButton.first().click();

    const caseStudy = page.locator(
      'section.project-case-study[aria-labelledby="case-study-title"]',
    );

    await expect(caseStudy).toBeVisible();

    const results = await new AxeBuilder({ page })
      .include('section.project-case-study[aria-labelledby="case-study-title"]')
      .analyze();

    const seriousOrCritical = getSeriousOrCritical(results.violations);

    expect(
      seriousOrCritical,
      JSON.stringify(seriousOrCritical, null, 2),
    ).toEqual([]);
  });
});
