
import { test, expect } from "@playwright/test";

test.describe("AI Engineering Universe Portfolio", () => {
  test("homepage loads successfully", async ({ page }) => {
    const response = await page.goto("/");

    expect(response?.status()).toBe(200);

    await expect(page).toHaveTitle(/Gursimran Singh|AI Engineering Universe/i);
    await expect(page.locator("#main-content")).toBeAttached();
  });

  test("main portfolio sections exist", async ({ page }) => {
    await page.goto("/");

    const sections = [
      "about",
      "projects",
      "journey",
      "skills",
      "experience",
      "resume",
      "certifications",
      "lab",
      "knowledge",
      "github",
      "contact",
    ];

    for (const section of sections) {
      await expect(
        page.locator(`#${section}`).first(),
        `Section #${section} should exist`,
      ).toBeAttached();
    }
  });

  test("navbar contains working internal navigation links", async ({
    page,
  }) => {
    await page.goto("/");

    const navigation = page.getByRole("navigation", {
      name: "Main navigation",
    });

    await expect(navigation).toBeAttached();

    const internalLinks = navigation.locator('a[href^="#"]');
    const linkCount = await internalLinks.count();

    expect(linkCount).toBeGreaterThan(0);

    for (let index = 0; index < linkCount; index++) {
      const link = internalLinks.nth(index);
      const href = await link.getAttribute("href");

      expect(href).toBeTruthy();

      if (href?.startsWith("#")) {
        await expect(page.locator(href).first()).toBeAttached();
      }
    }
  });

  test("project section renders project cards", async ({ page }) => {
    await page.goto("/");

    const projectsSection = page.locator("section.projects-section");

    await expect(projectsSection).toBeAttached();
    await expect(projectsSection).toContainText(/Aladdin Analyst AI/i);
    await expect(projectsSection.locator(".project-card")).toHaveCount(4);
  });

  test("project images load successfully", async ({ page }) => {
    await page.goto("/");

    const images = page.locator("section.projects-section img");
    const imageCount = await images.count();

    expect(imageCount).toBeGreaterThan(0);

    for (let index = 0; index < imageCount; index++) {
      const image = images.nth(index);

      await image.scrollIntoViewIfNeeded();
      await expect(image).toBeVisible();

      await expect
        .poll(
          async () =>
            image.evaluate(
              (element: HTMLImageElement) =>
                element.complete && element.naturalWidth > 0,
            ),
          {
            message: `Project image ${index + 1} should load successfully`,
          },
        )
        .toBe(true);
    }
  });

  test("case study opens and can return to project cards", async ({
    page,
  }) => {
    await page.goto("/");

    const projectsSection = page.locator("section.projects-section");

    const caseStudyButton = projectsSection.getByRole("button", {
      name: /explore case study/i,
    });

    await expect(caseStudyButton.first()).toBeVisible();
    await caseStudyButton.first().click();

    const caseStudyView = page.locator(
      'section.project-case-study[aria-labelledby="case-study-title"]',
    );

    await expect(caseStudyView).toBeVisible();

    const backButton = caseStudyView.getByRole("button", {
      name: "Back to all projects",
    });

    await expect(backButton).toBeVisible();
    await backButton.click();

    await expect(projectsSection.locator(".project-card")).toHaveCount(4);
  });

  
test("mobile navigation closes after selecting a section", async ({
  page,
}) => {
  await page.goto("/");

  const menuToggle = page.locator(".menu-toggle");

  // This interaction applies only to mobile navigation.
  test.skip(!(await menuToggle.isVisible()), "Mobile viewport required");

  await menuToggle.click();

  await expect(menuToggle).toHaveAttribute("aria-expanded", "true");

  const projectsLink = page.locator(
    "#navigation-links a[href='#projects']",
  );

  await expect(projectsLink).toBeVisible();
  await projectsLink.click();

  await expect(menuToggle).toHaveAttribute("aria-expanded", "false");
  await expect(page).toHaveURL(/#projects$/);
});


  test("page does not have horizontal overflow", async ({ page }) => {
    await page.goto("/");

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );

    expect(overflow).toBe(false);
  });

  test("skip to content link exists", async ({ page }) => {
    await page.goto("/");

    const skipLink = page.locator(".skip-to-content");

    await expect(skipLink).toBeAttached();
    await expect(skipLink).toHaveAttribute("href", "#main-content");
  });

  test("contact section is present", async ({ page }) => {
    await page.goto("/");

    const contactSection = page.locator("#contact");

    await expect(contactSection).toBeAttached();
    await expect(contactSection).toContainText(/let's build something/i);
  });
});


test("external links opening new tabs use safe rel attributes", async ({
  page,
}) => {
  await page.goto("/");

  const externalLinks = page.locator('a[target="_blank"]');
  const linkCount = await externalLinks.count();

  expect(linkCount).toBeGreaterThan(0);

  for (let index = 0; index < linkCount; index++) {
    const link = externalLinks.nth(index);
    const href = await link.getAttribute("href");
    const rel = await link.getAttribute("rel");

    expect(href).toMatch(/^https?:\/\//i);
    const relValues = rel?.toLowerCase().split(/\s+/) ?? [];

expect(
  relValues.includes("noopener") || relValues.includes("noreferrer"),
).toBe(true);
  }
});
