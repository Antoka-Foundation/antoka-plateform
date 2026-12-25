/**
 * Transport e-mail du formulaire de contact.
 * - Si `RESEND_API_KEY` + `CONTACT_INBOX` sont définis : envoi via l'API Resend.
 * - Sinon : no-op (aucun secret requis), on journalise seulement l'absence de
 *   transport — jamais le contenu du message ni de données personnelles.
 * Voir base/09 §8.
 */
export type ContactPayload = {
  code: string;
  reference: string;
  source: string;
  need: string;
  type?: string;
  frequency?: string;
  volume?: number;
  deadline?: string;
  role: string;
  organisation: string;
  email: string;

  message: string;
};

export async function sendContactEmail(
  payload: ContactPayload,
): Promise<{ ok: boolean; skipped: boolean }> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_INBOX;
  const from = process.env.CONTACT_FROM ?? "Antoka <no-reply@antoka.mg>";

  if (process.env.CONTACT_TEST_MODE === "1") return { ok: true, skipped: true };
  if (!apiKey || !to) {
    console.warn(
      "[contact] transport e-mail non configuré (RESEND_API_KEY/CONTACT_INBOX absents).",
    );
    return { ok: false, skipped: true };
  }

  const text = [
    `Référence : ${payload.reference}`,
    `Offre : ${payload.code}`,
    `Canal : ${payload.source}`,
    `Besoin : ${payload.need}`,
    `Volume : ${payload.volume ?? "—"}`,
    `Échéance : ${payload.deadline || "—"}`,
    `Type : ${payload.type || "—"}`,
    `Fréquence : ${payload.frequency || "—"}`,
    `Fonction : ${payload.role}`,
    `Organisation : ${payload.organisation}`,
    `E-mail : ${payload.email}`,

    "",
    payload.message || "(aucun message)",
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      signal: AbortSignal.timeout(12000),
      headers: {
        "Idempotency-Key": payload.reference,
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to,
        subject: `[Antoka][${payload.code}] ${payload.reference}`,
        text,
      }),
    });
    if (!res.ok) {
      console.error("[contact] échec transport e-mail", res.status);
      return { ok: false, skipped: false };
    }
    return { ok: true, skipped: false };
  } catch {
    console.error("[contact] erreur réseau transport e-mail");
    return { ok: false, skipped: false };
  }
}
