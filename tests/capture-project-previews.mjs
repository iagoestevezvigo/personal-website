import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";

const browser = await chromium.launch({
  headless: true,
  ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE
    ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE }
    : {}),
});
await mkdir("qa-output/project-previews", { recursive: true });
try {
  for (const [slug, url] of [
    ["mariela-erp", "https://mariela.deangueira.com/bienvenida"],
    ["pampa-alerta", "https://pampaalerta.deangueira.com"],
  ]) {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 1000 },
      deviceScaleFactor: 1,
    });
    const response = await page.goto(url, {
      waitUntil: "domcontentloaded",
      timeout: 30000,
    });
    await page
      .waitForLoadState("networkidle", { timeout: 15000 })
      .catch(() => {});
    const reference = {
      url: page.url(),
      status: response?.status(),
      title: await page.title(),
      heading: await page.locator("h1").allTextContents(),
    };
    console.log(JSON.stringify({ slug, ...reference }));
    if (!response?.ok()) throw new Error(`Public page unavailable: ${slug}`);
    await page.screenshot({
      path: `qa-output/project-previews/${slug}.png`,
      animations: "disabled",
    });
    await writeFile(
      `qa-output/project-previews/${slug}.json`,
      JSON.stringify(reference, null, 2),
    );
    await page.close();
  }
} finally {
  await browser.close();
}
