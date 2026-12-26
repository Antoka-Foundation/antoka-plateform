import { test, expect } from "@playwright/test";

test("dossier exemple : bandeau, filtre et lien partageable", async ({
  page,
}) => {
  await page.goto("/evidence-operator/dossier-exemple");
  await expect(
    page.getByText("Entreprise fictive", { exact: true }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Exemple de dossier de preuve",
  );

  await page.getByRole("button", { name: /Contradictoire \(1\)/ }).click();
  await expect(page.getByRole("button", { name: /Gérant/ })).toBeVisible();

  await page.goto(
    "/evidence-operator/dossier-exemple?attr=constitution&statut=partial",
  );
  await expect(
    page.getByRole("heading", { name: "Constitution", exact: true }),
  ).toBeVisible();
});

test("dossier exemple : la preuve s’affiche près de la ligne choisie", async ({
  page,
}) => {
  await page.goto("/evidence-operator/dossier-exemple");
  await page.getByRole("button", { name: /Bénéficiaire effectif/ }).click();
  await expect(
    page.getByRole("heading", { level: 2, name: /Bénéficiaire effectif/ }),
  ).toBeInViewport();
  await expect(page).toHaveURL(/attr=/);
});

test("dossier exemple : le sommaire ouvre la famille", async ({
  page,
}, info) => {
  test.skip(info.project.name !== "desktop");
  await page.goto("/evidence-operator/dossier-exemple");
  await page
    .getByRole("navigation", { name: "Familles du dossier" })
    .getByRole("button", { name: /Pouvoirs/ })
    .click();
  await expect(
    page.getByRole("heading", { level: 2, name: "Étendue des pouvoirs" }),
  ).toBeVisible();
});

test("vérifier : code authentique avec masque de saisie", async ({ page }) => {
  await page.goto("/verifier");
  const input = page.getByLabel("Code de vérification");
  await input.fill("demo0001");
  await expect(input).toHaveValue("DEMO-0001");

  await page.getByRole("button", { name: "Vérifier", exact: true }).click();
  await expect(page).toHaveURL(/\/v\/DEMO-0001/);
  await expect(
    page.getByRole("heading", { name: "Document authentique" }),
  ).toBeVisible();
});

test("vérifier : états révoqué et introuvable", async ({ page }) => {
  await page.goto("/v/DEMO-0002");
  await expect(
    page.getByRole("heading", { name: /Document révoqué/ }),
  ).toBeVisible();

  await page.goto("/v/DEMO-0003");
  await expect(
    page.getByRole("heading", { name: /Aucun document ne correspond/ }),
  ).toBeVisible();
});

test("vérifier : dépôt de fichier → état « modifié »", async ({ page }) => {
  await page.goto("/verifier");
  await page.getByRole("tab", { name: "Déposer le fichier" }).click();
  await page.locator("#verify-file").setInputFiles({
    name: "document.pdf",
    mimeType: "application/pdf",
    buffer: Buffer.from("%PDF-1.4 exemple de test fictif"),
  });
  await expect(
    page.getByRole("heading", {
      name: /ne correspond pas à l'original scellé/,
    }),
  ).toBeVisible({ timeout: 15_000 });
});
test("indisponibilité de la démonstration et confidentialité", async ({
  page,
}) => {
  await page.goto("/v/TEST-9999");
  await expect(page.getByText(/Le contrôle n’a pas pu aboutir/)).toBeVisible();
  await expect(page).not.toHaveTitle(/TEST-9999/);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    /noindex/,
  );
});
