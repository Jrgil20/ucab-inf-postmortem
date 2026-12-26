import type {
  AcademicPeriod,
  AcademicRecord,
  LinkRef,
  Milestone,
  PeriodMilestone,
  MilestoneStatus,
  MilestoneTrack,
  Notebook,
  RecapData,
  StudyPlan,
  Subject,
  Topic,
} from "./model";

/** Un periodo intensivo no es un periodo semestral regular. */
export function isIntensivePeriod(period: AcademicPeriod): boolean {
  return period.category === "pregrado" && period.periodType === "intensivo";
}

export function hasPeriodTag(period: AcademicPeriod, tag: string): boolean {
  return period.tags?.includes(tag) ?? false;
}

/** Periodo cursado bajo pandemia (modalidad a distancia o parcial por COVID-19). */
export function isPandemicPeriod(period: AcademicPeriod): boolean {
  return hasPeriodTag(period, "pandemia");
}

export interface TopicEntry {
  topic: Topic;
  subject: Subject;
}

export interface RecordWithPeriod {
  record: AcademicRecord;
  period: AcademicPeriod;
}

export interface PeriodEntry {
  period: AcademicPeriod;
  entries: Array<{ record: AcademicRecord; subject: Subject }>;
}

export type SubjectScope = "pregrado" | "extension";

export interface SubjectAcademicSummary {
  subjectId: string;
  scope: SubjectScope;
  attempts: RecordWithPeriod[];
  latestAttempt?: RecordWithPeriod;
  /** Créditos del último intento registrado. */
  credits: number;
  /** Calificación conservada (17-20) más reciente, si existe. */
  finalGrade?: number;
  finalPeriod?: AcademicPeriod;
}

export interface SubjectProgress {
  topicsTotal: number;
  topicsCompleted: number;
  topicsInProgress: number;
  topicsPending: number;
  topicPercent: number | null;
  activeNotebooks: number;
  digitizationResolved: number;
  summarizedNotebooks: number;
  notebookPercent: number | null;
  /** Enlaces externos vinculados a la materia (repositorios, vault, notas). */
  linksCount: number;
}

export interface SubjectWorkCounts {
  topics: number;
  /** Material de estudio vigente (activo o archivado, sin descartados). */
  notebooks: number;
  links: number;
  /** Subconjunto de `links`: repositorios del proyecto de la materia. */
  projectLinks: number;
}

export interface PeriodCounts {
  semestrales: number;
  intensivos: number;
  /** Periodos con tag pandemia (contados aparte de `semestrales` para que la suma cuadre). */
  pandemia: number;
  extension: number;
  enProgreso: number;
}

export interface SubjectRecapEntry {
  subject: Subject;
  academic: SubjectAcademicSummary;
  progress: SubjectProgress;
}

export interface OverviewStats {
  periods: number;
  academicRecords: number;
  pregradoSubjects: number;
  extensionSubjects: number;
  /** Materias (pregrado y extensión) con calificación conservada (17-20). */
  gradedSubjects: number;
  /** Enlaces marcados como proyecto de la materia (total de proyectos). */
  subjectProjects: number;
  /** Materias que tienen al menos un proyecto registrado. */
  subjectsWithProjects: number;
  topicsTotal: number;
  topicsCompleted: number;
  topicsInProgress: number;
  topicsPending: number;
  activeNotebooks: number;
  digitizationResolved: number;
  summarizedNotebooks: number;
  archivedNotebooks: number;
  discardedNotebooks: number;
  milestonesTotal: number;
  milestonesOpen: number;
  milestonesDone: number;
}

export function percent(part: number, total: number): number | null {
  if (total <= 0) return null;
  return Math.round((part / total) * 100);
}

export function isDigitizationResolved(notebook: Notebook): boolean {
  return (
    notebook.digitizationStatus === "digitalizado" ||
    notebook.digitizationStatus === "no_aplica"
  );
}

export function getSubject(data: RecapData, subjectId: string): Subject | undefined {
  return data.subjects.find((subject) => subject.id === subjectId);
}

export interface SubjectLinksEntry {
  subject: Subject;
  links: LinkRef[];
}

export interface SubjectLinkGroups {
  /** Enlaces marcados como proyecto de la materia. */
  projects: LinkRef[];
  /** Resto de repositorios, notas y material externo. */
  others: LinkRef[];
}

export function isProjectLink(link: LinkRef): boolean {
  return link.kind === "proyecto";
}

