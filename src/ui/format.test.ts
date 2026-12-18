import { describe, expect, it } from "vitest";
import { programsData } from "../data/programs";
import { getProgramCoverage } from "../domain/programSelectors";
import { periodCountsHint, programCoverageHint, programCoverageLabel } from "./format";

describe("etiquetas de cobertura y periodos", () => {
  it("resume la cobertura de programas con etiquetas consistentes", () => {
    const coverage = getProgramCoverage(programsData);
    expect(programCoverageLabel(coverage)).toBe("51/55 programas oficiales consultables");
    expect(programCoverageHint(coverage)).toBe(
      "38 fichas 202415 · 13 PDFs plan anterior · 4 pendientes (1 OCR · 3 sin localizar)",
    );
  });

  it("no suma pandemia como si fuera un grupo aparte de periodos", () => {
    expect(
      periodCountsHint({
        semestrales: 13,
        intensivos: 2,
        pandemia: 3,
        extension: 2,
        enProgreso: 0,
      }),
    ).toBe("13 semestrales (3 de pandemia) · 2 intensivos · 2 de extensión");
  });
});
