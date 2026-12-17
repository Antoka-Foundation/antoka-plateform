import { test, expect } from "@playwright/test";

test("le méga-menu bureau s'ouvre et se ferme au clavier", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "bureau uniquement");
  await page.goto("/");

  const header = page.locator("header");
  const trigger = header.getByRole("button", {
    name: "Vérifier une entreprise",
  });
  await trigger.click();
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await expect(
    header.getByRole("link", { name: /Dossier exemple/ }),
  ).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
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
});
