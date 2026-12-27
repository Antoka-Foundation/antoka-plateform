import { test, expect } from "@playwright/test";

test("deux orientations dès le premier écran et exemple fictif", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("header a[href='/contact']")).toBeVisible();
  for (const zone of ["[data-placement=hero]", "#livrable", "#produits"])
    await expect(
      page
        .locator(zone)
        .getByText(/Exemple fictif/)
        .filter({ visible: true })
        .first(),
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

test("chaque renvoi de l’accueil aboutit à une section existante", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("[data-placement=hero] a[href^='#']")).toHaveCount(
    4,
  );
  const links = await page
    .locator("main a[href*='#']")
    .evaluateAll((all) => [
      ...new Set(all.map((a) => a.getAttribute("href") as string)),
    ]);
  expect(links.length).toBeGreaterThanOrEqual(6);
  for (const href of links) {
    const [path, id] = href.split("#");
    if (path) await page.goto(path);
    await expect(page.locator(`[id="${id}"]`), href).toHaveCount(1);
    if (path) await page.goto("/");
  }
});

test("le constat du premier écran s’ouvre dans le dossier exemple", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Ouvrir ce constat" }).click();
  await expect(page).toHaveURL(/dossier-exemple\?attr=gerant/);
  await expect(
    page.getByRole("heading", { name: "Gérant", exact: true }),
  ).toBeVisible();
});

test("la photo de la capitale est réelle et créditée", async ({ page }) => {
  await page.goto("/");
  const photo = page.locator("figure:has(img[src*='antananarivo'])");
  await expect(photo.getByRole("img")).toHaveAttribute("alt", /Anosy/);
  await expect(photo.locator("a[rel~='license']")).toHaveText("CC BY 2.0");
});

test("les photos sont prêtes avant la visite", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.locator("img[src*='/_next/image']")).toHaveCount(0);
  // Convertisseur coupé : il pouvait bloquer une image pour tous (Next 16.2).
  const url = "/_next/image?url=%2Ffounders%2FCTO.png&w=640&q=75";
  expect((await request.get(url)).status()).toBe(404);
  const src = await page
    .locator("img[src*='antananarivo']")
    .getAttribute("src");
  const photo = await request.get(src!);
  expect(photo.headers()["cache-control"]).toContain("immutable");
});

test("le film ne se télécharge qu’à la lecture et se lit au clavier", async ({
  page,
}) => {
  const files: string[] = [];
  page.on("request", (r) => {
    if (/\.(webm|mp4)$/.test(r.url())) files.push(r.url());
  });
  await page.goto("/");
  const video = page.locator("#methode video");
  await video.scrollIntoViewIfNeeded();
  const play = page.getByRole("button", { name: /De la pièce au constat/ });
  await expect(play).toBeVisible();
  expect(files).toEqual([]);
  await play.press("Enter");
  await expect(video).toBeFocused();
  await expect
    .poll(() => video.evaluate((v) => (v as HTMLVideoElement).currentTime))
    .toBeGreaterThan(0);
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

test.describe("Exemples sans envoi de pièces", () => {
  test.use({ javaScriptEnabled: false });
  test("chaque choix change le constat même sans JavaScript", async ({
    page,
  }) => {
    await page.goto("/");
    for (const [code, before, after] of [
      ["B", "Gérants différents", "Même nom sur les deux pièces"],
      ["C", "Deux signatures requises", "Montant sous le plafond"],
      ["S", "Copie remplacée", "Version en cours"],
    ]) {
      await page
        .locator(`label:has(input[name="case"][value="${code}"])`)
        .click();
      const example = page.getByRole("article");
      await expect(example.getByText(before, { exact: true })).toBeVisible();
      await example.locator('label:has(input[value="1"])').click();
      await expect(example.getByText(after, { exact: true })).toBeVisible();
      await expect(example.getByText(before, { exact: true })).toBeHidden();
      await expect(page.locator("input[type=file]")).toHaveCount(0);
    }
  });
});

test("portrait du fondateur sur la page équipe", async ({ page }) => {
  await page.goto("/a-propos");
  const photo = page.locator('img[src*="tomefy"]');
  await photo.scrollIntoViewIfNeeded();
  await expect
    .poll(() => photo.evaluate((el) => (el as HTMLImageElement).naturalWidth))
    .toBeGreaterThan(0);
});