/** Separa los enlaces de una materia entre proyecto de la materia y otros recursos. */
export function splitSubjectLinks(links: ReadonlyArray<LinkRef>): SubjectLinkGroups {
  return {
    projects: links.filter(isProjectLink),
    others: links.filter((link) => !isProjectLink(link)),
  };
}

/** Conteo único de trabajo por materia: temas, material vigente y enlaces. */
export function getSubjectWorkCounts(
  data: RecapData,
  subjectId: string,
): SubjectWorkCounts {
  const subject = getSubject(data, subjectId);
  const links = subject?.links ?? [];
  return {
    topics: subject?.topics.length ?? 0,
    notebooks: data.notebooks.filter(
      (notebook) =>
        notebook.disposition !== "descartado" &&
        notebook.subjectIds.includes(subjectId),
    ).length,
    links: links.length,
    projectLinks: links.filter(isProjectLink).length,
  };
}

export function hasSubjectWork(counts: SubjectWorkCounts): boolean {
  return counts.topics > 0 || counts.notebooks > 0 || counts.links > 0;
}

/** Periodos por categoría mutuamente excluyente: pandemia se cuenta aparte de semestrales. */
export function getPeriodCounts(data: RecapData): PeriodCounts {
  const pregrado = data.periods.filter((period) => period.category === "pregrado");
  return {
    semestrales: pregrado.filter(
      (period) => !isIntensivePeriod(period) && !isPandemicPeriod(period),
    ).length,
    intensivos: data.periods.filter(isIntensivePeriod).length,
    pandemia: data.periods.filter(isPandemicPeriod).length,
    extension: data.periods.filter((period) => period.category === "extension").length,
    enProgreso: data.periods.filter((period) => period.category === "en_progreso").length,
  };
}

/** Enlaces externos de una materia (repositorios, notas, etc.). */
export function getSubjectLinks(data: RecapData, subjectId: string): LinkRef[] {
  return getSubject(data, subjectId)?.links ?? [];
}

/** Materias con enlaces externos registrados, ordenadas alfabéticamente. */
export function getSubjectsWithLinks(data: RecapData): SubjectLinksEntry[] {
  return data.subjects
    .filter((subject) => (subject.links?.length ?? 0) > 0)
    .map((subject) => ({ subject, links: subject.links ?? [] }))
    .sort((a, b) => a.subject.name.localeCompare(b.subject.name, "es"));
}

// ---------- Planes de estudio ----------

export function getStudyPlans(data: RecapData): StudyPlan[] {
  return data.studyPlans;
}

export function getStudyPlan(data: RecapData, planId: string): StudyPlan | undefined {
  return data.studyPlans.find((plan) => plan.id === planId);
}

export function getStudyPlanForPeriod(
  data: RecapData,
  period: AcademicPeriod,
): StudyPlan | undefined {
  return period.studyPlanId ? getStudyPlan(data, period.studyPlanId) : undefined;
}

export function getPeriodsByStudyPlan(data: RecapData, planId: string): AcademicPeriod[] {
  return getPeriodsInOrder(data).filter((period) => period.studyPlanId === planId);
}

export function getNotebook(data: RecapData, notebookId: string): Notebook | undefined {
  return data.notebooks.find((notebook) => notebook.id === notebookId);
}

export function getTopicEntry(data: RecapData, topicId: string): TopicEntry | undefined {
  for (const subject of data.subjects) {
    const topic = subject.topics.find((candidate) => candidate.id === topicId);
    if (topic) return { topic, subject };
  }
  return undefined;
}

export function getNotebookTopics(data: RecapData, notebook: Notebook): TopicEntry[] {
  return notebook.topicIds
    .map((topicId) => getTopicEntry(data, topicId))
    .filter((entry): entry is TopicEntry => entry !== undefined);
}

// ---------- Periodos e histórico académico ----------

export function getPeriodsInOrder(data: RecapData): AcademicPeriod[] {
  return [...data.periods].sort(
    (a, b) => a.order - b.order || a.label.localeCompare(b.label, "es"),
  );
}

export function getSubjectRecords(data: RecapData, subjectId: string): RecordWithPeriod[] {
  const periodById = new Map(data.periods.map((period) => [period.id, period]));
  return data.academicRecords
    .filter((record) => record.subjectId === subjectId)
    .map((record) => {
      const period = periodById.get(record.periodId);
      return period ? { record, period } : null;
    })
    .filter((entry): entry is RecordWithPeriod => entry !== null)
    .sort(
      (a, b) =>
        a.period.order - b.period.order || a.record.order - b.record.order,
    );
}

