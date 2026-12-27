import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import media from "@/config/media.json";
import { team } from "@/content/fr/about";
import { skyline } from "@/content/fr/home";

const cited = [skyline.src, ...team.people.map((p) => p.photo)];

/** En cas d’échec : `node scripts/images.mjs`, puis relancer les tests. */
describe("photos préparées", () => {
  it("chaque photo citée dans le contenu est préparée", () => {
    expect(Object.keys(media)).toEqual(expect.arrayContaining(cited));
  });
  it.each(Object.entries(media))("%s est à jour", (src, { id, widths }) => {
    const hash = createHash("sha256").update(readFileSync(`public${src}`));
    expect(id.endsWith(`-${hash.digest("hex").slice(0, 8)}`)).toBe(true);
    for (const w of widths)
      for (const type of ["avif", "webp"])
        expect(existsSync(`public/media/${id}-${w}.${type}`)).toBe(true);
  });
});
