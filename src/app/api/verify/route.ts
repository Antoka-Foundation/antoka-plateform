import { NextResponse } from "next/server";
import {
  mockResolveCode,
  mockResolveHash,
  type VerifyResponse,
} from "@/lib/verify";

/**
 * Proxy de vérification (base/09 §9). Mode maquette : aucune donnée réelle.
 * Le fichier n'est jamais transmis ; seule l'empreinte SHA-256 peut l'être.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");
  const hash = searchParams.get("hash");

  let result: VerifyResponse = { state: "unavailable" };
  if (code) result = mockResolveCode(code);
  else if (hash) result = mockResolveHash(hash);

  return NextResponse.json(result, {
    headers: {
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
