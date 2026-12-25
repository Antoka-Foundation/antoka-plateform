import { afterEach, expect, it, vi } from "vitest";
import { source } from "@/lib/acquisition";
import { sendContactEmail } from "@/lib/mailer";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});
it("n’attribue que les canaux prévus", () => {
  expect(source("linkedin")).toBe("linkedin");
  expect(source("email")).toBe("email");
  expect(source("partenaire")).toBe("partenaire");
  expect(source("exemple@example.org")).toBe("site");
  expect(source(null)).toBe("site");
});
it("réutilise la référence après erreur et transmet le périmètre à la boîte de réception", async () => {
  vi.stubEnv("CONTACT_TEST_MODE", "0");
  vi.stubEnv("RESEND_API_KEY", "EXEMPLE");
  vi.stubEnv("CONTACT_INBOX", "exemple@example.org");
  const transport = vi
    .fn()
    .mockResolvedValueOnce({ ok: false, status: 503 })
    .mockResolvedValueOnce({ ok: true });
  vi.stubGlobal("fetch", transport);
  vi.spyOn(console, "error").mockImplementation(() => {});
  const payload = {
    reference: crypto.randomUUID(),
    code: "S",
    source: "email",
    organisation: "EXEMPLE Formation",
    role: "Direction",
    email: "exemple@example.org",
    need: "Corrections",
    frequency: "Mensuelle",
    type: "Centre",
    volume: 35,
    deadline: "2027-02-12",
    message: "",
  };
  expect((await sendContactEmail(payload)).ok).toBe(false);
  expect((await sendContactEmail(payload)).ok).toBe(true);
  expect(transport).toHaveBeenCalledTimes(2);
  for (const [, request] of transport.mock.calls) {
    expect(request.headers["Idempotency-Key"]).toBe(payload.reference);
    const { subject, text } = JSON.parse(request.body);
    expect(subject).toContain("[S]");
    expect(subject).not.toContain(payload.email);
    for (const value of [
      "35",
      "Mensuelle",
      "2027-02-12",
      "Corrections",
      "Canal : email",
    ])
      expect(text).toContain(value);
  }
});
