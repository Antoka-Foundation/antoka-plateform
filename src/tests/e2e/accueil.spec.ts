import { test, expect } from "@playwright/test";

test("accueil et extrait fictif", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toHaveText(
    "Vérifiez une entreprise avant de vous engager.",
  );
  await expect(page.locator("header a[href='/verifier']")).toBeVisible();
  await expect(
    page.getByText("Extrait de dossier · Exemple fictif"),
  ).toBeVisible();
  await page.getByText("Gérant", { exact: true }).click();
  await expect(page.getByText(/Statuts ≠ dernier PV/)).toBeVisible();
  await expect(
    page.getByRole("heading", { name: /Une équipe basée/ }),
  ).toBeVisible();
});
test("questions et accès au pilote", async ({ page }) => {
  await page.goto("/");
  await page.getByText("Que contient un dossier de preuve ?").click();
  await expect(page.getByText(/Il présente les informations/)).toBeVisible();
  await page
    .getByRole("link", { name: "Demander un dossier pilote" })
    .first()
    .click();
  await expect(page.locator("h1")).toHaveText("Demander un dossier pilote");
  await page.locator('[value="acces-signe"]').check();
  await expect(page.locator("h1")).toHaveText(
    "Demander un accès anticipé à Antoka Signe",
  );
});
