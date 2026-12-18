import { describe, expect, it } from "vitest";
import { parseRecapData, type AcademicPeriod } from "./model";
import {
  getPeriodMilestones,
  getPeriodMilestonesForPeriod,
  getMilestonesByTrack,
  getNotebookTopics,
  getOpenMilestones,
  getOverviewStats,
  getRecapSubjects,
  getRecordsByPeriod,
  getSubjectAcademicSummary,
  getSubjectInstructors,
  getSubjectLinks,
  getSubjectNotebooks,
  getSubjectProgress,
  getSubjectRecords,
  getSubjectsWithLinks,
  getPeriodsByStudyPlan,
  getStudyPlan,
  getStudyPlanForPeriod,
  getStudyPlans,
  hasPeriodTag,
  isDigitizationResolved,
  isIntensivePeriod,
  isPandemicPeriod,
} from "./selectors";

const fixture = parseRecapData({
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
      label: "Semestre de prueba 202415",
      category: "pregrado",
      studyPlanId: "plan_uno",
    },
    {
      id: "per_202420",
      order: 2,
      code: "202420",
      label: "Intensivo de prueba 202420",
      category: "pregrado",
      periodType: "intensivo",
      studyPlanId: "plan_uno",
    },
    {
      id: "per_extension",
      order: 3,
      label: "Extensión de prueba",
      category: "extension",
    },
    {
      id: "per_202515",
      order: 4,
      code: "202515",
      label: "Semestre de prueba 202515",
      category: "pregrado",
      studyPlanId: "plan_uno",
    },
    {
      id: "per_202715",
      order: 5,
      code: "202715",
      label: "Semestre en curso 202715",
      category: "en_progreso",
    },
  ],
  studyPlans: [
    {
      id: "plan_uno",
      name: "Plan de prueba",
      shortLabel: "Plan prueba",
      code: "TEST",
      approval: "CU de prueba",
      effectiveFrom: "2023",
      summary: "Plan de prueba",
      sources: [{ label: "Fuente", url: "https://example.com/plan" }],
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
    {
      id: "sub_calculo",
      name: "Cálculo",
      code: "FING 00002",
      topics: [],
    },
    {
      id: "sub_logica",
      name: "Lógica",
      code: "INFO 00001",
      topics: [],
      links: [
        {
          label: "Repositorio de Lógica",
          url: "https://github.com/Jrgil20/Pseudocode",
          kind: "repositorio",
        },
      ],
    },
    {
      id: "sub_curso",
      name: "Curso en progreso",
      code: "INFO 00002",
      topics: [],
    },
    {
      id: "sub_extension",
      name: "Curso de extensión",
      code: "EXTE 00001",
      topics: [],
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
    },
    {
      id: "rec_202415_calculo",
      subjectId: "sub_calculo",
      periodId: "per_202415",
      order: 2,
      credits: 4,
    },
    {
      id: "rec_202415_logica",
      subjectId: "sub_logica",
      periodId: "per_202415",
      order: 3,
      credits: 3,
    },
    {
      id: "rec_202420_calculo",
      subjectId: "sub_calculo",
      periodId: "per_202420",
      order: 1,
      credits: 4,
      grade: 17,
    },
    {
      id: "rec_extension_extension",
      subjectId: "sub_extension",
      periodId: "per_extension",
      order: 1,
      credits: 0,
    },
    {
      id: "rec_202715_curso",
      subjectId: "sub_curso",
      periodId: "per_202715",
      order: 1,
      credits: 0,
    },
  ],
  notebooks: [
    {
      id: "nb_matematica-2024",
      title: "Cuaderno de Matemática 2024",
      kind: "cuaderno",
      medium: "fisico",
      subjectIds: ["sub_matematica"],
      period: "202415",
      year: 2024,
      section: "16365",
      instructors: ["Docente Uno"],
      topicIds: ["top_matematica_dos", "top_matematica_uno"],
      digitizationStatus: "digitalizado",
      summaryStatus: "resumido",
      disposition: "activo",
    },
    {
      id: "nb_matematica-2025",
      title: "Apuntes de Matemática 2025",
      kind: "apunte",
      medium: "digital",
      subjectIds: ["sub_matematica"],
      period: "202515",
      instructors: ["Docente Dos"],
      topicIds: ["top_matematica_dos"],
      digitizationStatus: "en_proceso",
      summaryStatus: "pendiente",
      disposition: "activo",
    },
    {
      id: "nb_matematica-descartado",
      title: "Cuaderno descartado",
      kind: "cuaderno",
      medium: "fisico",
      subjectIds: ["sub_matematica"],
      period: "202415",
      topicIds: [],
      digitizationStatus: "pendiente",
      summaryStatus: "pendiente",
      disposition: "descartado",
    },
  ],
  milestones: [
    {
      id: "ms_teg-uno",
      track: "teg",
      title: "Hito TEG pendiente",
      status: "pendiente",
      targetDate: "2027-01-15",
    },
    {
      id: "ms_proyectos-uno",
      track: "proyectos",
      title: "Hito de proyectos cumplido",
      status: "cumplido",
      targetDate: "2026-11-30",
      completedAt: "2026-11-20",
    },
    {
      id: "ms_laboral-uno",
      track: "etapa_laboral",
      title: "Hito laboral en curso",
      status: "en_curso",
    },
  ],
  periodMilestones: [
    {
      id: "hito_intensivo",
      periodId: "per_202420",
      title: "Hito del intensivo",
    },
    {
      id: "hito_semestre",
      periodId: "per_202415",
      title: "Hito del semestre",
      dateLabel: "Septiembre 2023",
    },
    {
      id: "hito_semestre-2",
      periodId: "per_202415",
      title: "Segundo hito del semestre",
    },
  ],
});

