import { test, expect } from "@playwright/test";

test("demande de cadrage envoyée avec référence", async ({ page }) => {
  await page.goto("/evidence-operator/pouvoirs-de-signature?src=linkedin");
  await page.getByLabel("Organisation").fill("EXEMPLE Audit");
  await page.getByLabel("Votre fonction").fill("Associé");
  await page.getByLabel("E-mail professionnel").fill("exemple@test.mg");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Envoyer ma demande" }).click();
  await expect(page.locator("main [role=status]")).toContainText("Référence");
});
test("contact prérempli via une ancienne URL", async ({ page }) => {
  await page.goto("/contact?intent=acces-signe");
  await expect(page.getByLabel("Besoin principal")).toHaveValue(
    "Attestations de formation",
  );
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
  await page.goto("/contact?intent=autre");
  await page.getByLabel("Organisation").fill("  ");
  await page.getByLabel("Votre fonction").fill("Associé");
  await page.getByLabel("E-mail professionnel").fill("exemple@test.mg");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Envoyer ma demande" }).click();
  await expect(page.locator("form [role=alert]")).toBeVisible();
  await expect(page.getByLabel("Votre fonction")).toHaveValue("Associé");
  await expect(page.getByRole("checkbox")).toBeChecked();
});
test("lot Signe sans JavaScript", async ({ browser }, info) => {
  test.skip(info.project.name !== "desktop");
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.goto("/signe/attestations-de-formation");
  for (const [name, value] of Object.entries({
    organisation: "EXEMPLE Formation",
    role: "Direction",
    email: "exemple@example.org",
    type: "Centre",
    frequency: "Mensuelle",
    volume: "35",
  }))
    await page.locator('[name="' + name + '"]').fill(value);
  await page.locator("select").selectOption({ index: 1 });
  await page.getByRole("checkbox").check();
  await page.locator("form button").click();
  await expect(page.locator("main [role=status]")).toContainText("Référence");
  await page.close();
});
