/**
 * Typographie française : espaces insécables avant : ; ! ? et à l'intérieur
 * des guillemets « ». Appliqué au contenu rendu, jamais au code.
 * Voir base/08 §8.
 */
const NBSP = "\u00A0";
const NNBSP = "\u202F";

export function frTypo(input: string): string {
  if (!input) return input;
  return input
    .replace(/\s+([:;!?])/g, `${NBSP}$1`)
    .replace(/«\s+/g, `«${NBSP}`)
    .replace(/\s+»/g, `${NBSP}»`)
    .replace(/(\d)\s+(\d{3})/g, `$1${NNBSP}$2`);
}