describe("periodos e histórico académico", () => {
  it("agrupa los registros por periodo en el orden declarado y respeta el orden de fila", () => {
    const groups = getRecordsByPeriod(fixture);
    expect(groups.map((group) => group.period.id)).toEqual([
      "per_202415",
      "per_202420",
      "per_extension",
      "per_202515",
      "per_202715",
    ]);
    expect(groups[0]?.entries.map((entry) => entry.subject.id)).toEqual([
      "sub_matematica",
      "sub_calculo",
      "sub_logica",
    ]);
    expect(groups[1]?.entries.map((entry) => entry.record.id)).toEqual([
      "rec_202420_calculo",
    ]);
  });

  it("devuelve los intentos de una materia en orden cronológico del histórico", () => {
    const attempts = getSubjectRecords(fixture, "sub_calculo");
    expect(attempts.map((entry) => entry.record.grade)).toEqual([undefined, 17]);
    expect(attempts.map((entry) => entry.period.id)).toEqual([
      "per_202415",
      "per_202420",
    ]);
  });

  it("resume una materia con varios intentos usando la nota conservada más reciente", () => {
    const summary = getSubjectAcademicSummary(fixture, "sub_calculo");
    expect(summary.scope).toBe("pregrado");
    expect(summary.attempts).toHaveLength(2);
    expect(summary.finalGrade).toBe(17);
    expect(summary.finalPeriod?.id).toBe("per_202420");
    expect(summary.credits).toBe(4);
  });

  it("deja sin nota conservada a una materia cuyos registros no la tienen", () => {
    const summary = getSubjectAcademicSummary(fixture, "sub_logica");
    expect(summary.finalGrade).toBeUndefined();
    expect(summary.credits).toBe(3);
    expect(summary.finalPeriod?.id).toBe("per_202415");
  });

  it("separa los cursos de extensión y maneja una materia sin registros", () => {
    const extension = getSubjectAcademicSummary(fixture, "sub_extension");
    expect(extension.scope).toBe("extension");
    expect(extension.credits).toBe(0);
    expect(extension.finalGrade).toBeUndefined();

    const unknown = getSubjectAcademicSummary(fixture, "sub_inexistente");
    expect(unknown.attempts).toHaveLength(0);
    expect(unknown.finalPeriod).toBeUndefined();
    expect(unknown.finalGrade).toBeUndefined();
  });

  it("selecciona como materias con trabajo las que tienen temas, material o enlaces vigentes", () => {
    const entries = getRecapSubjects(fixture);
    expect(entries.map((entry) => entry.subject.id)).toEqual([
      "sub_logica",
      "sub_matematica",
    ]);
  });
});

