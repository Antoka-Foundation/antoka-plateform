"use client";

import { verification } from "@/content/fr/signe";
import * as React from "react";
import { useRouter } from "next/navigation";
import { UploadCloud } from "lucide-react";
import { VerificationResult } from "@/components/sections/signe/VerificationResult";
import {
  isValidCode,
  normalizeCode,
  sha256Hex,
  verifyByHash,
  type VerifyResponse,
} from "@/lib/verify";
import { cn } from "@/lib/utils";

type Tab = "code" | "file";

export function VerifyPortal() {
  const router = useRouter();
  const [tab, setTab] = React.useState<Tab>("code");

  // Onglet code
  const [code, setCode] = React.useState("");
  const [codeError, setCodeError] = React.useState(false);

  // Onglet fichier
  const [hashing, setHashing] = React.useState(false);
  const [result, setResult] = React.useState<VerifyResponse | null>(null);
  const [hashError, setHashError] = React.useState(false);

  function submitCode(event: React.FormEvent) {
    event.preventDefault();
    if (!isValidCode(code)) {
      setCodeError(true);
      return;
    }
    setCodeError(false);
    router.push(`/v/${normalizeCode(code)}`);
  }

  async function onFile(file: File | undefined) {
    if (!file) return;
    setResult(null);
    setHashError(false);
    setHashing(true);
    try {
      const hash = await sha256Hex(file);
      const res = await verifyByHash(hash);
      setResult(res);
    } catch {
      setHashError(true);
    } finally {
      setHashing(false);
    }
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Méthode de vérification"
        className="flex gap-7 border-b border-line"
      >
        <button
          role="tab"
          type="button"
          aria-selected={tab === "code"}
          onClick={() => setTab("code")}
          className={cn(
            "-mb-px min-h-12 cursor-pointer border-b-[3px] font-medium transition-colors",
            tab === "code"
              ? "border-gold-500 text-ink-900"
              : "border-transparent text-ink-600 hover:text-ink-900",
          )}
        >
          Saisir le code
        </button>
        <button
          role="tab"
          type="button"
          aria-selected={tab === "file"}
          onClick={() => setTab("file")}
          className={cn(
            "-mb-px min-h-12 cursor-pointer border-b-[3px] font-medium transition-colors",
            tab === "file"
              ? "border-gold-500 text-ink-900"
              : "border-transparent text-ink-600 hover:text-ink-900",
          )}
        >
          Déposer le fichier
        </button>
      </div>

      <div className="mt-6">
        {tab === "code" && (
          <form onSubmit={submitCode} className="flex flex-col gap-3">
            <label
              htmlFor="verify-code"
              className="text-sm font-medium text-ink-900"
            >
              Code de vérification
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="verify-code"
                name="code"
                value={code}
                onChange={(e) => setCode(normalizeCode(e.target.value))}
                placeholder="EX. AB12-CD34"
                autoComplete="off"
                spellCheck={false}
                aria-invalid={codeError}
                aria-describedby={codeError ? "verify-code-error" : undefined}
                className="h-14 w-full rounded-[var(--radius-sm)] border border-[#7b8a9e] bg-white px-4 text-lg sm:max-w-[260px] font-mono tracking-wider text-ink-900 placeholder:text-ink-600 focus-visible:outline-2 focus-visible:outline-navy-900"
              />
              <button
                type="submit"
                className="inline-flex h-14 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] bg-navy-900 px-8 font-medium text-white transition-colors hover:bg-navy-700"
              >
                Vérifier
              </button>
            </div>
            {codeError && (
              <p
                id="verify-code-error"
                className="text-sm text-contradictory-light"
              >
                Le code doit ressembler à AB12-CD34.
              </p>
            )}
            <p className="text-sm text-ink-600">
              Scanner un QR code Antoka vous amène directement au résultat.
            </p>
          </form>
        )}

        {tab === "file" && (
          <div className="flex flex-col gap-3">
            <label
              htmlFor="verify-file"
              className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-[var(--radius-lg)] border border-dashed transition-colors focus-within:outline-2 focus-within:outline-navy-900 border-[#7b8a9e] bg-white p-10 text-center hover:border-navy-900"
            >
              <UploadCloud aria-hidden className="size-8 text-ink-700" />
              <span className="text-sm font-medium text-ink-900">
                Déposer un PDF
              </span>
              <span className="text-sm text-ink-600">
                Votre fichier ne quitte pas votre appareil : seule son empreinte
                numérique est calculée et comparée.
              </span>
              <input
                id="verify-file"
                type="file"
                accept="application/pdf"
                className="sr-only"
                onChange={(e) => onFile(e.target.files?.[0])}
              />
            </label>
            {hashing && (
              <p className="text-sm text-ink-700">
                Calcul de l&apos;empreinte…
              </p>
            )}
            {hashError && (
              <p className="text-sm text-contradictory-light">
                {verification.failure}
              </p>
            )}
            {result && <VerificationResult result={result} />}
          </div>
        )}
      </div>
    </div>
  );
}
