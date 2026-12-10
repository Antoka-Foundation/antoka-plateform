import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { RichTitle } from "@/components/ui/RichTitle";
import { ContactForm } from "@/components/contact/ContactForm";
import { buildMetadata } from "@/lib/seo";
import {
  contactMeta,
  contactCopy,
  intents,
  type IntentValue,
} from "@/content/fr/contact";
import { site } from "@/config/site";

export function generateMetadata(): Metadata {
  return buildMetadata({
    title: contactMeta.title,
    description: contactMeta.description,
    path: "/contact",
  });
}

const validIntents = intents.map((i) => i.value);

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ intent?: string; envoye?: string }>;
}) {
  const sp = await searchParams;
  const defaultIntent: IntentValue = validIntents.includes(
    sp.intent as IntentValue,
  )
    ? (sp.intent as IntentValue)
    : "autre";
  const sent = sp.envoye === "1";

  return (
    <section className="bg-navy-900 pb-24 pt-16 lg:pt-24">
      <div className="mx-auto w-full max-w-[1240px] px-5 md:px-8 lg:px-12">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-mist-500">
          CONTACT
        </p>
        <RichTitle
          as="h1"
          text={contactCopy.h1}
          className="mt-5 text-[length:var(--text-display-lg)] font-medium font-display leading-[1.05] text-mist-100"
        />
        <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-mist-300">
          {contactCopy.lead}
        </p>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="rounded-[var(--radius-xl)] border border-navy-700 bg-navy-850 p-6 md:p-8">
            {sent ? (
              <div className="flex flex-col items-start gap-3">
                <CheckCircle2
                  aria-hidden
                  className="size-10 text-verified-dark"
                />
                <h2 className="font-display text-2xl text-mist-100">
                  {contactCopy.success.title}
                </h2>
                <p className="max-w-[52ch] text-mist-300">
                  {contactCopy.success.body}
                </p>
                <Link
                  href="/evidence-operator/dossier-exemple"
                  className="mt-2 text-sm font-semibold text-gold-400 hover:underline"
                >
                  Parcourir le dossier exemple →
                </Link>
              </div>
            ) : (
              <ContactForm defaultIntent={defaultIntent} />
            )}
          </div>

          <aside className="flex flex-col gap-6">
            {contactCopy.reassurance.map((item, i) => (
              <div
                key={i}
                className="rounded-[var(--radius-lg)] border border-navy-700 bg-navy-900 p-5 text-sm text-mist-300"
              >
                {item}
              </div>
            ))}
            <div className="rounded-[var(--radius-lg)] border border-navy-700 p-5">
              <p className="font-mono text-xs uppercase tracking-wide text-mist-500">
                E-mail direct
              </p>
              <a
                href={`mailto:${site.contactEmail}`}
                className="mt-1 block text-gold-400 hover:underline"
              >
                {site.contactEmail}
              </a>
              <p className="mt-3 font-mono text-xs text-mist-500">
                Antananarivo, Madagascar
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
