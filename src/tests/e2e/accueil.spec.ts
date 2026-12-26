import { test, expect } from "@playwright/test";

test("deux orientations dès le premier écran et exemple fictif", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("header a[href='/contact']")).toBeVisible();
  await expect(
    page.getByText("Exemple fictif", { exact: true }).filter({ visible: true }),
  ).toBeVisible();
  for (const label of [/Je dois vérifier/, /Je dois gérer/])
    await expect(page.getByRole("link", { name: label })).toBeInViewport({
      ratio: 1,
    });
  await page.getByRole("link", { name: /Je dois vérifier/ }).click();
  await expect(page).toHaveURL(/evidence-operator$/);
  await page.getByRole("link", { name: /Examiner un portefeuille/ }).click();
  await expect(page.locator('[name="volume"]')).toHaveValue("5");
});
test("accès au contact et à Signe", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: /Je dois gérer/ }).click();
  await expect(page).toHaveURL(/signe$/);
  await page.getByRole("link", { name: /Voir le détail du lot/ }).click();
  await expect(page.locator('[name="frequency"]')).toBeVisible();
  await page.goto("/");
  await page.getByRole("link", { name: /Décrire mon besoin/ }).click();
  await expect(page.locator("form")).toBeVisible();
});

test("les flèches du clavier changent la fiche et sa destination", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("radio", { name: /portefeuille/i }).focus();
  for (const [name, title, url] of [
    [
      /Mandat|Pouvoirs de signature/,
      "Pouvoir de signature",
      "/evidence-operator/pouvoirs-de-signature",
    ],
    [
      "Attestation",
      "Suivi d’une attestation",
      "/signe/attestations-de-formation",
    ],
  ] as const) {
    await page.keyboard.press("ArrowRight");
    await expect(page.getByRole("radio", { name })).toBeChecked();
    const article = page.getByRole("article");
    await expect(article).toHaveCount(1);
    await expect(article.getByText(title, { exact: true })).toBeVisible();
    await expect(article.getByRole("link")).toHaveAttribute("href", url);
  }
});
