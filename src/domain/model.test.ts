import { describe, expect, it } from "vitest";
import { formatValidationError, parseRecapData, type RecapData } from "./model";

function validFixture(): RecapData {
  return {
    schemaVersion: 2,
    programId: "ucab-ing-informatica",
    academicRecord: {
      source: "Histórico de prueba",
      official: false,
    },
    periods: [
      {
        id: "per_202415",
        order: 1,
        code: "202415",
        label: "Periodo de prueba",
        category: "pregrado",
        studyPlanId: "plan_prueba",
      },
      {
        id: "per_202420",
        order: 2,
        code: "202420",
        label: "Intensivo de prueba",
        category: "pregrado",
        studyPlanId: "plan_prueba",
      },
    ],
    studyPlans: [
      {
        id: "plan_prueba",
        name: "Plan de prueba",
        shortLabel: "Plan prueba",
        code: "TEST",
        approval: "CU de prueba",
        effectiveFrom: "2023",
        summary: "Plan de estudio de prueba.",
        sources: [{ label: "Fuente oficial", url: "https://example.com/plan" }],
      },
    ],
    subjects: [
      {
        id: "sub_matematica",
        name: "Matemática",
        code: "FING 00001",
        topics: [
          { id: "top_matematica_uno", title: "Tema uno", status: "completado" },
          { id: "top_matematica_dos", title: "Tema dos", status: "pendiente" },
        ],
      },
    ],
    academicRecords: [
      {
        id: "rec_202415_matematica",
        subjectId: "sub_matematica",
        periodId: "per_202415",
        order: 1,
        credits: 5,
        grade: 18,
        campus: "UCAB Montalbán",
        level: "PR",
      },
    ],
    notebooks: [
      {
        id: "nb_matematica-2024",
        title: "Cuaderno de Matemática",
        kind: "cuaderno",
        medium: "fisico",
        subjectIds: ["sub_matematica"],
        topicIds: ["top_matematica_uno"],
        digitizationStatus: "digitalizado",
        summaryStatus: "pendiente",
        disposition: "activo",
      },
    ],
    milestones: [
      {
        id: "ms_teg-uno",
        track: "teg",
        title: "Hito de prueba",
        status: "pendiente",
        targetDate: "2027-01-15",
      },
    ],
    periodMilestones: [],
  };
}

