const { test } = require("@playwright/test");
const { levelAnalyze } = require("@level-ci/a11y-playwright");

for (const path of ["/", "/events.html", "/contact.html"]) {
  test(`scans ${path}`, async ({ page }) => {
    await page.goto(path);
    await levelAnalyze(page);
  });
}
