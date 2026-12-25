import { test, expect } from "@playwright/test";

for (const [path, label] of [
  ["/evidence-operator", "Demander un cadrage"],
  ["/signe", "Discuter d’un lot pilote"],
  ["/signe/attestations-de-formation", "Discuter d’un lot pilote"],
  [
    "/evidence-operator/portefeuille-entreprises",
    "Demander un cadrage pour cinq entreprises",
  ],
  [
    "/evidence-operator/pouvoirs-de-signature",
    "Décrire l’opération à examiner",
  ],
]) {
  test(path + " oriente vers son formulaire", async ({ page }) => {
    await page.goto(path);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(
      page.getByRole("banner").getByRole("link", { name: "Parler à Antoka" }),
    ).toHaveAttribute("href", "#demande");
    await page.getByRole("link", { name: label }).click();
    await expect(page.locator("#demande")).toBeInViewport();
    await expect(page.locator("form input[type=file]")).toHaveCount(0);
    await expect(page.locator("form [name=volume]")).toBeVisible();
  });
}
test("anciennes URL Signe", async ({ page }) => {
  for (const path of ["/signe/tarifs", "/signe/verifier"]) {
    await page.goto(path);
    await expect(page).toHaveURL(/attestations-de-formation$/);
  }
});
