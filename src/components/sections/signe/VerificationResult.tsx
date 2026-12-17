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
      tone: "border-verified-dark/40 bg-verified-dark/10",
      icon: "bg-verified-dark/20 text-verified-dark",
    },
    revoked: {
      Icon: ShieldX,
      title: "Document révoqué par son émetteur",
      tone: "border-contradictory-dark/40 bg-contradictory-dark/10",
      icon: "bg-contradictory-dark/20 text-contradictory-dark",
    },
    mismatch: {
      Icon: XCircle,
      title: "Ce fichier ne correspond pas à l'original scellé",
      tone: "border-contradictory-dark/40 bg-contradictory-dark/10",
      icon: "bg-contradictory-dark/20 text-contradictory-dark",
    },
    not_found: {
      Icon: SearchX,
      title: "Aucun document ne correspond à ce code",
      tone: "border-navy-700 bg-navy-850",
      icon: "bg-navy-700 text-mist-300",
    },
    unavailable: {
      Icon: Clock,
      title: "Vérification momentanément impossible",
      tone: "border-partial-dark/40 bg-partial-dark/10",
      icon: "bg-partial-dark/20 text-partial-dark",
    },
  }[result.state];

  const Icon = config.Icon;

  return (
    <div
      aria-live="polite"
      className={cn(
        "rounded-[var(--radius-lg)] border p-6 text-mist-100",
        config.tone,
      )}
    >
      <p className="mb-3 text-sm font-semibold">{verification.demo}</p>
      <div className="flex items-center gap-3">
        <span
          className={cn(
            "flex size-12 items-center justify-center rounded-full",
            config.icon,
          )}
        >
          <Icon aria-hidden className="size-6" />
        </span>
        <h2 className="text-lg font-semibold">{config.title}</h2>
      </div>

      {result.state === "authentic" && (
        <dl className="mt-5 grid gap-2 border-t border-navy-700/60 pt-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-mist-500">Type</dt>
            <dd>{kindLabel[result.kind]}</dd>
          </div>
          <div>
            <dt className="text-mist-500">Émetteur</dt>
            <dd>{result.issuer}</dd>
          </div>
          <div>
            <dt className="text-mist-500">Scellé le</dt>
            <dd>{result.sealedAt}</dd>
          </div>
          <div>
            <dt className="text-mist-500">Statut</dt>
            <dd>Non révoqué</dd>
          </div>
          {result.signers && result.signers.length > 0 && (
            <div className="sm:col-span-2">
              <dt className="text-mist-500">Signataires</dt>
              <dd>{result.signers.join(", ")}</dd>
            </div>
          )}
          <div className="sm:col-span-2">
            <dt className="text-mist-500">Empreinte</dt>
            <dd className="font-mono text-xs text-mist-300">{result.digest}</dd>
          </div>
        </dl>
      )}

      {result.state === "revoked" && (
        <dl className="mt-5 grid gap-2 border-t border-navy-700/60 pt-4 text-sm">
          <div>
            <dt className="text-mist-500">Émetteur</dt>
            <dd>{result.issuer}</dd>
          </div>
          <div>
            <dt className="text-mist-500">Révoqué le</dt>
            <dd>{result.revokedAt}</dd>
          </div>
          {result.publicReason && (
            <div>
              <dt className="text-mist-500">Motif</dt>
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
        <p className="mt-3 text-sm text-mist-300">
          Le document a pu être modifié après sa signature. Demandez
          l&apos;original à son émetteur.
        </p>
      )}

      {result.state === "not_found" && (
        <p className="mt-3 text-sm text-mist-300">{verification.unknown}</p>
      )}

      {result.state === "unavailable" && (
        <p className="mt-3 text-sm text-mist-300">{verification.failure}</p>
      )}
    </div>
  );
}
