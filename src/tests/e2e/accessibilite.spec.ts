import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.use({ contextOptions: { reducedMotion: "reduce" } });

for (const path of [
  "/",
  "/evidence-operator",
  "/evidence-operator/pouvoirs-de-signature",
  "/evidence-operator/dossier-exemple",
  "/signe",
  "/methode",
  "/confiance",
  "/a-propos",
  "/contact",
  "/faq",
  "/verifier",
  "/v/DEMO-0001",
  "/confidentialite",
]) {
  test(`${path} : axe et largeur`, async ({ page }) => {
    await page.goto(path);
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(
      violations.map((v) => [v.id, v.nodes.map((n) => n.target.join(" "))]),
    ).toEqual([]);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      ),
    ).toBeLessThanOrEqual(0);
  });
}
