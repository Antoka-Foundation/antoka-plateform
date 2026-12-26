import { verification } from "@/content/fr/signe";
import type { Metadata } from "next";
import Link from "next/link";
import { VerificationResult } from "@/components/sections/signe/VerificationResult";
import { PageBanner } from "@/components/layout/PageBanner";
import s from "@/components/landing/editorial.module.css";
import { mockResolveCode, normalizeCode } from "@/lib/verify";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: verification.result,
  robots: { index: false, follow: false },
};
export default async function VerificationResultPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const result = mockResolveCode(code);

  return (
    <div className={s.page}>
      <PageBanner
        crumb={normalizeCode(code)}
        parent={{ label: verification.title, href: "/verifier" }}
        title={verification.resultTitle}
      />
      <div className={s.mist}>
        <section className={s.wrap}>
          <div className="mx-auto max-w-[720px]">
            <VerificationResult result={result} />
            <div className="flex flex-wrap items-center justify-between gap-x-8">
              <Link className={s.textLink} href="/verifier">
                {verification.retry}
              </Link>
              <Link className={s.textLink} href="/signe">
                {verification.about}
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