describe("selectores de materias, cuadernos y métricas", () => {
  it("calcula el progreso de una materia solo con cuadernos activos", () => {
    const subject = fixture.subjects[0]!;
    const progress = getSubjectProgress(fixture, subject);
    expect(progress).toEqual({
      topicsTotal: 2,
      topicsCompleted: 1,
      topicsInProgress: 0,
      topicsPending: 1,
      topicPercent: 50,
      activeNotebooks: 2,
      digitizationResolved: 1,
      summarizedNotebooks: 1,
      notebookPercent: 50,
      linksCount: 0,
    });
  });

  it("excluye los cuadernos descartados de los vínculos vigentes de la materia", () => {
    const notebooks = getSubjectNotebooks(fixture, "sub_matematica");
    expect(notebooks.map((notebook) => notebook.id)).toEqual([
      "nb_matematica-2025",
      "nb_matematica-2024",
    ]);
  });

  it("deriva docentes únicos ordenados desde los cuadernos", () => {
    expect(getSubjectInstructors(fixture, "sub_matematica")).toEqual([
      "Docente Dos",
      "Docente Uno",
    ]);
  });

  it("devuelve los enlaces externos de una materia y las materias con enlaces", () => {
    expect(getSubjectLinks(fixture, "sub_logica")).toEqual([
      {
        label: "Repositorio de Lógica",
        url: "https://github.com/Jrgil20/Pseudocode",
        kind: "repositorio",
      },
    ]);
    expect(getSubjectLinks(fixture, "sub_calculo")).toEqual([]);
    expect(getSubjectLinks(fixture, "sub_inexistente")).toEqual([]);
    expect(getSubjectsWithLinks(fixture).map((entry) => entry.subject.id)).toEqual([
      "sub_logica",
    ]);
  });

  it("resuelve los temas de un cuaderno en el orden declarado", () => {
    const notebook = fixture.notebooks[0]!;
    const topics = getNotebookTopics(fixture, notebook);
    expect(topics.map((entry) => entry.topic.id)).toEqual([
      "top_matematica_dos",
      "top_matematica_uno",
    ]);
    expect(topics.every((entry) => entry.subject.id === "sub_matematica")).toBe(true);
  });

  it("calcula las métricas del vistazo separando pregrado, extensión y rescate", () => {
    const stats = getOverviewStats(fixture);
    expect(stats).toMatchObject({
      periods: 5,
      academicRecords: 6,
      pregradoSubjects: 4,
      extensionSubjects: 1,
      gradedSubjects: 2,
      topicsTotal: 2,
      topicsCompleted: 1,
      topicsInProgress: 0,
      topicsPending: 1,
      activeNotebooks: 2,
      digitizationResolved: 1,
      summarizedNotebooks: 1,
      archivedNotebooks: 0,
      discardedNotebooks: 1,
      milestonesTotal: 3,
      milestonesOpen: 2,
      milestonesDone: 1,
    });
  });

  it("agrupa y ordena los hitos por tramo", () => {
    const grouped = getMilestonesByTrack(fixture);
    expect(grouped.teg.map((milestone) => milestone.id)).toEqual(["ms_teg-uno"]);
    expect(grouped.etapa_laboral.map((milestone) => milestone.id)).toEqual([
      "ms_laboral-uno",
    ]);
    expect(grouped.proyectos.map((milestone) => milestone.id)).toEqual([
      "ms_proyectos-uno",
    ]);
  });

  it("ordena los hitos por periodo y los filtra por periodo", () => {
    const entries = getPeriodMilestones(fixture);
    expect(entries.map((entry) => entry.milestone.id)).toEqual([
      "hito_semestre",
      "hito_semestre-2",
      "hito_intensivo",
    ]);
    expect(entries.map((entry) => entry.period.id)).toEqual([
      "per_202415",
      "per_202415",
      "per_202420",
    ]);
    expect(getPeriodMilestonesForPeriod(fixture, "per_202415").map((m) => m.id)).toEqual([
      "hito_semestre",
      "hito_semestre-2",
    ]);
    expect(getPeriodMilestonesForPeriod(fixture, "per_202420").map((m) => m.id)).toEqual([
      "hito_intensivo",
    ]);
    expect(getPeriodMilestonesForPeriod(fixture, "per_extension")).toEqual([]);
  });

  it("devuelve solo hitos abiertos, con los 'en curso' primero", () => {
    const open = getOpenMilestones(fixture);
    expect(open.map((milestone) => milestone.id)).toEqual([
      "ms_laboral-uno",
      "ms_teg-uno",
    ]);
    expect(getOpenMilestones(fixture, 1)).toHaveLength(1);
  });

  it("considera resuelta la digitalización de un cuaderno digital nativo", () => {
    const digitalNotebook = {
      ...fixture.notebooks[1]!,
      digitizationStatus: "no_aplica" as const,
    };
    expect(isDigitizationResolved(digitalNotebook)).toBe(true);
  });
});

