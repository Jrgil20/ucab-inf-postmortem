import { describe, expect, it } from "vitest";
import { programsData } from "../data/programs";
import { getProgramCoverage } from "../domain/programSelectors";
import { periodCountsHint, programCoverageHint, programCoverageLabel } from "./format";

describe("etiquetas de cobertura y periodos", () => {
  it("resume la cobertura de programas con etiquetas consistentes", () => {
    const coverage = getProgramCoverage(programsData);
    expect(programCoverageLabel(coverage)).toBe("53/55 programas oficiales consultables");
    expect(programCoverageHint(coverage)).toBe(
      "38 fichas 202415 · 15 PDFs oficiales · 2 pendientes (2 sin localizar)",
    );
  });

  it("separa los periodos de pandemia de los semestrales para que la suma cuadre", () => {
    expect(
      periodCountsHint({
        semestrales: 10,
        intensivos: 2,
        pandemia: 3,
        extension: 2,
        enProgreso: 0,
      }),
    ).toBe("10 semestrales · 3 de pandemia · 2 intensivos · 2 de extensión");
  });
});
