import { test, expect } from "@playwright/test";

test("Evidence Operator : sections clés", async ({ page }) => {
  const res = await page.goto("/evidence-operator");
  expect(res?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Sachez",
  );
  await expect(
    page.getByRole("heading", { name: /Neuf familles d'information/ }),
  ).toBeVisible();
  await expect(page.getByText("Existence juridique").first()).toBeVisible();
  await expect(page.getByText("Contradictoire").first()).toBeVisible();
});

test("Signe : triptyque et héros", async ({ page }) => {
  const res = await page.goto("/signe");
  expect(res?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "La signature malgache",
  );
  await expect(
    page.getByRole("heading", { name: "Signer", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Sceller", exact: true }),
  ).toBeVisible();
});

test("Signe · Vérifier : la bascule original/modifié change le résultat", async ({
  page,
}) => {
  await page.goto("/signe/verifier");
  await expect(page.getByText("Document authentique")).toBeVisible();

  await page
    .getByRole("switch", { name: "Voir un document modifié" })
    .click();
  await expect(
    page.getByText(/Ce document ne correspond pas à l'original scellé/),
  ).toBeVisible();
});
