import { verification } from "@/content/fr/signe";
import type { Metadata } from "next";
import { VerifyPortal } from "@/components/sections/signe/VerifyPortal";
import { buildMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/layout/PageBanner";
import s from "@/components/landing/editorial.module.css";

export function generateMetadata(): Metadata {
  return buildMetadata({
    title: verification.title,
    description: verification.intro,
    path: "/verifier",
    noindex: true,
  });
}

export default function VerifierPage() {
  return (
    <div className={s.page}>
      <PageBanner
        crumb={verification.title}
        parent={{ label: "Antoka Signe", href: "/signe" }}
        title={verification.title}
        lead={verification.intro}
      />
      <div className={s.mist}>
        <section className={s.split}>
          <div>
            <h2 className="!text-[1.6rem]">{verification.modeTitle}</h2>
            <p>{verification.modeText}</p>
            <dl className="mt-5 grid max-w-xs gap-px">
              {verification.codes.map(([code, state]) => (
                <div
                  key={code}
                  className="flex justify-between border-b border-line py-3"
                >
                  <dt className="font-mono text-ink-900">{code}</dt>
                  <dd className="text-ink-700">{state}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className={s.receipt}>
            <VerifyPortal />
          </div>
        </section>
      </div>
    </div>
  );
}
