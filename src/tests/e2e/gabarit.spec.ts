import { test, expect } from "@playwright/test";

test("navigation directe au clavier sur bureau", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop");
  await page.goto("/");
  await page.locator("header a").first().focus();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/evidence-operator$/);
});
test("le menu mobile s'ouvre et se ferme", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "mobile uniquement");
  await page.goto("/");

  await page.getByRole("button", { name: /Ouvrir le menu/ }).click();
  await expect(
    page.getByRole("navigation", { name: "Navigation mobile" }),
  ).toBeVisible();

  await page.getByRole("button", { name: /Fermer le menu/ }).click();
  await expect(
    page.getByRole("navigation", { name: "Navigation mobile" }),
  ).toHaveCount(0);
});

test("une URL inconnue affiche la 404", async ({ page }) => {
  const response = await page.goto("/cette-page-nexiste-pas");
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { name: /introuvable/i }),
  ).toBeVisible();
  // Jamais une impasse : l’en-tête et le pied de page restent disponibles.
  await expect(page.getByRole("banner")).toBeVisible();
  await expect(page.getByRole("contentinfo")).toBeVisible();
});
