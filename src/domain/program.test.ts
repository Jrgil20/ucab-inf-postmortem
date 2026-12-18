import { describe, expect, it } from "vitest";
import {
  ProgramsDataSchema,
  parseProgramsData,
  type OfficialProgram,
} from "./program";
import { getProgramCoverage, getProgramForSubject } from "./programSelectors";

function ficha(overrides: Partial<OfficialProgram> = {}): OfficialProgram {
  return {
    subjectId: "sub_matematica",
    status: "disponible",
    kind: "ficha",
    plan: "Plan 202415 (Septiembre 2023)",
    title: "Matemática",
    officialCourse: "00001",
    officialCredits: 5,
    vigencia: "2023-07-10",
    sourceFormat: "Ficha web oficial estructurada",
    officialUrl: "https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/matematica/",
    summary: "Resumen oficial de la asignatura.",
    units: [
      {
        title: "Unidad Temática I: Números.",
        items: [
          { text: "Números naturales." },
          {
            text: "Números enteros.",
            children: [{ text: "Operaciones básicas." }],
          },
        ],
      },
    ],
    ...overrides,
  };
}

function pdf(overrides: Partial<OfficialProgram> = {}): OfficialProgram {
  return {
    subjectId: "sub_calculo",
    status: "disponible",
    kind: "pdf",
    plan: "Plan anterior (PN8; PDFs mar-2022)",
    title: "Cálculo",
    vigencia: "Octubre 2015",
    sourceFormat: "PDF oficial",
    officialUrl: "https://ingenieria.ucab.edu.ve/informatica/wp-content/uploads/sites/4/2022/01/calculo.pdf",
    pageCount: 4,
    contentRef: { format: "markdown", ref: "calculo.md" },
    ...overrides,
  };
}

function baseData(programs: OfficialProgram[]) {
  return {
    schemaVersion: 1,
    generatedAt: "2026-12-18",
    sources: {
      index: "docs/programas/fase1-indice.json",
      fichas: "docs/programas/programas-plan-202415.json",
      pdfs: "docs/programas/pdfs/",
      note: "Fixture de prueba",
    },
    programs,
  };
}