describe("parseRecapData", () => {
  it("acepta un dataset v2 que cumple el esquema y las referencias", () => {
    const data = parseRecapData(validFixture());
    expect(data.schemaVersion).toBe(2);
    expect(data.subjects).toHaveLength(1);
    expect(data.academicRecords[0]?.periodId).toBe("per_202415");
    expect(data.notebooks[0]?.topicIds).toEqual(["top_matematica_uno"]);
  });

  it("rechaza materias con ID duplicado", () => {
    const fixture = validFixture();
    fixture.subjects.push({ ...fixture.subjects[0]! });
    expect(() => parseRecapData(fixture)).toThrow(/ID de materia duplicado/);
  });

  it("rechaza temas con ID duplicado", () => {
    const fixture = validFixture();
    fixture.subjects.push({
      id: "sub_otra",
      name: "Otra",
      topics: [{ id: "top_matematica_uno", title: "Duplicado", status: "pendiente" }],
    });
    expect(() => parseRecapData(fixture)).toThrow(/ID de tema duplicado/);
  });

  it("rechaza periodos con ID u orden duplicado", () => {
    const duplicateId = validFixture();
    duplicateId.periods.push({ ...duplicateId.periods[0]! });
    expect(() => parseRecapData(duplicateId)).toThrow(/ID de periodo duplicado/);

    const duplicateOrder = validFixture();
    duplicateOrder.periods.push({
      id: "per_otro",
      order: 1,
      label: "Otro periodo",
      category: "pregrado",
      studyPlanId: "plan_prueba",
    });
    expect(() => parseRecapData(duplicateOrder)).toThrow(/Orden de periodo duplicado/);
  });

  it("rechaza registros académicos con materia o periodo inexistente", () => {
    const missingSubject = validFixture();
    missingSubject.academicRecords[0]!.subjectId = "sub_inexistente";
    expect(() => parseRecapData(missingSubject)).toThrow(/no existe en el dataset/);

    const missingPeriod = validFixture();
    missingPeriod.academicRecords[0]!.periodId = "per_inexistente";
    expect(() => parseRecapData(missingPeriod)).toThrow(/no existe en el dataset/);
  });

  it("conserva solo calificaciones de 17 a 20 y permite registros sin nota", () => {
    for (const grade of [17, 18, 19, 20]) {
      const fixture = validFixture();
      fixture.academicRecords[0]!.grade = grade;
      expect(parseRecapData(fixture).academicRecords[0]?.grade).toBe(grade);
    }

    const belowRange = validFixture();
    belowRange.academicRecords[0]!.grade = 16;
    expect(() => parseRecapData(belowRange)).toThrow(
      /Solo se conservan calificaciones de 17 o más/,
    );

    const aboveRange = validFixture();
    aboveRange.academicRecords[0]!.grade = 21;
    expect(() => parseRecapData(aboveRange)).toThrow(/no puede superar 20/);

    const withoutGrade = validFixture();
    delete withoutGrade.academicRecords[0]!.grade;
    const parsed = parseRecapData(withoutGrade);
    expect(parsed.academicRecords[0]?.grade).toBeUndefined();
  });

  it("acepta los tipos de material de estudio (cuaderno, temario, extracto, ejercicios…)", () => {
    for (const kind of ["cuaderno", "apunte", "temario", "extracto", "ejercicios", "otro"] as const) {
      const fixture = validFixture();
      fixture.notebooks[0]!.kind = kind;
      expect(() => parseRecapData(fixture)).not.toThrow();
    }
  });

  it("rechaza un tipo de material de estudio desconocido", () => {
    const fixture = validFixture();
    (fixture.notebooks[0] as { kind: string }).kind = "inventado";
    expect(() => parseRecapData(fixture)).toThrow();
  });

  it("acepta enlaces externos en la materia y rechaza URL inválidas o duplicadas", () => {
    const fixture = validFixture();
    fixture.subjects[0]!.links = [
      {
        label: "Repositorio de prueba",
        url: "https://github.com/Jrgil20/UCAB",
        kind: "repositorio",
      },
    ];
    const parsed = parseRecapData(fixture);
    expect(parsed.subjects[0]?.links?.[0]?.url).toBe("https://github.com/Jrgil20/UCAB");

    const invalid = validFixture();
    invalid.subjects[0]!.links = [{ label: "Repo inválido", url: "github.com/sin-esquema" }];
    expect(() => parseRecapData(invalid)).toThrow(/La URL debe iniciar/);

    const duplicate = validFixture();
    duplicate.subjects[0]!.links = [
      { label: "Repo A", url: "https://github.com/Jrgil20/UCAB" },
      { label: "Repo B", url: "https://github.com/Jrgil20/UCAB" },
    ];
    expect(() => parseRecapData(duplicate)).toThrow(/Enlace duplicado/);
  });

  it("acepta periodType y tags de periodo, y rechaza un periodType inválido", () => {
    const fixture = validFixture();
    fixture.periods[0]!.periodType = "semestral";
    fixture.periods[1]!.periodType = "intensivo";
    fixture.periods[0]!.tags = ["pandemia"];
    expect(() => parseRecapData(fixture)).not.toThrow();

    const invalid = validFixture();
    (invalid.periods[0] as { periodType: string }).periodType = "trimestral";
    expect(() => parseRecapData(invalid)).toThrow();
  });

  it("rechaza periodos de pregrado sin studyPlanId o con un plan inexistente", () => {
    const missing = validFixture();
    delete missing.periods[0]!.studyPlanId;
    expect(() => parseRecapData(missing)).toThrow(/debe declarar studyPlanId/);

    const unknown = validFixture();
    unknown.periods[0]!.studyPlanId = "plan_inexistente";
    expect(() => parseRecapData(unknown)).toThrow(/no existe en el dataset/);
  });

  it("rechaza studyPlanId en periodos no de pregrado y planes duplicados o sin uso", () => {
    const extension = validFixture();
    extension.periods.push({
      id: "per_extension",
      order: 3,
      label: "Extensión",
      category: "extension",
      studyPlanId: "plan_prueba",
    });
    expect(() => parseRecapData(extension)).toThrow(/Solo los periodos de pregrado/);

    const duplicate = validFixture();
    duplicate.studyPlans.push({ ...duplicate.studyPlans[0]! });
    expect(() => parseRecapData(duplicate)).toThrow(/ID de plan de estudio duplicado/);

    const unused = validFixture();
    unused.studyPlans.push({ ...unused.studyPlans[0]!, id: "plan_sin_uso" });
    expect(() => parseRecapData(unused)).toThrow(/no tiene periodos asociados/);
  });

  it("rechaza un cuaderno que referencia una materia inexistente", () => {
    const fixture = validFixture();
    fixture.notebooks[0]!.subjectIds.push("sub_inexistente");
    expect(() => parseRecapData(fixture)).toThrow(/no existe en el dataset/);
  });

  it("rechaza un cuaderno cuyo tema pertenece a una materia no vinculada", () => {
    const fixture = validFixture();
    fixture.subjects.push({
      id: "sub_fisica",
      name: "Física",
      topics: [{ id: "top_fisica_uno", title: "Tema de física", status: "pendiente" }],
    });
    fixture.notebooks[0]!.topicIds.push("top_fisica_uno");
    expect(() => parseRecapData(fixture)).toThrow(/no está vinculada al cuaderno/);
  });

  it("rechaza fechas de calendario inválidas en hitos", () => {
    const fixture = validFixture();
    fixture.milestones[0]!.targetDate = "2027-02-31";
    expect(() => parseRecapData(fixture)).toThrow(/fecha de calendario válida/);
  });

  it("acepta hitos por periodo ligados a un periodo y rechaza duplicados, periodos inexistentes y fechas inválidas", () => {
    const fixture = validFixture();
    fixture.periodMilestones.push({
      id: "hito_202415",
      periodId: "per_202415",
      title: "Hito de prueba",
      description: "Descripción de prueba",
      date: "2025-09-01",
      dateLabel: "Septiembre 2025",
    });
    const parsed = parseRecapData(fixture);
    expect(parsed.periodMilestones).toHaveLength(1);
    expect(parsed.periodMilestones[0]?.periodId).toBe("per_202415");

    const duplicate = validFixture();
    duplicate.periodMilestones = [
      { id: "hito_repetido", periodId: "per_202415", title: "Uno" },
      { id: "hito_repetido", periodId: "per_202420", title: "Dos" },
    ];
    expect(() => parseRecapData(duplicate)).toThrow(/ID de hito de periodo duplicado/);

    const missingPeriod = validFixture();
    missingPeriod.periodMilestones = [
      { id: "hito_sin-periodo", periodId: "per_inexistente", title: "Sin periodo" },
    ];
    expect(() => parseRecapData(missingPeriod)).toThrow(/no existe en el dataset/);

    const invalidDate = validFixture();
    invalidDate.periodMilestones = [
      { id: "hito_fecha-invalida", periodId: "per_202415", title: "Fecha inválida", date: "2025-02-31" },
    ];
    expect(() => parseRecapData(invalidDate)).toThrow(/fecha de calendario válida/);
  });

  it("rechaza un programId distinto de Ingeniería Informática UCAB", () => {
    const fixture = { ...validFixture(), programId: "otra-carrera" };
    expect(() => parseRecapData(fixture)).toThrow();
  });

  it("produce mensajes de error legibles con ruta", () => {
    const fixture = validFixture();
    fixture.notebooks[0]!.subjectIds.push("sub_inexistente");
    const result = parseRecapDataSafe(fixture);
    expect(result.ok).toBe(false);
    if (!result.ok) {
      const messages = formatValidationError(result.error);
      expect(messages.some((message) => message.includes("notebooks.0.subjectIds.1"))).toBe(
        true,
      );
    }
  });
});

function parseRecapDataSafe(input: unknown) {
  try {
    return { ok: true as const, data: parseRecapData(input) };
  } catch (error) {
    return { ok: false as const, error: error as import("zod").ZodError };
  }
}
