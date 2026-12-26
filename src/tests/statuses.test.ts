import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

/** L’ancienne liste (« Confirmé à date / Déclaré / Indéterminé ») ne doit pas revenir. */
describe("vocabulaire unique des statuts", () => {
  const dir = join(process.cwd(), "src/content/fr");
  for (const file of readdirSync(dir)) {
    it(file, () => {
      expect(readFileSync(join(dir, file), "utf8")).not.toMatch(
        /Confirmé à date|"Déclaré"|indéterminé/i,
      );
    });
  }
});
