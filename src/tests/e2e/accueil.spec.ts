import { test, expect } from "@playwright/test";

test("accueil : les sections principales sont présentes", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "La preuve",
  );
  await expect(
    page.getByRole("heading", { name: /Prouver qui est derrière/ }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: /Une preuve Antoka se/ }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: /Montrez ce que vous/ }),
  ).toBeVisible();
  await expect(page.getByText("Antoka Evidence Operator").first()).toBeVisible();
});

test("accueil : la FAQ s'ouvre", async ({ page }) => {
  await page.goto("/");
  await page.getByText("Pourquoi ne donnez-vous pas de score ?").click();
  await expect(
    page.getByText(/Parce qu'un chiffre cache ses raisons/),
  ).toBeVisible();
});

test("accueil : les onglets publics changent de panneau", async (
  { page },
  testInfo,
) => {
  test.skip(testInfo.project.name !== "desktop", "onglets bureau");
  await page.goto("/");
  await page.getByRole("tab", { name: "Avocats et fonds" }).click();
  await expect(page.getByRole("tabpanel")).toContainText(
    "sachez qui détient",
  );
});
