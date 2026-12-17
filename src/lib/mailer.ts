/**
 * Transport e-mail du formulaire de contact.
 * - Si `RESEND_API_KEY` + `CONTACT_INBOX` sont définis : envoi via l'API Resend.
 * - Sinon : no-op (aucun secret requis), on journalise seulement l'absence de
 *   transport — jamais le contenu du message ni de données personnelles.
 * Voir base/09 §8.
 */
export type ContactPayload = {
  intent: string;
  name: string;
  role: string;
  organisation: string;
  email: string;
  phone: string;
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
    `Intention : ${payload.intent}`,
    `Nom : ${payload.name}`,
    `Fonction : ${payload.role}`,
    `Organisation : ${payload.organisation}`,
    `E-mail : ${payload.email}`,
    `Téléphone : ${payload.phone || "—"}`,
    "",
    payload.message || "(aucun message)",
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to,
        subject: `[Antoka][${payload.intent}] ${payload.organisation || payload.name}`,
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
