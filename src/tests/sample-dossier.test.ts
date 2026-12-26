import { describe, it, expect } from "vitest";
import {
  sampleDossier,
  sampleCounts,
  type SampleStatus,
} from "@/content/fr/sample-dossier";

const families = sampleDossier.families as unknown as {
  attributes: { label: string; status: SampleStatus; source: string }[];
}[];
const attributes = families.flatMap((f) => f.attributes);

describe("dossier exemple", () => {
  it("contient 21 attributs", () => {
    expect(attributes).toHaveLength(21);
  });

  it("respecte la répartition 9 / 9 / 2 / 1", () => {
    const counts: Record<SampleStatus, number> = {
      verified: 0,
      partial: 0,
      unverifiable: 0,
      contradictory: 0,
    };
    for (const a of attributes) counts[a.status] += 1;
    expect(counts).toEqual({
      verified: 9,
      partial: 9,
      unverifiable: 2,
      contradictory: 1,
    });
    expect(sampleCounts).toMatchObject(counts);
  });

  it("ne vérifie jamais un fait sur la seule foi de l'entité", () => {
    const alone = /^(Dossier remis|Remis) par l['’]entité$|^Dossier entité$/;
    expect(
      attributes
        .filter((a) => a.status === "verified" && alone.test(a.source))
        .map((a) => a.label),
    ).toEqual([]);
  });

  it("identifie l'entité comme fictive", () => {
    expect(sampleDossier.fictional).toBe(true);
    expect(sampleDossier.entity.name.startsWith("EXEMPLE")).toBe(true);
  });
});
