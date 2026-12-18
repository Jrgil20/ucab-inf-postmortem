import { describe, expect, it } from "vitest";
import { ProgramsDataSchema, type OfficialProgram } from "../domain/program";
import { getProgramCoverage, getProgramForSubject } from "../domain/programSelectors";
import { getSubjectAcademicSummary } from "../domain/selectors";
import {
  getAvailableProgramContentRefs,
  loadProgramContentRef,
  programsData,
  resolveProgramContent,
} from "./programs";
import { recapData } from "./recap";

function program(subjectId: string): OfficialProgram {
  const found = getProgramForSubject(programsData, subjectId);
  if (!found) throw new Error(`Falta programa para ${subjectId}`);
  return found;
}

function countItems(items: Array<{ children?: unknown[] }>): number {
  return items.reduce(
    (total, item) =>
      total + 1 + (item.children ? countItems(item.children as Array<{ children?: unknown[] }>) : 0),
    0,
  );
}

describe("dataset real de programas oficiales", () => {
  it("cumple el esquema y cubre exactamente las 55 materias de pregrado", () => {
    expect(ProgramsDataSchema.safeParse(programsData).success).toBe(true);
    expect(programsData.schemaVersion).toBe(1);
    expect(programsData.generatedAt).toBe("2026-12-18");
    expect(programsData.programs).toHaveLength(55);

    const pregradoIds = recapData.subjects
      .filter(
        (subject) => getSubjectAcademicSummary(recapData, subject.id).scope === "pregrado",
      )
      .map((subject) => subject.id);
    const extensionIds = recapData.subjects
      .filter(
        (subject) => getSubjectAcademicSummary(recapData, subject.id).scope === "extension",
      )
      .map((subject) => subject.id);

    expect(pregradoIds).toHaveLength(55);
    expect(extensionIds).toHaveLength(3);
    expect(new Set(programsData.programs.map((item) => item.subjectId))).toEqual(
      new Set(pregradoIds),
    );
    expect(
      extensionIds.every((id) => getProgramForSubject(programsData, id) === undefined),
    ).toBe(true);
  });

  it("resume la cobertura: 38 fichas + 13 PDFs consultables, 1 OCR pendiente y 3 no localizados", () => {
    expect(getProgramCoverage(programsData)).toEqual({
      total: 55,
      available: 51,
      fichas: 38,
      pdfs: 13,
      pendienteOcr: 1,
      noLocalizado: 3,
      located: 52,
      pending: 4,
    });
  });

  it("no guarda rutas locales de PDFs y los 14 programas PDF enlazan su fuente oficial https con páginas", () => {
    expect(programsData.programs.some((item) => "localPdfPath" in item)).toBe(false);

    const pdfs = programsData.programs.filter((item) => item.kind === "pdf");
    expect(pdfs).toHaveLength(14);
    expect(new Set(pdfs.map((item) => item.officialUrl)).size).toBe(14);
    for (const item of pdfs) {
      expect(item.officialUrl, item.subjectId).toMatch(
        /^https:\/\/ingenieria\.ucab\.edu\.ve\/informatica\/wp-content\/uploads\/sites\/4\/2022\/\d{2}\/mar-2022-[a-z-]+\.pdf$/,
      );
      expect(item.pageCount, item.subjectId).toBeGreaterThan(0);
      expect(["disponible", "pendiente_ocr"], item.subjectId).toContain(item.status);
    }
  });

  it("las 38 fichas del plan 202415 tienen resumen, unidades, horas y fuente oficial", () => {
    const fichas = programsData.programs.filter(
      (item) => item.status === "disponible" && item.kind === "ficha",
    );
    expect(fichas).toHaveLength(38);

    for (const item of fichas) {
      expect(item.summary, item.subjectId).toBeTruthy();
      expect(item.units?.length, item.subjectId).toBeGreaterThan(0);
      expect(item.officialUrl, item.subjectId).toMatch(
        /^https:\/\/ingenieria\.ucab\.edu\.ve\/informatica\/plan-de-estudios\//,
      );
      expect(item.vigencia, item.subjectId).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(item.hours, item.subjectId).toBeTruthy();
      expect(item.officialCourse, item.subjectId).toBeTruthy();
      for (const unit of item.units ?? []) {
        expect(unit.title.length, item.subjectId).toBeGreaterThan(5);
        expect(countItems(unit.items), `${item.subjectId} / ${unit.title}`).toBeGreaterThan(0);
        expect(unit.title).not.toMatch(/[<>]/);
      }
    }
  });

  it("registra Álgebra Lineal como ficha oficial del plan 202415", () => {
    const item = program("sub_algebra-lineal");
    expect(item).toMatchObject({
      status: "disponible",
      kind: "ficha",
      plan: "Plan 202415 (Septiembre 2023)",
      officialCourse: "02001",
      officialCredits: 6,
      vigencia: "2024-02-19",
      officialUrl:
        "https://ingenieria.ucab.edu.ve/informatica/plan-de-estudios/algebra-lineal/",
      hours: { theory: 2, practice: 3, lab: 0, independent: 6 },
    });
    expect(item.units).toHaveLength(12);
    expect(item.units?.[0]?.title).toBe("Unidad Temática I: Números Complejos.");
    expect(item.units?.[0]?.items[0]?.text).toBe(
      "Definición axiomática. Propiedades. Operaciones.",
    );
    expect(item.references?.length).toBeGreaterThan(0);
    expect(item.learningStrategies?.length).toBeGreaterThan(0);
    expect(item.evaluationStrategies?.length).toBeGreaterThan(0);
  });

  it("conserva los anidamientos de las fichas (p. ej. laboratorios de Ciberseguridad)", () => {
    const ciber = program("sub_ciberseguridad");
    const lab = ciber.units?.[0]?.items.find((entry) => entry.text === "Laboratorio:");
    expect(lab).toBeTruthy();
    expect(lab?.children?.[0]?.text).toBe("Conociendo el entorno de trabajo.");
    expect(lab?.children?.some((entry) => entry.children)).toBe(false);
  });

  it("anota discrepancias de las fichas (código, créditos, evaluación faltante)", () => {
    expect(program("sub_sistemas-informacion").notes?.[0]).toContain("INFO 2T204");
    expect(program("sub_principios-marketing").notes?.[0]).toContain("INFO 2T350");
    expect(program("sub_inteligencia-negocios").notes?.[0]).toContain(
      "no lista estrategias de evaluación",
    );
    expect(program("sub_arquitectura-computador-aplicada").notes?.[0]).toContain("7 UC");
  });

  it("los 13 PDFs con texto tienen extracto Markdown cargado y sustantivo", async () => {
    const refs = getAvailableProgramContentRefs();
    expect(refs).toHaveLength(13);

    const pdfs = programsData.programs.filter(
      (item) => item.status === "disponible" && item.kind === "pdf",
    );
    expect(pdfs).toHaveLength(13);

    for (const item of pdfs) {
      expect(item.contentRef?.ref, item.subjectId).toBeTruthy();
      expect(item.pageCount, item.subjectId).toBeGreaterThan(0);
      expect(item.officialUrl, item.subjectId).toMatch(
        /^https:\/\/ingenieria\.ucab\.edu\.ve\/informatica\/wp-content\/uploads\/sites\/4\/2022\/\d{2}\/mar-2022-[a-z-]+\.pdf$/,
      );
      expect(item, item.subjectId).not.toHaveProperty("localPdfPath");
      const markdown = await resolveProgramContent(item);
      expect(markdown, item.subjectId).not.toBeNull();
      expect(markdown?.length ?? 0, item.subjectId).toBeGreaterThan(1000);
      expect(markdown, item.subjectId).toContain(`# ${item.title}`);
      expect(markdown?.match(/^## /gm)?.length ?? 0, item.subjectId).toBe(7);
    }

    expect(
      new Set(pdfs.map((item) => item.contentRef?.ref)).size,
    ).toBe(13);
    expect(await loadProgramContentRef("no-existe.md")).toBeNull();
  });

  it("El extracto de Algoritmos y Programación I contiene las secciones clave", async () => {
    const markdown = await resolveProgramContent(program("sub_algoritmos-programacion-i"));
    expect(markdown).toContain("## I.- DATOS GENERALES");
    expect(markdown).toContain("## IV.- UNIDADES TEMÁTICAS");
    expect(markdown).toContain("## VII.- REFERENCIAS BIBLIOGRÁFICAS");
    expect(markdown).toContain("1\\. Diseño y desarrollo de Algoritmos");
  });

  it("Introducción a la Informática queda como PDF escaneado pendiente de OCR", () => {
    const item = program("sub_introduccion-informatica");
    expect(item).toMatchObject({
      status: "pendiente_ocr",
      kind: "pdf",
      plan: "Plan anterior (PN8; PDFs mar-2022)",
      officialUrl:
        "https://ingenieria.ucab.edu.ve/informatica/wp-content/uploads/sites/4/2022/01/mar-2022-introduccion-a-la-informatica.pdf",
      pageCount: 4,
    });
    expect(item).not.toHaveProperty("localPdfPath");
    expect(item.contentRef).toBeUndefined();
    expect(item.units).toBeUndefined();
    expect(item.notes?.[0]).toContain("Requiere OCR/transcripción");
    expect(item.notes?.[0]).not.toContain("`");
  });

  it("las 3 materias no localizadas conservan notas y fuentes relacionadas", () => {
    const pendientes = programsData.programs.filter(
      (item) => item.status === "no_localizado",
    );
    expect(pendientes.map((item) => item.subjectId).sort()).toEqual([
      "sub_curso-trabajo-grado",
      "sub_electiva-ingles-intercultural",
      "sub_electiva-inteligencia-artificial-aplicada",
    ]);
    for (const item of pendientes) {
      expect(item.notes?.length, item.subjectId).toBeGreaterThan(0);
      expect(item.officialUrl, item.subjectId).toBeUndefined();
      expect(item.units, item.subjectId).toBeUndefined();
    }

    const teg = program("sub_curso-trabajo-grado");
    expect(teg.relatedSources?.map((source) => source.label)).toContain(
      "Plan de Estudio 202415 (PDF oficial)",
    );
    expect(teg.notes?.join(" ")).toContain("INFO IILCT");
    expect(program("sub_electiva-ingles-intercultural").relatedSources?.[0]?.label).toBe(
      "Lenguas Extranjeras UCAB",
    );
  });

  it("las fuentes relacionadas de los PDFs apuntan a las fichas actualizadas del plan 202415", () => {
    const identidadI = program("sub_identidad-liderazgo-compromiso-i");
    expect(identidadI.kind).toBe("pdf");
    expect(identidadI.relatedSources?.[0]?.label).toBe(
      "Identidad, Liderazgo y Compromiso I",
    );
    expect(identidadI.relatedSources?.[0]?.url).toContain("plan-de-estudios/");

    const innovacion = program("sub_innovacion-emprendimiento");
    expect(innovacion.notes?.join(" ")).toContain("2 UC");
  });

  it("no se filtran etiquetas HTML ni backticks desde las fuentes", () => {
    for (const item of programsData.programs) {
      const texts = [
        item.title,
        item.summary ?? "",
        ...(item.units ?? []).flatMap((unit) => [
          unit.title,
          ...unit.items.map((entry) => entry.text),
        ]),
        ...(item.references ?? []),
        ...(item.notes ?? []),
      ];
      for (const text of texts) {
        expect(text, item.subjectId).not.toMatch(/<\/?(strong|ol|ul|li)\b/i);
        expect(text, item.subjectId).not.toContain("`");
      }
    }
  });
});
