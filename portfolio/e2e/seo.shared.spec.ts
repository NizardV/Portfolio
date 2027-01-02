import { expect, test, type Page } from "@playwright/test";
import { gotoHome, horizontalOverflow, menuButton, trackErrors } from "./helpers";

const projectsTitle = (page: Page) => page.locator("#projects h2");
const html = (page: Page) => page.locator("html");

test.describe("language in the address, sitemap and robots", () => {
  test("/en opens in English, already from the server", async ({ page, request }) => {
    expect(await (await request.get("/en")).text()).toMatch(/<html lang="en"/);
    const errors = trackErrors(page);
    await page.goto("/en");
    await expect(html(page)).toHaveAttribute("data-hydrated", "true");
    await expect(projectsTitle(page)).toHaveText("Projects");
    await expect(html(page)).toHaveAttribute("lang", "en");
    expect(await horizontalOverflow(page)).toEqual([]);
    expect(errors).toEqual([]);
  });

  test("switching language changes the address and survives reload and back", async ({ page, isMobile }) => {
    await gotoHome(page);
    if (isMobile) await menuButton(page).click();
    await page.getByRole("tab", { name: "EN" }).filter({ visible: true }).click();
    await expect(page).toHaveURL(/\/en$/);
    await expect(projectsTitle(page)).toHaveText("Projects");
    await expect(html(page)).toHaveAttribute("lang", "en");

    await page.reload();
    await expect(projectsTitle(page)).toHaveText("Projects");

    await page.locator("footer").getByRole("link", { name: "Legal notice" }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Legal notice");
    await page.goBack();
    await expect(page).toHaveURL(/\/en$/);
    await expect(projectsTitle(page)).toHaveText("Projects");
  });

  test("the English legal page leads back to the English home page", async ({ page }) => {
    await page.goto("/legal/cgu?lang=en");
    await page.getByRole("link", { name: "Back to the portfolio" }).click();
    await expect(page).toHaveURL(/\/en$/);
    await expect(projectsTitle(page)).toHaveText("Projects");
  });

  test("the footer shows the current year", async ({ page }) => {
    await gotoHome(page);
    await expect(page.locator("footer")).toContainText(`© ${new Date().getFullYear()}`);
  });

  test("robots.txt points to a sitemap whose pages all exist", async ({ request }) => {
    expect(await (await request.get("/robots.txt")).text()).toContain("https://nizard.dev/sitemap.xml");
    const sitemap = await (await request.get("/sitemap.xml")).text();
    const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
    expect(urls).toContain("https://nizard.dev/en");
    for (const url of urls) expect((await request.get(url.replace("https://nizard.dev", ""))).status(), url).toBe(200);
  });

  for (const { path, locale } of [{ path: "/", locale: "fr_FR" }, { path: "/en", locale: "en_US" }]) {
    test(`${path} has a share preview`, async ({ page, request }) => {
      await page.goto(path);
      const meta = (name: string) => page.locator(`meta[property="og:${name}"]`).getAttribute("content");
      expect(await meta("title")).toContain("Nizard Verdenal");
      expect(await meta("locale")).toBe(locale);
      const image = new URL((await meta("image"))!);
      const response = await request.get(image.pathname + image.search);
      expect(response.status()).toBe(200);
      expect(response.headers()["content-type"]).toBe("image/png");
    });
  }
});