export function getSubjectAcademicSummary(
  data: RecapData,
  subjectId: string,
): SubjectAcademicSummary {
  const attempts = getSubjectRecords(data, subjectId);
  const latestAttempt = attempts[attempts.length - 1];
  const gradedAttempt = [...attempts]
    .reverse()
    .find((entry) => entry.record.grade !== undefined);

  const isExtension =
    attempts.length > 0 &&
    attempts.every((entry) => entry.period.category === "extension");

  return {
    subjectId,
    scope: isExtension ? "extension" : "pregrado",
    attempts,
    latestAttempt,
    credits: latestAttempt?.record.credits ?? 0,
    finalGrade: gradedAttempt?.record.grade,
    finalPeriod: latestAttempt?.period ?? gradedAttempt?.period,
  };
}

/** Periodos en el orden del histórico, cada uno con sus filas en el orden original. */
export function getRecordsByPeriod(data: RecapData): PeriodEntry[] {
  const subjectById = new Map(data.subjects.map((subject) => [subject.id, subject]));
  return getPeriodsInOrder(data).map((period) => {
    const entries: PeriodEntry["entries"] = [];
    const records = data.academicRecords
      .filter((record) => record.periodId === period.id)
      .sort((a, b) => a.order - b.order);
    for (const record of records) {
      const subject = subjectById.get(record.subjectId);
      if (subject) entries.push({ record, subject });
    }
    return { period, entries };
  });
}

// ---------- Cuadernos y progreso de rescate ----------

/** Cuadernos vigentes de una materia: activos y archivados, sin los descartados. */
export function getSubjectNotebooks(data: RecapData, subjectId: string): Notebook[] {
  const dispositionOrder = { activo: 0, archivado: 1, descartado: 2 } as const;
  return data.notebooks
    .filter(
      (notebook) =>
        notebook.subjectIds.includes(subjectId) && notebook.disposition !== "descartado",
    )
    .sort(
      (a, b) =>
        dispositionOrder[a.disposition] - dispositionOrder[b.disposition] ||
        a.title.localeCompare(b.title, "es"),
    );
}

export function getSubjectInstructors(data: RecapData, subjectId: string): string[] {
  const instructors = getSubjectNotebooks(data, subjectId).flatMap(
    (notebook) => notebook.instructors ?? [],
  );
  return [...new Set(instructors)].sort((a, b) => a.localeCompare(b, "es"));
}

export function getSubjectProgress(data: RecapData, subject: Subject): SubjectProgress {
  const activeNotebooks = data.notebooks.filter(
    (notebook) =>
      notebook.disposition === "activo" && notebook.subjectIds.includes(subject.id),
  );
  const topicsCompleted = subject.topics.filter(
    (topic) => topic.status === "completado",
  ).length;
  const topicsInProgress = subject.topics.filter(
    (topic) => topic.status === "en_proceso",
  ).length;
  const topicsPending = subject.topics.filter((topic) => topic.status === "pendiente").length;
  const summarizedNotebooks = activeNotebooks.filter(
    (notebook) => notebook.summaryStatus === "resumido",
  ).length;

  return {
    topicsTotal: subject.topics.length,
    topicsCompleted,
    topicsInProgress,
    topicsPending,
    topicPercent: percent(topicsCompleted, subject.topics.length),
    activeNotebooks: activeNotebooks.length,
    digitizationResolved: activeNotebooks.filter(isDigitizationResolved).length,
    summarizedNotebooks,
    notebookPercent: percent(summarizedNotebooks, activeNotebooks.length),
    linksCount: subject.links?.length ?? 0,
  };
}

/** Materias con trabajo registrado: temas, material vigente o enlaces externos. */
export function getRecapSubjects(data: RecapData): SubjectRecapEntry[] {
  const entries: SubjectRecapEntry[] = [];
  for (const subject of data.subjects) {
    if (!hasSubjectWork(getSubjectWorkCounts(data, subject.id))) continue;
    entries.push({
      subject,
      academic: getSubjectAcademicSummary(data, subject.id),
      progress: getSubjectProgress(data, subject),
    });
  }
  return entries.sort((a, b) => a.subject.name.localeCompare(b.subject.name, "es"));
}

// ---------- Métricas globales ----------

