import { test, expect } from "@playwright/test";

test("en-tête CSP présent", async ({ request }) => {
  const res = await request.get("/");
  const csp = res.headers()["content-security-policy"];
  expect(csp).toContain("default-src 'self'");
  expect(csp).toContain("frame-ancestors 'none'");
});

test("security.txt accessible", async ({ request }) => {
  const res = await request.get("/.well-known/security.txt");
  expect(res.status()).toBe(200);
  const body = await res.text();
  expect(body).toContain("Contact:");
});

test("JSON-LD Organization sur l'accueil", async ({ request }) => {
  const html = await (await request.get("/")).text();
  expect(html).toContain('"@type":"Organization"');
});

test("JSON-LD FAQPage sur /faq", async ({ request }) => {
  const html = await (await request.get("/faq")).text();
  expect(html).toContain('"@type":"FAQPage"');
});
test("le partage social produit un PNG", async ({ page, request }) => {
  await page.goto("/");
  const url = await page
    .locator('meta[property="og:image"]')
    .getAttribute("content");
  const res = await request.get(new URL(url!).pathname);
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toContain("image/png");
});
