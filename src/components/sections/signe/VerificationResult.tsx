import { verification } from "@/content/fr/signe";
import { CheckCircle2, XCircle, ShieldX, SearchX, Clock } from "lucide-react";
import type { VerifyResponse } from "@/lib/verify";
import { cn } from "@/lib/utils";

const kindLabel = {
  signed: "Document signé",
  sealed: "Document scellé",
  issued: "Document émis",
} as const;

export function VerificationResult({ result }: { result: VerifyResponse }) {
  const config = {
    authentic: {
      Icon: CheckCircle2,
      title: "Document authentique",
      tone: "border-verified-light/50",
      icon: "bg-verified-light/12 text-verified-light",
    },
    revoked: {
      Icon: ShieldX,
      title: "Document révoqué par son émetteur",
      tone: "border-contradictory-light/50",
      icon: "bg-contradictory-light/12 text-contradictory-light",
    },
    mismatch: {
      Icon: XCircle,
      title: "Ce fichier ne correspond pas à l'original scellé",
      tone: "border-contradictory-light/50",
      icon: "bg-contradictory-light/12 text-contradictory-light",
    },
    not_found: {
      Icon: SearchX,
      title: "Aucun document ne correspond à ce code",
      tone: "border-line bg-white",
      icon: "bg-brume text-ink-700",
    },
    unavailable: {
      Icon: Clock,
      title: "Vérification momentanément impossible",
      tone: "border-partial-light/50",
      icon: "bg-partial-light/12 text-partial-light",
    },
  }[result.state];

  const Icon = config.Icon;

  return (
    <div
      aria-live="polite"
      className={cn(
        "rounded-[var(--radius-lg)] border bg-white p-6 text-ink-900 md:p-10",
        config.tone,
      )}
    >
      <p className="!mt-0 mb-6 text-sm font-medium">{verification.demo}</p>
      <div className="flex items-center gap-5">
        <span
          className={cn(
            "flex size-14 shrink-0 items-center justify-center rounded-full",
            config.icon,
          )}
        >
          <Icon aria-hidden className="size-7" />
        </span>
        <h2 className="!max-w-none !text-[1.75rem]">{config.title}</h2>
      </div>

      {result.state === "authentic" && (
        <dl className="mt-5 grid gap-5 border-t border-line pt-6 sm:grid-cols-2">
          <div>
            <dt className="text-ink-600">Type</dt>
            <dd>{kindLabel[result.kind]}</dd>
          </div>
          <div>
            <dt className="text-ink-600">Émetteur</dt>
            <dd>{result.issuer}</dd>
          </div>
          <div>
            <dt className="text-ink-600">Scellé le</dt>
            <dd>{result.sealedAt}</dd>
          </div>
          <div>
            <dt className="text-ink-600">Statut</dt>
            <dd>Non révoqué</dd>
          </div>
          {result.signers && result.signers.length > 0 && (
            <div className="sm:col-span-2">
              <dt className="text-ink-600">Signataires</dt>
              <dd>{result.signers.join(", ")}</dd>
            </div>
          )}
          <div className="sm:col-span-2">
            <dt className="text-ink-600">Empreinte</dt>
            <dd className="font-mono text-xs text-ink-700">{result.digest}</dd>
          </div>
        </dl>
      )}

      {result.state === "revoked" && (
        <dl className="mt-5 grid gap-5 border-t border-line pt-6">
          <div>
            <dt className="text-ink-600">Émetteur</dt>
            <dd>{result.issuer}</dd>
          </div>
          <div>
            <dt className="text-ink-600">Révoqué le</dt>
            <dd>{result.revokedAt}</dd>
          </div>
          {result.publicReason && (
            <div>
              <dt className="text-ink-600">Motif</dt>
              <dd>{result.publicReason}</dd>
            </div>
          )}
        </dl>
      )}

      {result.state === "authentic" && (
        <p className="mt-4">{verification.compare}</p>
      )}
      {result.state === "revoked" && (
        <p className="mt-4">{verification.revoked}</p>
      )}
      {result.state === "mismatch" && (
        <p className="mt-3 text-sm text-ink-700">
          Le document a pu être modifié après sa signature. Demandez
          l&apos;original à son émetteur.
        </p>
      )}

      {result.state === "not_found" && (
        <p className="mt-3 text-sm text-ink-700">{verification.unknown}</p>
      )}

      {result.state === "unavailable" && (
        <p className="mt-3 text-sm text-ink-700">{verification.failure}</p>
      )}
    </div>
  );
}
