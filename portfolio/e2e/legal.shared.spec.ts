import { expect, test } from "@playwright/test";
import { gotoHome, horizontalOverflow, trackErrors } from "./helpers";

const PAGES = [
  { slug: "mentions-legales", fr: "Mentions légales", en: "Legal notice" },
  { slug: "confidentialite", fr: "Politique de confidentialité", en: "Privacy policy" },
  { slug: "cgu", fr: "Conditions générales d'utilisation", en: "Terms of use" },
];

test.describe("legal pages", () => {
  for (const { slug, fr, en } of PAGES) {
    test(`${slug} is linked from the footer and exists in both languages`, async ({ page }) => {
      const errors = trackErrors(page);
      await gotoHome(page);
      await page.locator("footer").getByRole("link", { name: fr }).click();
      await expect(page).toHaveURL(new RegExp(`/legal/${slug}$`));
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(fr);
      expect(await horizontalOverflow(page)).toEqual([]);

      await page.getByRole("link", { name: "EN", exact: true }).click();
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(en);
      expect(await horizontalOverflow(page)).toEqual([]);
      expect(errors).toEqual([]);
    });
  }

  test("the contact form links to the privacy policy", async ({ page }) => {
    await gotoHome(page);
    await page.locator("#contact").getByRole("link", { name: "Politique de confidentialité" }).click();
    await expect(page).toHaveURL(/\/legal\/confidentialite$/);
  });

  test("unknown legal page is a 404", async ({ page }) => {
    expect((await page.goto("/legal/nope"))?.status()).toBe(404);
  });

  test("visiting the site sets no cookie", async ({ page, context }) => {
    await gotoHome(page);
    expect(await context.cookies()).toEqual([]);
  });
});
