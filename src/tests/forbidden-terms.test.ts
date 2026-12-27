import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

/**
 * Garde-fou vocabulaire interdit — base/10 §3.
 * Les textes du site NIENT volontairement plusieurs notions (« pas une chaîne
 * de blocs », « aucun score »…). Un terme est donc toléré s'il est précédé, dans
 * la même phrase et à moins de 60 caractères, d'une négation, ou s'il fait
 * partie des phrases exactes autorisées ci-dessous.
 */
const FORBIDDEN: RegExp[] = [
  /score de confiance/gi,
  /\bscor(e|ing|er)\b/gi,
  /risk engine/gi,
  /blockchain/gi,
  /cha[iî]ne de blocs/gi,
  /biom[ée]tri\w*/gi,
  /reconnaissance faciale/gi,
  /\bW3C\b/g,
  /PRODIGY/gi,
  /offline[- ]first/gi,
  /infalsifiable/gi,
  /\b100 ?%/g,
  /\bgaranti(e|t)?\b/gi,
  /certifi[ée]/gi,
  /CMIL compliant/gi,
  /conforme (à la )?CMIL/gi,
  /Trust (Trail|Core|Layer)/gi,
  /\bKYC\b/gi,
];

const NEGATION_BEFORE =
  /\b(pas|jamais|aucune?|ni|sans|refus\w*|n['’]\w+)\b[^.!?]{0,60}$/i;

const ALLOWED_SENTENCES = [
  "Un statut dit *ce qui est établi*. Un score le cache.",
  "Un score donne une illusion de précision et cache les raisons.",
  "signifie la certitude, la garantie",
  "Collectez-vous des données biométriques ?",
];

const ROOT = join(process.cwd(), "src");
const EXCLUDE_DIRS = new Set(["tests", "node_modules"]);
const EXT = /\.(ts|tsx|mdx|json)$/;

function walk(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (EXCLUDE_DIRS.has(entry.name)) continue;
      out.push(...walk(join(dir, entry.name)));
    } else if (EXT.test(entry.name)) {
      out.push(join(dir, entry.name));
    }
  }
  return out;
}

describe("vocabulaire interdit", () => {
  for (const file of walk(ROOT)) {
    it(file, () => {
      // Une espace insécable ne doit pas masquer un terme interdit.
      let text = readFileSync(file, "utf8").replace(/[\u00a0\u202f]/g, " ");
      for (const sentence of ALLOWED_SENTENCES) {
        text = text.split(sentence).join("");
      }
      const violations: string[] = [];
      for (const re of FORBIDDEN) {
        for (const match of text.matchAll(re)) {
          const index = match.index ?? 0;
          const before = text.slice(Math.max(0, index - 80), index);
          if (!NEGATION_BEFORE.test(before)) {
            violations.push(
              `${match[0]} → « …${before.slice(-40)}${match[0]}… »`,
            );
          }
        }
      }
      expect(violations, `Termes interdits dans ${file}`).toEqual([]);
    });
  }
});
