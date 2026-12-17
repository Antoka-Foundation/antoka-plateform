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
        className="flex gap-2"
      >
        <button
          role="tab"
          type="button"
          aria-selected={tab === "code"}
          onClick={() => setTab("code")}
          className={cn(
            "rounded-[var(--radius-sm)] px-4 py-2 text-sm font-medium",
            tab === "code"
              ? "bg-navy-800 text-gold-400"
              : "text-mist-400 hover:text-mist-200",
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
            "rounded-[var(--radius-sm)] px-4 py-2 text-sm font-medium",
            tab === "file"
              ? "bg-navy-800 text-gold-400"
              : "text-mist-400 hover:text-mist-200",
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
              className="text-sm font-medium text-mist-200"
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
                className="h-12 w-full max-w-[240px] rounded-[var(--radius-sm)] border border-navy-700 bg-navy-850 px-3 font-mono tracking-wider text-mist-100 placeholder:text-mist-500 focus-visible:border-gold-400 focus-visible:outline-none"
              />
              <button
                type="submit"
                className="inline-flex h-12 items-center justify-center rounded-[var(--radius-md)] bg-gold-500 px-6 font-semibold text-navy-900 hover:bg-gold-600"
              >
                Vérifier
              </button>
            </div>
            {codeError && (
              <p
                id="verify-code-error"
                className="text-xs text-contradictory-dark"
              >
                Le code doit ressembler à AB12-CD34.
              </p>
            )}
            <p className="text-xs text-mist-500">
              Scanner un QR code Antoka vous amène directement au résultat.
            </p>
          </form>
        )}

        {tab === "file" && (
          <div className="flex flex-col gap-3">
            <label
              htmlFor="verify-file"
              className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-[var(--radius-lg)] border border-dashed focus-within:outline-2 focus-within:outline-gold-400 border-navy-600 bg-navy-850 p-8 text-center hover:border-gold-500/40"
            >
              <UploadCloud aria-hidden className="size-8 text-mist-400" />
              <span className="text-sm font-medium text-mist-200">
                Déposer un PDF
              </span>
              <span className="text-xs text-mist-500">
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
              <p className="text-sm text-mist-400">
                Calcul de l&apos;empreinte…
              </p>
            )}
            {hashError && (
              <p className="text-sm text-contradictory-dark">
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
