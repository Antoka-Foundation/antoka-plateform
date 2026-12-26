import { test, expect } from "@playwright/test";

test("l'accueil affiche le titre et les statuts", async ({ page }) => {
  await page.goto("/");

  const h1 = page.getByRole("heading", { level: 1 });
  await expect(h1).toBeVisible();
  await expect(h1).toHaveText("Des preuves que l’on peut expliquer.");
  for (const label of [
    "Vérifié",
    "Partiel",
    "Contradictoire",
    "Non vérifiable",
  ]) {
    const term = page.locator("#statuts dt").filter({ hasText: label });
    await expect(term).toBeVisible();
    await expect(term.locator("+ dd")).toBeVisible();
  }
});
test("le styleguide interne répond", async ({ page }) => {
  const response = await page.goto("/styleguide");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("les en-têtes de sécurité sont présents", async ({ request }) => {
  const res = await request.get("/");
  expect(res.headers()["x-content-type-options"]).toBe("nosniff");
  expect(res.headers()["x-frame-options"]).toBe("DENY");
  expect(res.headers()["referrer-policy"]).toBe(
    "strict-origin-when-cross-origin",
  );
});
