import { test, expect } from "@playwright/test";

test("contact : le formulaire s'envoie et affiche la confirmation", async ({
  page,
}) => {
  const res = await page.goto("/contact");
  expect(res?.status()).toBe(200);

  await page.getByLabel("Nom et prénom *").fill("EXEMPLE Test");
  await page.getByLabel("Fonction *").fill("Associé");
  await page.getByLabel("E-mail professionnel *").fill("exemple@test.mg");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Envoyer mon message" }).click();

  await expect(
    page.getByRole("heading", {
      name: "Merci, votre demande a bien été reçue.",
    }),
  ).toBeVisible();
});

test("contact : l'intention présélectionnée change les champs", async ({
  page,
}) => {
  await page.goto("/contact?intent=pilote-evidence");
  // Le champ conditionnel « Type d'organisation » (pilote) est présent.
  await expect(page.getByLabel("Type d'organisation *")).toBeVisible();
});

test("confiance, à-propos, FAQ répondent", async ({ page }) => {
  for (const path of ["/confiance", "/a-propos", "/faq"]) {
    const res = await page.goto(path);
    expect(res?.status(), path).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  }
});

test("pages légales : bandeau « version provisoire »", async ({ page }) => {
  for (const path of ["/mentions-legales", "/confidentialite", "/cgu"]) {
    const res = await page.goto(path);
    expect(res?.status(), path).toBe(200);
    await expect(
      page.getByText("Version provisoire — en cours de validation juridique."),
    ).toBeVisible();
  }
});

test("contact conserve la saisie après erreur serveur", async ({ page }) => {
  await page.goto("/contact?intent=inconnu");
  await expect(page.locator("h1")).toHaveText("Contacter Antoka");
  await page.getByLabel("Nom et prénom *").fill("X");
  await page.getByLabel("Fonction *").fill("Associé");
  await page.getByLabel("E-mail professionnel *").fill("exemple@test.mg");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Envoyer mon message" }).click();
  await expect(page.getByText("Indiquez votre nom.")).toBeVisible();
  await expect(page.getByLabel("Fonction *")).toHaveValue("Associé");
  await expect(page.getByRole("checkbox")).toBeChecked();
});
