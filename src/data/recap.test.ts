import { describe, expect, it } from "vitest";
import { APP_IDENTITY } from "../domain/identity";
import { RecapDataSchema } from "../domain/model";
import {
  getPeriodMilestones,
  getPeriodMilestonesForPeriod,
  getOverviewStats,
  getPeriodCounts,
  getPeriodsByStudyPlan,
  getRecapSubjects,
  getStudyPlan,
  getSubjectAcademicSummary,
  getSubjectLinks,
  getSubjectRecords,
  getSubjectsWithLinks,
  isIntensivePeriod,
  isPandemicPeriod,
} from "../domain/selectors";
import {
  getAvailableContentRefs,
  loadContentRef,
  recapData,
  resolveNotebookContent,
  resolveTopicContent,
} from "./recap";

describe("dataset real de ucab-inf-postmortem", () => {
  it("cumple el esquema v2 y pertenece a Ingeniería Informática UCAB", () => {
    expect(recapData.programId).toBe(APP_IDENTITY.programId);
    expect(recapData.schemaVersion).toBe(2);
    expect(RecapDataSchema.safeParse(recapData).success).toBe(true);
    expect(recapData.academicRecord.official).toBe(false);
    expect(recapData.academicRecord.holder).toBe("Jesús R. Gil Farías");
  });

  it("carga el histórico limpio en el orden mostrado: 17 periodos, 58 materias y 58 registros", () => {
    expect(recapData.periods).toHaveLength(17);
    expect(recapData.periods.map((period) => period.order)).toEqual(
      Array.from({ length: 17 }, (_, index) => index + 1),
    );
    expect(recapData.periods[0]?.label).toBe("Semestre Abr/Ago 2019-2020 PR");
    expect(recapData.periods[1]?.label).toBe("Semestre Oct/Feb 2020-2021 Pre");
    expect(recapData.periods[2]?.label).toBe("Semestre Oct/Feb 2021-2022 Pre");
    expect(recapData.periods[4]?.category).toBe("extension");
    expect(recapData.periods[7]).toMatchObject({
      id: "per_202415",
      code: "202415",
      label: "Sem Sep/Ene 23-24 Pre",
    });
    expect(recapData.periods[10]?.category).toBe("extension");
    expect(recapData.periods[15]).toMatchObject({
      id: "per_202630",
      code: "202630",
      category: "pregrado",
    });
    expect(recapData.periods[16]).toMatchObject({
      id: "per_202715",
      code: "202715",
      category: "pregrado",
    });
    expect(recapData.periods.some((period) => period.id === "per_2020-2021_abr-ago")).toBe(
      false,
    );
    expect(recapData.periods.every((period) => period.category !== "en_progreso")).toBe(
      true,
    );

    // El periodo intensivo es distinto del semestral regular.
    const intensivos = recapData.periods.filter(isIntensivePeriod);
    expect(intensivos.map((period) => period.code)).toEqual(["202420", "202630"]);
    expect(
      recapData.periods.filter(
        (period) => period.category === "pregrado" && period.periodType === "semestral",
      ),
    ).toHaveLength(13);
    expect(
      recapData.periods
        .filter((period) => period.category === "extension")
        .every((period) => period.periodType === undefined),
    ).toBe(true);

    // Tag de pandemia contrastado con las fechas oficiales (docs/periodos-pandemia.md).
    expect(recapData.periods.filter(isPandemicPeriod).map((period) => period.id)).toEqual([
      "per_2019-2020_abr-ago",
      "per_2020-2021_oct-feb",
      "per_2021-2022_oct-feb",
    ]);
    expect(
      recapData.periods.find((period) => period.id === "per_2021-2022_abr-ago")?.tags,
    ).toBeUndefined();

    expect(recapData.subjects).toHaveLength(58);
    expect(recapData.academicRecords).toHaveLength(58);
    expect(new Set(recapData.academicRecords.map((record) => record.subjectId)).size).toBe(
      58,
    );
    expect(recapData.academicRecords.every((record) => !("status" in record))).toBe(true);

    // Solo se conservan las calificaciones de 17 o más (14 de 58 registros).
    const graded = recapData.academicRecords.filter((record) => record.grade !== undefined);
    expect(graded).toHaveLength(14);
    expect(
      graded.every(
        (record) =>
          typeof record.grade === "number" && record.grade >= 17 && record.grade <= 20,
      ),
    ).toBe(true);
    expect(graded.map((record) => record.grade).sort((a, b) => (a ?? 0) - (b ?? 0))).toEqual([
      17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 18, 19, 20,
    ]);
  });

  it("describe el aporte breve de las 58 materias del histórico", () => {
    expect(recapData.subjects).toHaveLength(58);
    for (const subject of recapData.subjects) {
      expect(subject.contribution?.trim().length ?? 0, subject.id).toBeGreaterThan(10);
      expect(subject.contribution?.length ?? 0, subject.id).toBeLessThanOrEqual(160);
    }
    const algebra = recapData.subjects.find((subject) => subject.id === "sub_algebra-lineal");
    expect(algebra?.contribution).toContain("matrices");
  });

  it("resume las métricas académicas reales de pregrado y extensión", () => {
    const stats = getOverviewStats(recapData);
    expect(stats).toMatchObject({
      periods: 17,
      academicRecords: 58,
      pregradoSubjects: 55,
      extensionSubjects: 3,
      gradedSubjects: 14,
      subjectProjects: 12,
      subjectsWithProjects: 10,
      topicsTotal: 16,
      topicsCompleted: 16,
      topicsInProgress: 0,
      topicsPending: 0,
      activeNotebooks: 2,
      digitizationResolved: 0,
      summarizedNotebooks: 2,
      milestonesTotal: 1,
    });
  });

  it("registra CodeMentor como hito de cierre del tramo de proyectos", () => {
    const milestone = recapData.milestones.find((item) => item.id === "ms_codementor");
    expect(milestone).toMatchObject({
      track: "proyectos",
      title: "CodeMentor — plataforma de tutorías UCAB",
      status: "cumplido",
      completedAt: "2026-12-23",
    });
    expect(milestone?.links?.map((link) => link.url)).toEqual([
      "https://jrgmentor.netlify.app",
      "https://github.com/Jrgil20/CodeMentor",
    ]);
    expect(milestone?.links?.map((link) => link.kind)).toEqual(["proyecto", "repositorio"]);
  });

  it("registra los 3 hitos por periodo ligados a sus periodos", () => {
    const entries = getPeriodMilestones(recapData);
    expect(entries.map((entry) => entry.milestone.id)).toEqual([
      "hito_cierre-pandemia",
      "hito_irrupcion-ia",
      "hito_embajador-ibm-z",
    ]);
    expect(entries.map((entry) => entry.period.id)).toEqual([
      "per_2021-2022_abr-ago",
      "per_202525",
      "per_202615",
    ]);
    expect(entries[0]?.period.label).toBe("Semestre Abr/Ago 2021-2022 PR");
    expect(entries[0]?.milestone.title).toBe("Cierre de la pandemia");

    // El hito de IA corresponde al semestre siguiente a Sistemas de Bases de Datos.
    const baseDatos = recapData.subjects.find((subject) => subject.code === "INFO 02012");
    expect(baseDatos?.name).toBe("Sistemas de Bases de Datos");
    expect(getSubjectRecords(recapData, baseDatos!.id)[0]?.period.code).toBe("202515");
    expect(entries[1]?.period.code).toBe("202525");
    expect(entries[1]?.milestone.title).toBe("Irrupción de la IA");

    expect(entries[2]?.period.code).toBe("202615");
    expect(entries[2]?.milestone.title).toBe("Embajador estudiantil de IBM Z");
    expect(entries[2]?.milestone.dateLabel).toBe("Septiembre 2025");

    expect(getPeriodMilestonesForPeriod(recapData, "per_202525")).toHaveLength(1);
    expect(getPeriodMilestonesForPeriod(recapData, "per_202415")).toEqual([]);
  });

  it("asigna los 4 planes de estudio cursados a los periodos de pregrado", () => {
    expect(recapData.studyPlans.map((plan) => plan.id)).toEqual([
      "plan_2015-2019",
      "plan_2022-sep",
      "plan_202415",
      "plan_202415-2026",
    ]);

    const periodsByPlan = Object.fromEntries(
      recapData.studyPlans.map((plan) => [
        plan.id,
        getPeriodsByStudyPlan(recapData, plan.id).map((period) => period.id),
      ]),
    );
    expect(periodsByPlan).toEqual({
      "plan_2015-2019": [
        "per_2019-2020_abr-ago",
        "per_2020-2021_oct-feb",
        "per_2021-2022_oct-feb",
        "per_2021-2022_abr-ago",
      ],
      "plan_2022-sep": ["per_2022-2023_sep-ene", "per_2022-2023_mar-jul"],
      plan_202415: [
        "per_202415",
        "per_202420",
        "per_202425",
        "per_202515",
        "per_202525",
        "per_202615",
        "per_202625",
        "per_202630",
      ],
      "plan_202415-2026": ["per_202715"],
    });
    expect(
      recapData.periods
        .filter((period) => period.category === "extension")
        .every((period) => period.studyPlanId === undefined),
    ).toBe(true);

    expect(getStudyPlan(recapData, "plan_2015-2019")?.code).toContain("PN8");
    expect(getStudyPlan(recapData, "plan_2022-sep")?.code).toContain("2022-SEP");
    const plan202415 = getStudyPlan(recapData, "plan_202415");
    expect(plan202415?.semesters).toBe(8);
    expect(plan202415?.totalCredits).toBe(265);
    expect(plan202415?.effectiveTo).toBe("Agosto 2026");

    const planAjuste2026 = getStudyPlan(recapData, "plan_202415-2026");
    expect(planAjuste2026?.effectiveFrom).toBe("Septiembre 2026");
    expect(planAjuste2026?.semesters).toBe(8);
    expect(planAjuste2026?.notes?.join(" ")).toContain("202630");
    expect(
      planAjuste2026?.sources.some((source) =>
        source.url.includes("Ingenieria-Informatica-CU-23-06-2026.pdf"),
      ),
    ).toBe(true);
    expect(
      recapData.studyPlans.every(
        (plan) =>
          plan.sources.length > 0 &&
          plan.sources.every((source) => source.url.startsWith("https://")),
      ),
    ).toBe(true);
  });

  it("registra Álgebra Lineal (FING 02001) en 202415 y su extracto 2024", () => {
    const subject = recapData.subjects.find((item) => item.id === "sub_algebra-lineal");
    expect(subject?.code).toBe("FING 02001");
    expect(subject?.topics).toHaveLength(9);
    expect(subject?.topics[1]?.title).toBe("Matrices y determinantes");

    const summary = getSubjectAcademicSummary(recapData, "sub_algebra-lineal");
    expect(summary.finalGrade).toBeUndefined();
    expect(summary.finalPeriod?.code).toBe("202415");
    expect(summary.credits).toBe(6);
    expect(getSubjectRecords(recapData, "sub_algebra-lineal")[0]?.record.grade).toBeUndefined();

    const notebook = recapData.notebooks.find(
      (item) => item.id === "nb_algebra-lineal-202415",
    );
    expect(notebook?.kind).toBe("extracto");
    expect(notebook?.title).toContain("Temario y planificación");
    expect(notebook?.title).not.toContain("Cuaderno");
    expect(notebook?.summary).not.toContain("Cuaderno físico");
    expect(notebook?.year).toBe(2024);
    expect(notebook?.period).toBe("202415");
    expect(notebook?.instructors).toEqual(["Elvira Sabal"]);
    expect(notebook?.digitizationStatus).toBe("en_proceso");
    expect(notebook?.summaryStatus).toBe("resumido");
  });

  it("vincula el material de GitHub a las 28 materias correspondientes", () => {
    const entries = getSubjectsWithLinks(recapData);
    expect(entries).toHaveLength(28);
    expect(entries.reduce((sum, entry) => sum + entry.links.length, 0)).toBe(68);

    const linksBySubject = Object.fromEntries(
      entries.map((entry) => [entry.subject.id, entry.links.map((link) => link.url)]),
    );

    expect(linksBySubject["sub_computacion-nube"]).toContain(
      "https://github.com/Jrgil20/techcorp-sso-demo",
    );
    expect(linksBySubject["sub_ingenieria-software"]).toEqual([
      "https://github.com/Jrgil20/ReserveHoy",
    ]);
    expect(linksBySubject["sub_programacion-orientada-objetos"]).toEqual(
      expect.arrayContaining([
        "https://github.com/Jrgil20/POO_LaboratorioEvaluado",
        "https://github.com/Jrgil20/TriUnityHR",
      ]),
    );
    expect(linksBySubject["sub_investigacion-operaciones"]).toEqual([
      "https://github.com/Jrgil20/simio-agent-toolkit",
    ]);
    expect(linksBySubject["sub_topicos-especiales-gestion-datos"]).toEqual(
      expect.arrayContaining([
        "https://github.com/Jrgil20/ETL_pipeline_vinotinto-sentiment",
        "https://github.com/Jrgil20/Orquestador_ETL",
        "https://github.com/Jrgil20/AgenteAnalizadorSentimientos",
      ]),
    );
    expect(linksBySubject["sub_introduccion-informatica"]).toEqual([
      "https://github.com/Jrgil20/Pseudocode",
    ]);
    expect(linksBySubject["sub_algoritmos-programacion-i"]).toContain(
      "https://github.com/Jrgil20/Pascal_",
    );
    expect(linksBySubject["sub_algoritmos-programacion-ii"]).toContain(
      "https://github.com/Jrgil20/C_",
    );
    expect(
      entries.flatMap((entry) => entry.links).some((link) => link.url.includes("IaResponsable_AWS")),
    ).toBe(false);

    const allLinks = entries.flatMap((entry) => entry.links);
    expect(allLinks.every((link) => link.url.startsWith("https://github.com/Jrgil20/"))).toBe(true);
    expect(
      allLinks.every((link) => link.kind === "repositorio" || link.kind === "proyecto"),
    ).toBe(true);
    const projectLinks = allLinks.filter((link) => link.kind === "proyecto");
    expect(projectLinks).toHaveLength(12);
    expect(projectLinks.map((link) => link.url)).toEqual(
      expect.arrayContaining([
        "https://github.com/Jrgil20/AlgProg1",
        "https://github.com/Jrgil20/Proyecto_AlgProgram2",
        "https://github.com/Jrgil20/ucab-pow-sveltekit",
        "https://github.com/Jrgil20/TEP_Proyecto_202515-16012_G1",
        "https://github.com/Jrgil20/Proyecto-BI-Stands",
        "https://github.com/Jrgil20/devsecops-local",
      ]),
    );
    const algProg2Links = entries.find(
      (entry) => entry.subject.id === "sub_algoritmos-programacion-ii",
    )?.links;
    expect(algProg2Links?.find((link) => link.url.endsWith("/Proyecto_AlgProgram2"))?.kind).toBe(
      "proyecto",
    );
    expect(algProg2Links?.find((link) => link.url.endsWith("/C_"))?.kind).toBe("repositorio");
    expect(new Set(allLinks.map((link) => link.url)).size).toBe(allLinks.length);
    expect(allLinks.filter((link) => link.url.includes("/UCAB/tree/main/"))).toHaveLength(4);
    expect(getSubjectLinks(recapData, "sub_algebra-lineal")).toEqual([]);
  });

  it("registra Cálculo Vectorial (FING 02005) en 202420 y su temario", () => {
    const subject = recapData.subjects.find((item) => item.id === "sub_calculo-vectorial");
    expect(subject?.code).toBe("FING 02005");
    expect(subject?.topics).toHaveLength(7);
    const summary = getSubjectAcademicSummary(recapData, "sub_calculo-vectorial");
    expect(summary.finalGrade).toBeUndefined();
    expect(summary.finalPeriod?.code).toBe("202420");
    expect(summary.credits).toBe(5);

    const notebook = recapData.notebooks.find(
      (item) => item.id === "nb_calculo-vectorial-202420",
    );
    expect(notebook?.kind).toBe("temario");
    expect(notebook?.title).toContain("Temario 202420");
    expect(notebook?.year).toBe(2024);
    expect(notebook?.topicIds).toHaveLength(7);
    expect(notebook?.contentRef?.ref).toBe("calculo-vectorial.md");
  });

  it("conserva solo notas de 17 o más y una aparición por materia en su periodo", () => {
    const calculoI = getSubjectRecords(recapData, "sub_calculo-i");
    expect(calculoI).toHaveLength(1);
    expect(calculoI[0]?.period.code).toBeUndefined();
    expect(calculoI[0]?.period.label).toBe("Semestre Sep/Ene 2022-2023 Pre");
    expect(calculoI[0]?.record.grade).toBe(18);
    expect(getSubjectAcademicSummary(recapData, "sub_calculo-i").finalGrade).toBe(18);

    const electricidad = getSubjectRecords(recapData, "sub_electricidad-magnetismo");
    expect(electricidad).toHaveLength(1);
    expect(electricidad[0]?.record.grade).toBeUndefined();
    expect(electricidad[0]?.period.code).toBe("202525");

    const metodos = getSubjectRecords(recapData, "sub_metodos-numericos");
    expect(metodos).toHaveLength(1);
    expect(metodos[0]?.record.grade).toBeUndefined();
    expect(metodos[0]?.period.code).toBe("202625");

    const desarrollo = getSubjectRecords(recapData, "sub_desarrollo-software");
    expect(desarrollo).toHaveLength(1);
    expect(desarrollo[0]?.record.grade).toBe(17);
    expect(desarrollo[0]?.period.code).toBe("202625");

    const sistemasInfo = getSubjectAcademicSummary(recapData, "sub_sistemas-informacion");
    expect(sistemasInfo.finalGrade).toBeUndefined();
    expect(sistemasInfo.latestAttempt?.record.grade).toBeUndefined();

    const marketing = getSubjectAcademicSummary(recapData, "sub_principios-marketing");
    expect(marketing.finalGrade).toBeUndefined();
    expect(marketing.latestAttempt?.record.grade).toBeUndefined();

    const calculoII = getSubjectAcademicSummary(recapData, "sub_calculo-ii");
    expect(calculoII.finalGrade).toBeUndefined();
    expect(calculoII.latestAttempt?.record.grade).toBeUndefined();

    const teg = getSubjectAcademicSummary(recapData, "sub_curso-trabajo-grado");
    expect(teg.finalGrade).toBeUndefined();
    expect(teg.latestAttempt?.record.grade).toBeUndefined();
    expect(teg.latestAttempt?.period.code).toBe("202630");
    expect(teg.latestAttempt?.period.category).toBe("pregrado");
    expect(teg.credits).toBe(0);

    const evaluacion = getSubjectAcademicSummary(
      recapData,
      "sub_evaluacion-sistemas-informaticos",
    );
    expect(evaluacion.finalGrade).toBeUndefined();
    expect(evaluacion.latestAttempt?.record.campus).toBe(
      "UCAB Guayana - Puerto Ordaz",
    );
    expect(evaluacion.latestAttempt?.period.code).toBe("202715");

    const blockchain = getSubjectAcademicSummary(recapData, "sub_desarrollo-blockchain-web3");
    expect(blockchain.scope).toBe("extension");
    expect(blockchain.credits).toBe(0);
    expect(blockchain.finalGrade).toBe(17);

    const bases = getSubjectAcademicSummary(recapData, "sub_bases-para-emprender");
    expect(bases.scope).toBe("extension");
    expect(bases.finalGrade).toBeUndefined();
  });

  it("todos los contentRef declarados apuntan a contenido cargado", async () => {
    const missing: string[] = [];

    for (const subject of recapData.subjects) {
      for (const topic of subject.topics) {
        if (topic.contentRef) {
          if (!(await loadContentRef(topic.contentRef.ref))) {
            missing.push(`tema ${topic.id} -> ${topic.contentRef.ref}`);
          }
        }
      }
    }

    for (const notebook of recapData.notebooks) {
      if (notebook.contentRef && !(await resolveNotebookContent(notebook))) {
        missing.push(`material ${notebook.id} -> ${notebook.contentRef.ref}`);
      }
    }

    expect(missing).toEqual([]);
  });

  it("carga los dos temarios y las guías de los 16 temas", async () => {
    const algebraNotebook = recapData.notebooks.find(
      (item) => item.id === "nb_algebra-lineal-202415",
    )!;
    const algebraContent = await resolveNotebookContent(algebraNotebook);
    expect(algebraContent).toContain("Contenido general de la materia");
    expect(algebraContent).toContain("Transcripción del **temario");

    const calculoNotebook = recapData.notebooks.find(
      (item) => item.id === "nb_calculo-vectorial-202420",
    )!;
    const calculoContent = await resolveNotebookContent(calculoNotebook);
    expect(calculoContent).toContain("Distribución de contenidos semanal");
    expect(calculoContent).toContain("No va");

    const topicSubjects = recapData.subjects.filter(
      (subject) => subject.id === "sub_algebra-lineal" || subject.id === "sub_calculo-vectorial",
    );
    for (const subject of topicSubjects) {
      for (const topic of subject.topics) {
        const content = await resolveTopicContent(topic);
        expect(content, `falta contenido para ${topic.id}`).not.toBeNull();
        expect(content?.length ?? 0).toBeGreaterThan(400);
      }
    }

    expect(getAvailableContentRefs()).toHaveLength(18);
  });

  it("cuenta los periodos sin duplicar pandemia y lista las 30 materias con trabajo", () => {
    expect(getPeriodCounts(recapData)).toEqual({
      semestrales: 13,
      intensivos: 2,
      pandemia: 3,
      extension: 2,
      enProgreso: 0,
    });

    const recapSubjects = getRecapSubjects(recapData);
    expect(recapSubjects).toHaveLength(30);
    expect(recapSubjects.some((entry) => entry.subject.id === "sub_computacion-nube")).toBe(
      true,
    );
    expect(recapSubjects.some((entry) => entry.subject.id === "sub_algebra-lineal")).toBe(true);
  });
});
