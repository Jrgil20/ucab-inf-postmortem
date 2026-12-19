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

  it("resume la cobertura: 38 fichas + 15 PDFs oficiales consultables, sin OCR pendiente y 2 no localizados", () => {
    expect(getProgramCoverage(programsData)).toEqual({
      total: 55,
      available: 53,
      fichas: 38,
      pdfs: 15,
      pendienteOcr: 0,
      noLocalizado: 2,
      located: 53,
      pending: 2,
    });
  });

  it("no guarda rutas locales de PDFs y los 15 programas PDF enlazan su fuente oficial https con páginas", () => {
    expect(programsData.programs.some((item) => "localPdfPath" in item)).toBe(false);

    const pdfs = programsData.programs.filter((item) => item.kind === "pdf");
    expect(pdfs).toHaveLength(15);
    expect(new Set(pdfs.map((item) => item.officialUrl)).size).toBe(15);
    for (const item of pdfs) {
      if (item.subjectId === "sub_electiva-ingles-intercultural") {
        expect(item.officialUrl, item.subjectId).toBe(
          "https://drive.google.com/file/d/169C6UTJQkKGkg2b5IVy_KbrYb2URVvVh/view",
        );
      } else {
        expect(item.officialUrl, item.subjectId).toMatch(
          /^https:\/\/ingenieria\.ucab\.edu\.ve\/informatica\/wp-content\/uploads\/sites\/4\/2022\/\d{2}\/mar-2022-[a-z-]+\.pdf$/,
        );
      }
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

  it("los 15 PDFs oficiales tienen extracto Markdown cargado y sustantivo", async () => {
    const refs = getAvailableProgramContentRefs();
    expect(refs).toHaveLength(15);

    const pdfs = programsData.programs.filter(
      (item) => item.status === "disponible" && item.kind === "pdf",
    );
    expect(pdfs).toHaveLength(15);

    for (const item of pdfs) {
      expect(item.contentRef?.ref, item.subjectId).toBeTruthy();
      expect(item.pageCount, item.subjectId).toBeGreaterThan(0);
      if (item.subjectId === "sub_electiva-ingles-intercultural") {
        expect(item.officialUrl, item.subjectId).toBe(
          "https://drive.google.com/file/d/169C6UTJQkKGkg2b5IVy_KbrYb2URVvVh/view",
        );
      } else {
        expect(item.officialUrl, item.subjectId).toMatch(
          /^https:\/\/ingenieria\.ucab\.edu\.ve\/informatica\/wp-content\/uploads\/sites\/4\/2022\/\d{2}\/mar-2022-[a-z-]+\.pdf$/,
        );
      }
      expect(item, item.subjectId).not.toHaveProperty("localPdfPath");
      const markdown = await resolveProgramContent(item);
      expect(markdown, item.subjectId).not.toBeNull();
      expect(markdown?.length ?? 0, item.subjectId).toBeGreaterThan(1000);
      expect(markdown, item.subjectId).toContain(`# ${item.title}`);
      expect(markdown?.match(/^## /gm)?.length ?? 0, item.subjectId).toBe(7);
    }

    expect(
      new Set(pdfs.map((item) => item.contentRef?.ref)).size,
    ).toBe(15);
    expect(await loadProgramContentRef("no-existe.md")).toBeNull();
  });

  it("El extracto de Algoritmos y Programación I contiene las secciones clave", async () => {
    const markdown = await resolveProgramContent(program("sub_algoritmos-programacion-i"));
    expect(markdown).toContain("## I.- DATOS GENERALES");
    expect(markdown).toContain("## IV.- UNIDADES TEMÁTICAS");
    expect(markdown).toContain("## VII.- REFERENCIAS BIBLIOGRÁFICAS");
    expect(markdown).toContain("1\\. Diseño y desarrollo de Algoritmos");
  });

  it("Introducción a la Informática quedó disponible con extracto OCR fiel al PDF", async () => {
    const item = program("sub_introduccion-informatica");
    expect(item).toMatchObject({
      status: "disponible",
      kind: "pdf",
      plan: "Plan anterior (PN8; PDFs mar-2022)",
      officialUrl:
        "https://ingenieria.ucab.edu.ve/informatica/wp-content/uploads/sites/4/2022/01/mar-2022-introduccion-a-la-informatica.pdf",
      pageCount: 4,
      vigencia: "Octubre 2015",
      contentRef: { format: "markdown", ref: "introduccion-informatica.md" },
    });
    expect(item).not.toHaveProperty("localPdfPath");
    expect(item.units).toBeUndefined();
    expect(item.notes?.join(" ")).toContain("OCR");
    expect(item.notes?.join(" ")).toContain("la cuarta está en blanco");
    expect(item.notes?.join(" ")).not.toContain("`");

    const markdown = await resolveProgramContent(item);
    expect(markdown).not.toBeNull();
    expect(markdown).toContain("# Introducción a la Informática");
    expect(markdown).toContain("## I.- DATOS GENERALES");
    expect(markdown).toContain("Vigente desde: Octubre 2015");
    expect(markdown).toContain("## II.- JUSTIFICACIÓN");
    expect(markdown).toContain("## III.- CONTRIBUCIÓN DE LA ASIGNATURA AL DESARROLLO DE LAS COMPETENCIAS");
    expect(markdown).toContain("## IV.- UNIDADES TEMÁTICAS");
    expect(markdown).toContain("Ingeniera de Software");
    expect(markdown).toContain("3.6. Estructuras repetitivas");
    expect(markdown).toContain("## V.- ESTRATEGIAS DE ENSEÑANZA Y DE APRENDIZAJE");
    expect(markdown).toContain("## VI.- ESTRATEGIAS DE EVALUACIÓN");
    expect(markdown).toContain("## VII.- REFERENCIAS BIBLIOGRÁFICAS");
    expect(markdown).toContain(
      "Guías y material de apoyo publicadas en la plataforma virtual CANVAS Módulo 7",
    );
  });

  it("Inglés Intercultural quedó disponible con el PDF oficial de Lenguas Extranjeras y transcripción versionada", async () => {
    const item = program("sub_electiva-ingles-intercultural");
    expect(item).toMatchObject({
      status: "disponible",
      kind: "pdf",
      plan: "Plan 202415 (Septiembre 2023)",
      title: "Inglés Intercultural",
      vigencia: "No indicada en el PDF",
      sourceFormat: "PDF oficial",
      officialUrl:
        "https://drive.google.com/file/d/169C6UTJQkKGkg2b5IVy_KbrYb2URVvVh/view",
      pageCount: 4,
      contentRef: { format: "markdown", ref: "electiva-ingles-intercultural.md" },
    });
    expect(item).not.toHaveProperty("localPdfPath");
    expect(item.units).toBeUndefined();
    const notes = item.notes?.join(" ") ?? "";
    expect(notes).toContain("UCAB 80011");
    expect(notes).toContain("Google Drive");
    expect(notes).toContain("202715");
    expect(notes).toContain("italiano");
    expect(notes).not.toContain("`");
    expect(item.relatedSources?.map((source) => source.label)).toEqual([
      "Lenguas Extranjeras UCAB — Materias Electivas",
      "Asignaturas Electivas — Ingeniería Informática (UCAB 80011)",
    ]);

    const markdown = await resolveProgramContent(item);
    expect(markdown).not.toBeNull();
    expect(markdown).toContain("# Inglés Intercultural");
    expect(markdown).toContain("PROGRAMA DE UNIDAD CURRICULAR (Pregrado)");
    expect(markdown).toContain("## I.- DATOS GENERALES");
    expect(markdown).toContain("Número de Unidades Crédito: 3UC");
    expect(markdown).toContain("Taxonomía: TA/6");
    expect(markdown).toContain("Evaluación Continua con Reparación: X");
    expect(markdown).toContain("Código de la Unidad Curricular:  ");
    expect(markdown).toContain("## II.- JUSTIFICACIÓN");
    expect(markdown).toContain("## III.- CONTRIBUCIÓN DE LA ASIGNATURA AL DESARROLLO DE LAS COMPETENCIAS");
    expect(markdown).toContain("## IV.- UNIDADES TEMÁTICAS");
    expect(markdown).toContain("### UNIDAD I: Información personal");
    expect(markdown).toContain("### UNIDAD V: Planes y metas");
    expect(markdown).toContain("5.4. Componente cultural: comunicación intercultural vs comunicación internacional vs comunicación transcultural.");
    expect(markdown).toContain("## V.- ESTRATEGIAS DE ENSEÑANZA Y DE APRENDIZAJE");
    expect(markdown).toContain("Todas las actividades serán llevadas a cabo en inglés.");
    expect(markdown).toContain("## VI.- ESTRATEGIA DE EVALUACIÓN");
    expect(markdown).toContain("Examen global por unidad.");
    expect(markdown).toContain("## VII.- REFERENCIAS BIBLIOGRÁFICAS");
    expect(markdown).toContain("https://english4today.com/english-grammar-online-with-quizzes/");
  });

  it("las 2 materias no localizadas conservan notas, fuentes relacionadas y advertencias", () => {
    const pendientes = programsData.programs.filter(
      (item) => item.status === "no_localizado",
    );
    expect(pendientes.map((item) => item.subjectId).sort()).toEqual([
      "sub_curso-trabajo-grado",
      "sub_electiva-inteligencia-artificial-aplicada",
    ]);
    for (const item of pendientes) {
      expect(item.notes?.length, item.subjectId).toBeGreaterThan(0);
      expect(item.officialUrl, item.subjectId).toBeUndefined();
      expect(item.units, item.subjectId).toBeUndefined();
    }

    const teg = program("sub_curso-trabajo-grado");
    expect(teg.relatedSources?.map((source) => source.label)).toEqual([
      "Plan de Estudio 202415 (PDF oficial)",
      "Trabajo de Grado (página oficial)",
      "Inscripciones — Ingeniería Informática (Caracas)",
      "Noticia: Ingeniería Informática actualizó su plan de estudios (2023)",
    ]);
    const tegNotes = teg.notes?.join(" ") ?? "";
    expect(tegNotes).toContain("INFO IILCT");
    expect(tegNotes).toContain("151 UC");
    expect(tegNotes).toContain("autogestionado");
    expect(tegNotes).toContain("Seminario de Trabajo de Grado");
    expect(tegNotes).toContain("no es el programa de INFO IILCT");

    const ia = program("sub_electiva-inteligencia-artificial-aplicada");
    expect(ia.relatedSources?.map((source) => source.label)).toEqual([
      "Programas Electivas — Ingeniería en Telecomunicaciones",
      "Malla curricular 202715 — Ingeniería en Telecomunicaciones (PDF oficial)",
    ]);
    const iaNotes = ia.notes?.join(" ") ?? "";
    expect(iaNotes).toContain("TELE 82003");
    expect(iaNotes).toContain("TELE80100");
    expect(iaNotes).toContain("otra electiva distinta");
    expect(iaNotes).toContain("indicios externos no oficiales");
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
