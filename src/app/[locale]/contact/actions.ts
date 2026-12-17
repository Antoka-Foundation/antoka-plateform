"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { sendContactEmail } from "@/lib/mailer";
import { contactCopy, intents } from "@/content/fr/contact";

export type ContactState = {
  status: "idle" | "success" | "error";
  intent?: string;
  message?: string;
  errors?: Record<string, string>;
};

const intentValues = intents.map((i) => i.value) as [string, ...string[]];

const schema = z
  .object({
    intent: z.enum(intentValues, {
      message: contactCopy.errors.intent,
    }),
    name: z.string().trim().min(2, contactCopy.errors.name),
    role: z.string().trim().min(2, "Indiquez votre fonction."),
    organisation: z.string().trim().optional().default(""),
    email: z.string().trim().email(contactCopy.errors.email),
    phone: z.string().trim().optional().default(""),
    message: z.string().trim().max(4000).optional().default(""),
    consent: z.literal("on", {
      message: contactCopy.errors.consent,
    }),
    type: z.string().trim().optional().default(""),
    website: z.string().optional().default(""),
  })
  .refine((d) => d.intent === "autre" || d.organisation.length >= 2, {
    message: "Indiquez votre organisation.",
    path: ["organisation"],
  });

// Limitation de débit en mémoire (best-effort ; à remplacer par Upstash en prod).
const RATE_LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= RATE_LIMIT) return true;
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const raw = Object.fromEntries(formData.entries());

  // Champ piège : un bot remplit « website ». On feint le succès sans envoyer.
  if (typeof raw.website === "string" && raw.website.trim() !== "") {
    redirect("/contact?envoye=1");
  }

  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!errors[key]) errors[key] = issue.message;
    }
    return {
      status: "error",
      message: "Vérifiez les champs indiqués.",
      errors,
    };
  }

  const headersList = await headers();
  const ip =
    headersList.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip)) {
    return {
      status: "error",
      message:
        "Trop de demandes envoyées. Réessayez dans quelques minutes ou écrivez-nous par e-mail.",
    };
  }

  const data = parsed.data;
  const result = await sendContactEmail({
    intent: data.intent,
    name: data.name,
    role: data.role,
    organisation: data.organisation,
    email: data.email,
    phone: data.phone,
    message: data.message,
  });

  if (!result.ok) {
    return { status: "error", message: contactCopy.errors.network };
  }

  if (formData.get("enhanced") === "1")
    return { status: "success", intent: data.intent };
  redirect(`/contact?envoye=1&intent=${data.intent}`);
}