describe("isIntensivePeriod", () => {
  it("distingue el periodo intensivo del semestral regular y de extensión", () => {
    const intensivos = fixture.periods.filter(isIntensivePeriod);
    expect(intensivos.map((period) => period.id)).toEqual(["per_202420"]);
    expect(isIntensivePeriod(fixture.periods[0]!)).toBe(false);
    expect(
      isIntensivePeriod(fixture.periods.find((period) => period.id === "per_extension")!),
    ).toBe(false);
  });
});

describe("planes de estudio", () => {
  it("relaciona cada periodo de pregrado con su plan y deja fuera extensión", () => {
    expect(getStudyPlans(fixture).map((plan) => plan.id)).toEqual(["plan_uno"]);
    expect(getStudyPlan(fixture, "plan_uno")?.shortLabel).toBe("Plan prueba");
    expect(getStudyPlan(fixture, "plan_inexistente")).toBeUndefined();
    expect(getPeriodsByStudyPlan(fixture, "plan_uno").map((period) => period.id)).toEqual([
      "per_202415",
      "per_202420",
      "per_202515",
    ]);
    const extension = fixture.periods.find((period) => period.id === "per_extension")!;
    expect(getStudyPlanForPeriod(fixture, extension)).toBeUndefined();
    expect(
      getStudyPlanForPeriod(
        fixture,
        fixture.periods.find((period) => period.id === "per_202415")!,
      )?.id,
    ).toBe("plan_uno");
  });
});

describe("tags de periodo", () => {
  const pandemicPeriod: AcademicPeriod = {
    id: "per_2020_pandemia",
    order: 1,
    label: "Semestre en pandemia",
    category: "pregrado",
    periodType: "semestral",
    tags: ["pandemia"],
  };

  it("detecta el tag pandemia", () => {
    expect(isPandemicPeriod(pandemicPeriod)).toBe(true);
    expect(hasPeriodTag(pandemicPeriod, "pandemia")).toBe(true);
    expect(hasPeriodTag(pandemicPeriod, "otro")).toBe(false);
  });

  it("no marca como pandemia un periodo sin tags", () => {
    expect(isPandemicPeriod(fixture.periods[0]!)).toBe(false);
    expect(isPandemicPeriod({ ...pandemicPeriod, tags: undefined })).toBe(false);
  });
});