describe("parseProgramsData", () => {
  it("acepta fichas, PDFs, pendientes de OCR y no localizados válidos", () => {
    const data = parseProgramsData(
      baseData([
        ficha(),
        pdf(),
        pdf({
          subjectId: "sub_escaneada",
          status: "pendiente_ocr",
          contentRef: undefined,
          notes: ["PDF escaneado sin capa de texto."],
        }),
        {
          subjectId: "sub_pendiente",
          status: "no_localizado",
          plan: "Plan 202415 (Septiembre 2023)",
          title: "Pendiente",
          notes: ["No se localizó el programa."],
          relatedSources: [
            {
              label: "Plan de Estudio 202415",
              url: "https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/",
            },
          ],
        },
      ]),
    );

    expect(data.programs).toHaveLength(4);
    expect(ProgramsDataSchema.safeParse(data).success).toBe(true);
  });

  it("rechaza materias duplicadas", () => {
    const result = ProgramsDataSchema.safeParse(baseData([ficha(), ficha()]));
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.message).toContain("Programa duplicado");
    }
  });

  it("rechaza fichas sin resumen, sin unidades o con extracto Markdown", () => {
    expect(ProgramsDataSchema.safeParse(baseData([ficha({ summary: undefined })])).success).toBe(
      false,
    );
    expect(ProgramsDataSchema.safeParse(baseData([ficha({ units: undefined })])).success).toBe(
      false,
    );
    const withMarkdown = ProgramsDataSchema.safeParse(
      baseData([ficha({ contentRef: { format: "markdown", ref: "x.md" } })]),
    );
    expect(withMarkdown.success).toBe(false);
  });

  it("rechaza unidades vacías o con items vacíos", () => {
    expect(
      ProgramsDataSchema.safeParse(
        baseData([ficha({ units: [{ title: "Unidad I", items: [] }] })]),
      ).success,
    ).toBe(false);
    expect(
      ProgramsDataSchema.safeParse(
        baseData([ficha({ units: [{ title: "Unidad I", items: [{ text: "" }] }] })]),
      ).success,
    ).toBe(false);
  });

  it("exige extracto Markdown y páginas a los PDFs disponibles y lo prohíbe si falta OCR", () => {
    expect(
      ProgramsDataSchema.safeParse(baseData([pdf({ contentRef: undefined })])).success,
    ).toBe(false);
    expect(
      ProgramsDataSchema.safeParse(baseData([pdf({ pageCount: undefined })])).success,
    ).toBe(false);
    expect(
      ProgramsDataSchema.safeParse(
        baseData([pdf({ status: "pendiente_ocr" })]),
      ).success,
    ).toBe(false);
    expect(
      ProgramsDataSchema.safeParse(
        baseData([pdf({ status: "pendiente_ocr", contentRef: undefined })]),
      ).success,
    ).toBe(true);
  });

  it("rechaza PDFs disponibles con unidades o pendientes de OCR sin URL oficial", () => {
    expect(
      ProgramsDataSchema.safeParse(
        baseData([
          pdf({
            units: [
              {
                title: "Unidad I",
                items: [{ text: "Contenido." }],
              },
            ],
          }),
        ]),
      ).success,
    ).toBe(false);
    expect(
      ProgramsDataSchema.safeParse(
        baseData([
          pdf({
            status: "pendiente_ocr",
            contentRef: undefined,
            officialUrl: undefined,
          }),
        ]),
      ).success,
    ).toBe(false);
  });

  it("rechaza un no localizado que declare fuente o contenido", () => {
    expect(
      ProgramsDataSchema.safeParse(
        baseData([
          {
            subjectId: "sub_pendiente",
            status: "no_localizado",
            plan: "Plan 202415 (Septiembre 2023)",
            title: "Pendiente",
            officialUrl: "https://ingenieria.ucab.edu.ve/informatica/",
          },
        ]),
      ).success,
    ).toBe(false);
    expect(
      ProgramsDataSchema.safeParse(
        baseData([
          {
            subjectId: "sub_pendiente",
            status: "no_localizado",
            plan: "Plan 202415 (Septiembre 2023)",
            title: "Pendiente",
            pageCount: 4,
          },
        ]),
      ).success,
    ).toBe(false);
  });

  it("rechaza URLs oficiales sin https", () => {
    const result = ProgramsDataSchema.safeParse(
      baseData([ficha({ officialUrl: "http://ingenieria.ucab.edu.ve/informatica/" })]),
    );
    expect(result.success).toBe(false);
  });
});

describe("selectores de programas", () => {
  const data = parseProgramsData(
    baseData([
      ficha(),
      ficha({ subjectId: "sub_fisica", title: "Física" }),
      pdf(),
      pdf({
        subjectId: "sub_escaneada",
        status: "pendiente_ocr",
        contentRef: undefined,
      }),
      {
        subjectId: "sub_pendiente",
        status: "no_localizado",
        plan: "Plan 202415 (Septiembre 2023)",
        title: "Pendiente",
      },
    ]),
  );

  it("calcula la cobertura por estado y tipo de fuente", () => {
    expect(getProgramCoverage(data)).toEqual({
      total: 5,
      available: 3,
      fichas: 2,
      pdfs: 1,
      pendienteOcr: 1,
      noLocalizado: 1,
      located: 4,
      pending: 2,
    });
  });

  it("encuentra el programa por materia y devuelve undefined si no existe", () => {
    expect(getProgramForSubject(data, "sub_calculo")?.kind).toBe("pdf");
    expect(getProgramForSubject(data, "sub_inexistente")).toBeUndefined();
  });
});
