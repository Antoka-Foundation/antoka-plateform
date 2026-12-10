import { describe, it, expect } from "vitest";
import {
  sampleDossier,
  sampleCounts,
  type SampleStatus,
} from "@/content/fr/sample-dossier";

const families = sampleDossier.families as unknown as {
  attributes: { status: SampleStatus }[];
}[];
const attributes = families.flatMap((f) => f.attributes);

describe("dossier exemple", () => {
  it("contient 21 attributs", () => {
    expect(attributes).toHaveLength(21);
  });

  it("respecte la répartition 13 / 5 / 2 / 1", () => {
    const counts: Record<SampleStatus, number> = {
      verified: 0,
      partial: 0,
      unverifiable: 0,
      contradictory: 0,
    };
    for (const a of attributes) counts[a.status] += 1;
    expect(counts).toEqual({
      verified: 13,
      partial: 5,
      unverifiable: 2,
      contradictory: 1,
    });
    expect(sampleCounts).toMatchObject(counts);
  });

  it("identifie l'entité comme fictive", () => {
    expect(sampleDossier.fictional).toBe(true);
    expect(sampleDossier.entity.name.startsWith("EXEMPLE")).toBe(true);
  });
});
