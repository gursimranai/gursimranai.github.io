
import { chromium } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const viewports = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "laptop", width: 1024, height: 768 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "mobile", width: 390, height: 844 },
  { name: "small-mobile", width: 360, height: 800 },
];

const outputDirectory = path.resolve("visual-audit");

fs.mkdirSync(outputDirectory, { recursive: true });

const browser = await chromium.launch();

const results = [];

for (const viewport of viewports) {
  const page = await browser.newPage({
    viewport: {
      width: viewport.width,
      height: viewport.height,
    },
  });

  await page.goto("http://localhost:5173/", {
    waitUntil: "networkidle",
  });

  // Force lazy-loaded images to enter the viewport.
  const images = page.locator("main img");
  const imageCount = await images.count();

  for (let index = 0; index < imageCount; index++) {
    const image = images.nth(index);

    await image.scrollIntoViewIfNeeded();

    await image.evaluate(
      (element) =>
        new Promise((resolve) => {
          if (element.complete) {
            resolve(true);
            return;
          }

          element.addEventListener("load", () => resolve(true), {
            once: true,
          });

          element.addEventListener("error", () => resolve(false), {
            once: true,
          });
        }),
    );
  }

  // Return to the top after triggering lazy loading.
  await page.evaluate(() => window.scrollTo(0, 0));

  await page.waitForTimeout(500);

  await page.screenshot({
    path: path.join(outputDirectory, `${viewport.name}-homepage.png`),
    fullPage: true,
  });

  await page.screenshot({
    path: path.join(outputDirectory, `${viewport.name}-viewport.png`),
  });

  const metrics = await page.evaluate(() => {
    const sections = Array.from(document.querySelectorAll("main section"));

    return {
      viewportWidth: window.innerWidth,
      documentWidth: document.documentElement.scrollWidth,
      horizontalOverflow:
        document.documentElement.scrollWidth > window.innerWidth,
      pageHeight: document.documentElement.scrollHeight,
      sections: sections.map((section) => ({
        id: section.id || section.className,
        width: Math.round(section.getBoundingClientRect().width),
        left: Math.round(section.getBoundingClientRect().left),
        right: Math.round(section.getBoundingClientRect().right),
      })),
      images: Array.from(document.images).map((image) => ({
        src: image.getAttribute("src"),
        loaded: image.complete && image.naturalWidth > 0,
        naturalWidth: image.naturalWidth,
        naturalHeight: image.naturalHeight,
      })),
    };
  });

  results.push({
    viewport: viewport.name,
    ...metrics,
  });

  const projectsSection = page.locator("section.projects-section");

  const caseStudyButton = projectsSection.getByRole("button", {
    name: /explore case study/i,
  });

  if (await caseStudyButton.first().isVisible()) {
    await caseStudyButton.first().click();

    await page.locator(
      'section.project-case-study[aria-labelledby="case-study-title"]',
    ).waitFor({ state: "visible" });

    await page.screenshot({
      path: path.join(
        outputDirectory,
        `${viewport.name}-case-study.png`,
      ),
      fullPage: true,
    });
  }

  await page.close();
}

fs.writeFileSync(
  path.join(outputDirectory, "audit-results.json"),
  JSON.stringify(results, null, 2),
);

await browser.close();

console.log("Visual audit screenshots generated.");
console.log(`Output directory: ${outputDirectory}`);
console.log(JSON.stringify(results, null, 2));
