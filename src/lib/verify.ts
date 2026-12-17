/**
 * Vérification de documents Antoka Signe — mode maquette (base/09 §9, base/06 §D).
 * Aucun document n'est envoyé : seule l'empreinte SHA-256 est transmise.
 */
export type VerifyResponse =
  | {
      state: "authentic";
      kind: "signed" | "sealed" | "issued";
      issuer: string;
      sealedAt: string;
      signers?: string[];
      digest: string;
      revoked: false;
    }
  | {
      state: "revoked";
      issuer: string;
      revokedAt: string;
      publicReason?: string;
    }
  | { state: "mismatch" }
  | { state: "not_found" }
  | { state: "unavailable" };

const DEMO_DIGEST = "3f9a4c2e8b17…c21b";

/** Résout un code de vérification (maquette). */
export function mockResolveCode(code: string): VerifyResponse {
  const normalized = normalizeCode(code);
  switch (normalized) {
    case "DEMO-0001":
      return {
        state: "authentic",
        kind: "signed",
        issuer: "EXEMPLE Organisation",
        sealedAt: "2026-07-12",
        signers: ["EXEMPLE Rasoa"],
        digest: DEMO_DIGEST,
        revoked: false,
      };
    case "DEMO-0002":
      return {
        state: "revoked",
        issuer: "EXEMPLE Organisation",
        revokedAt: "2026-08-01",
        publicReason: "Document remplacé par une version corrigée.",
      };
    case "DEMO-0003":
      return { state: "not_found" };
    default:
      // Tant que signeBeta = false, tout autre code est « indisponible ».
      return { state: "unavailable" };
  }
}

/** Résout une empreinte (maquette). */
export function mockResolveHash(hash: string): VerifyResponse {
  if (!hash) return { state: "unavailable" };
  // Maquette : la démonstration illustre l'état « modifié ».
  return { state: "mismatch" };
}

/** Normalise un code : majuscules, sans espaces, tiret après 4 caractères. */
export function normalizeCode(input: string): string {
  const raw = input
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 8);
  if (raw.length <= 4) return raw;
  return `${raw.slice(0, 4)}-${raw.slice(4)}`;
}

export function isValidCode(input: string): boolean {
  return /^[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(normalizeCode(input));
}

/** Calcule l'empreinte SHA-256 d'un fichier, dans le navigateur. */
export async function sha256Hex(file: File): Promise<string> {
  const buffer = await file.arrayBuffer();
  const digest = await crypto.subtle.digest("SHA-256", buffer);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function verifyByCode(code: string): Promise<VerifyResponse> {
  const res = await fetch(`/api/verify?code=${encodeURIComponent(code)}`, {
    cache: "no-store",
  });
  if (!res.ok) return { state: "unavailable" };
  return (await res.json()) as VerifyResponse;
}

export async function verifyByHash(hash: string): Promise<VerifyResponse> {
  const res = await fetch(`/api/verify?hash=${encodeURIComponent(hash)}`, {
    cache: "no-store",
  });
  if (!res.ok) return { state: "unavailable" };
  return (await res.json()) as VerifyResponse;
}
