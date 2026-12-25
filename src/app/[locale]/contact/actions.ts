"use server";
import { headers } from "next/headers";
import { z } from "zod";
import { sendContactEmail } from "@/lib/mailer";
import { source } from "@/lib/acquisition";
import {
  contactCopy as c,
  evidenceNeeds,
  generalNeeds,
  signeNeeds,
} from "@/content/fr/contact";
export type ContactState = {
  status: "idle" | "error" | "success";
  reference?: string;
  message?: string;
};
const schema = z
  .object({
    code: z.enum(["B", "C", "S", "evidence", "signe", "contact"]),
    reference: z.uuid().optional(),
    organisation: z.string().trim().min(2).max(120),
    role: z.string().trim().min(2).max(100),
    email: z.email().max(254),
    need: z.string(),
    type: z.string().trim().min(1).max(90).optional(),
    frequency: z.string().trim().min(1).max(90).optional(),
    volume: z.coerce.number().int().positive().max(999999).optional(),
    deadline: z.union([z.literal(""), z.iso.date()]).optional(),
    message: z.string().trim().max(900).default(""),
    consent: z.literal("on"),
    website: z.literal("").optional(),
  })
  .refine((d) => {
    if (d.code === "contact") return generalNeeds.includes(d.need);
    if (!d.volume) return false;
    if (d.code === "S" || d.code === "signe")
      return !!d.type && !!d.frequency && signeNeeds.includes(d.need);
    if (d.code === "B" || d.code === "C")
      return d.need === evidenceNeeds[d.code === "B" ? 0 : 1];
    return evidenceNeeds.includes(d.need);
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

  const parsed = schema.safeParse(raw);
  if (!parsed.success) return { status: "error", message: c.invalid };
  const ip =
    (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";
  if (rateLimited(ip)) return { status: "error", message: c.limit };
  const d = parsed.data;
  const reference = d.reference ?? crypto.randomUUID();
  const result = await sendContactEmail({
    ...d,
    source: source(raw.source),
    reference,
  });
  return result.ok
    ? { status: "success", reference }
    : { status: "error", message: c.network };
}
