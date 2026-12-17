import { verification } from "@/content/fr/signe";
import type { Metadata } from "next";
import Link from "next/link";
import { VerificationResult } from "@/components/sections/signe/VerificationResult";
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
    <section className="bg-navy-900 pb-20 pt-12">
      <div className="mx-auto w-full max-w-[720px] px-5 md:px-8">
        <h1 className="font-mono text-xs uppercase tracking-[0.14em] text-mist-500">
          {verification.title} · {normalizeCode(code)}
        </h1>
        <Link className="inline-block mt-3 underline" href="/verifier">
          {verification.retry}
        </Link>
        <div className="mt-4">
          <VerificationResult result={result} />
        </div>
        <p className="mt-8 text-center font-mono text-xs text-mist-500">
          Vérification fournie par Antoka Signe ·{" "}
          <Link href="/signe" className="text-gold-400 hover:underline">
            Qu&apos;est-ce que c&apos;est ?
          </Link>
        </p>
      </div>
    </section>
  );
}