export function getOverviewStats(data: RecapData): OverviewStats {
  const topics = data.subjects.flatMap((subject) => subject.topics);
  const activeNotebooks = data.notebooks.filter(
    (notebook) => notebook.disposition === "activo",
  );

  const summaries = data.subjects.map((subject) =>
    getSubjectAcademicSummary(data, subject.id),
  );
  const pregrado = summaries.filter((summary) => summary.scope === "pregrado");
  const extension = summaries.filter((summary) => summary.scope === "extension");
  const projectLinkCounts = data.subjects.map(
    (subject) => (subject.links ?? []).filter(isProjectLink).length,
  );

  return {
    periods: data.periods.length,
    academicRecords: data.academicRecords.length,
    pregradoSubjects: pregrado.length,
    extensionSubjects: extension.length,
    gradedSubjects: summaries.filter((summary) => summary.finalGrade !== undefined).length,
    subjectProjects: projectLinkCounts.reduce((total, count) => total + count, 0),
    subjectsWithProjects: projectLinkCounts.filter((count) => count > 0).length,
    topicsTotal: topics.length,
    topicsCompleted: topics.filter((topic) => topic.status === "completado").length,
    topicsInProgress: topics.filter((topic) => topic.status === "en_proceso").length,
    topicsPending: topics.filter((topic) => topic.status === "pendiente").length,
    activeNotebooks: activeNotebooks.length,
    digitizationResolved: activeNotebooks.filter(isDigitizationResolved).length,
    summarizedNotebooks: activeNotebooks.filter(
      (notebook) => notebook.summaryStatus === "resumido",
    ).length,
    archivedNotebooks: data.notebooks.filter(
      (notebook) => notebook.disposition === "archivado",
    ).length,
    discardedNotebooks: data.notebooks.filter(
      (notebook) => notebook.disposition === "descartado",
    ).length,
    milestonesTotal: data.milestones.length,
    milestonesOpen: data.milestones.filter((milestone) => milestone.status !== "cumplido")
      .length,
    milestonesDone: data.milestones.filter((milestone) => milestone.status === "cumplido")
      .length,
  };
}

// ---------- Hitos por periodo ----------

export interface PeriodMilestoneEntry {
  milestone: PeriodMilestone;
  period: AcademicPeriod;
}

/** Hitos por periodo en el orden cronológico de los periodos del histórico. */
export function getPeriodMilestones(data: RecapData): PeriodMilestoneEntry[] {
  const entries: PeriodMilestoneEntry[] = [];
  for (const period of getPeriodsInOrder(data)) {
    for (const milestone of data.periodMilestones) {
      if (milestone.periodId === period.id) entries.push({ milestone, period });
    }
  }
  return entries;
}

/** Hitos declarados para un periodo, en el orden del dataset. */
export function getPeriodMilestonesForPeriod(
  data: RecapData,
  periodId: string,
): PeriodMilestone[] {
  return data.periodMilestones.filter((milestone) => milestone.periodId === periodId);
}

// ---------- Hitos ----------

const milestoneStatusOrder: Record<MilestoneStatus, number> = {
  en_curso: 0,
  pendiente: 1,
  bloqueado: 2,
  cumplido: 3,
};

export function compareMilestones(a: Milestone, b: Milestone): number {
  const statusDiff =
    milestoneStatusOrder[a.status] - milestoneStatusOrder[b.status];
  if (statusDiff !== 0) return statusDiff;

  if (a.targetDate && b.targetDate) {
    return a.targetDate.localeCompare(b.targetDate);
  }
  if (a.targetDate) return -1;
  if (b.targetDate) return 1;

  return a.title.localeCompare(b.title, "es");
}

export function getMilestonesByTrack(
  data: RecapData,
): Record<MilestoneTrack, Milestone[]> {
  const grouped: Record<MilestoneTrack, Milestone[]> = {
    teg: [],
    etapa_laboral: [],
    proyectos: [],
  };
  for (const milestone of data.milestones) {
    grouped[milestone.track].push(milestone);
  }
  for (const track of Object.keys(grouped) as MilestoneTrack[]) {
    grouped[track].sort(compareMilestones);
  }
  return grouped;
}

export function getOpenMilestones(data: RecapData, limit?: number): Milestone[] {
  const open = data.milestones
    .filter((milestone) => milestone.status !== "cumplido")
    .sort(compareMilestones);
  return limit === undefined ? open : open.slice(0, limit);
}
