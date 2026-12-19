import { z } from "zod";

// ---------- Primitivas ----------

const isoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Fecha inválida: usa el formato YYYY-MM-DD");

function prefixedId(prefix: string) {
  return z
    .string()
    .regex(
      new RegExp(`^${prefix}_[a-z0-9][a-z0-9_-]*$`),
      `ID inválido: debe iniciar con "${prefix}_" y usar minúsculas, números, guiones o guiones bajos`,
    );
}

export const SubjectIdSchema = prefixedId("sub");
export const NotebookIdSchema = prefixedId("nb");
export const TopicIdSchema = prefixedId("top");
export const MilestoneIdSchema = prefixedId("ms");
export const PeriodMilestoneIdSchema = prefixedId("hito");
export const PeriodIdSchema = prefixedId("per");
export const RecordIdSchema = prefixedId("rec");
export const StudyPlanIdSchema = prefixedId("plan");

export type ISODate = z.infer<typeof isoDate>;
export type SubjectId = z.infer<typeof SubjectIdSchema>;
export type NotebookId = z.infer<typeof NotebookIdSchema>;
export type TopicId = z.infer<typeof TopicIdSchema>;
export type MilestoneId = z.infer<typeof MilestoneIdSchema>;
export type PeriodMilestoneId = z.infer<typeof PeriodMilestoneIdSchema>;
export type PeriodId = z.infer<typeof PeriodIdSchema>;
export type RecordId = z.infer<typeof RecordIdSchema>;
export type StudyPlanId = z.infer<typeof StudyPlanIdSchema>;

// ---------- Referencias embebidas ----------

export const LinkKindSchema = z.enum([
  "proyecto",
  "repositorio",
  "documento",
  "video",
  "nota",
  "otro",
]);
export type LinkKind = z.infer<typeof LinkKindSchema>;

export const LinkRefSchema = z.object({
  label: z.string().min(1, "El enlace necesita una etiqueta"),
  url: z
    .string()
    .regex(/^https?:\/\/\S+$/i, "La URL debe iniciar con http:// o https://"),
  kind: LinkKindSchema.optional(),
});
export type LinkRef = z.infer<typeof LinkRefSchema>;

export const ContentFormatSchema = z.enum(["markdown", "json", "externo"]);
export type ContentFormat = z.infer<typeof ContentFormatSchema>;

export const ContentRefSchema = z.object({
  format: ContentFormatSchema,
  /**
   * Ruta relativa a `src/data/content/` cuando el formato es markdown/json,
   * o URL si el formato es externo.
   */
  ref: z.string().min(1, "La referencia de contenido no puede estar vacía"),
});
export type ContentRef = z.infer<typeof ContentRefSchema>;

// ---------- Histórico académico ----------

export const AcademicRecordMetaSchema = z.object({
  holder: z.string().min(1).optional(),
  source: z.string().min(1, "La fuente del histórico es obligatoria"),
  official: z.boolean(),
  programLabel: z.string().min(1).optional(),
  school: z.string().min(1).optional(),
  campus: z.string().min(1).optional(),
  career: z.string().min(1).optional(),
});
export type AcademicRecordMeta = z.infer<typeof AcademicRecordMetaSchema>;

export const PeriodCategorySchema = z.enum(["pregrado", "extension", "en_progreso"]);
export type PeriodCategory = z.infer<typeof PeriodCategorySchema>;

/** Tipo de periodo de pregrado: el intensivo es distinto del semestral regular. */
export const PeriodTypeSchema = z.enum(["semestral", "intensivo"]);
export type PeriodType = z.infer<typeof PeriodTypeSchema>;

export const AcademicPeriodSchema = z.object({
  id: PeriodIdSchema,
  /** Orden de visualización tal como aparece en el histórico (1 = primero). */
  order: z.number().int().positive(),
  code: z.string().min(1).optional(),
  label: z.string().min(1, "El periodo necesita una etiqueta"),
  category: PeriodCategorySchema,
  /** Solo aplica a periodos de pregrado; ausente en extensión. */
  periodType: PeriodTypeSchema.optional(),
  /** Plan de estudio vigente para el estudiante en este periodo (solo pregrado). */
  studyPlanId: StudyPlanIdSchema.optional(),
  /** Etiquetas históricas del periodo, p. ej. "pandemia". */
  tags: z.array(z.string().min(1)).optional(),
});
export type AcademicPeriod = z.infer<typeof AcademicPeriodSchema>;

// ---------- Planes de estudio ----------

export const StudyPlanSchema = z.object({
  id: StudyPlanIdSchema,
  /** Nombre completo del plan. */
  name: z.string().min(1),
  /** Etiqueta corta para badges y listas. */
  shortLabel: z.string().min(1),
  /** Código(s) oficial(es) o del récord, p. ej. "2022-SEP · 202315". */
  code: z.string().min(1),
  /** Aprobación / norma de creación. */
  approval: z.string().min(1),
  effectiveFrom: z.string().min(1),
  effectiveTo: z.string().min(1).optional(),
  semesters: z.number().int().positive().optional(),
  totalCredits: z.number().int().positive().optional(),
  summary: z.string().min(1),
  notes: z.array(z.string().min(1)).min(1).optional(),
  sources: z.array(LinkRefSchema).min(1),
});
export type StudyPlan = z.infer<typeof StudyPlanSchema>;

export const AcademicLevelSchema = z.enum(["PR", "EX"]);
export type AcademicLevel = z.infer<typeof AcademicLevelSchema>;

export const AcademicRecordSchema = z.object({
  id: RecordIdSchema,
  subjectId: SubjectIdSchema,
  periodId: PeriodIdSchema,
  /** Orden de la fila dentro del periodo, tal como aparece en el histórico. */
  order: z.number().int().positive(),
  credits: z.number().min(0, "Los créditos no pueden ser negativos"),
  /** Calificación conservada: solo notas numéricas de 17 a 20. */
  grade: z
    .number()
    .int("La calificación debe ser un número entero")
    .min(17, "Solo se conservan calificaciones de 17 o más")
    .max(20, "La calificación no puede superar 20")
    .optional(),
  campus: z.string().min(1).optional(),
  level: AcademicLevelSchema.optional(),
});
export type AcademicRecord = z.infer<typeof AcademicRecordSchema>;

// ---------- Materias y temas ----------

export const TopicStatusSchema = z.enum(["pendiente", "en_proceso", "completado"]);
export type TopicStatus = z.infer<typeof TopicStatusSchema>;

export const TopicSchema = z.object({
  id: TopicIdSchema,
  title: z.string().min(1, "El tema necesita un título"),
  status: TopicStatusSchema,
  summary: z.string().optional(),
  /** Desarrollo propio del tema; se renderiza en /materias/:subjectId/temas/:topicId */
  contentRef: ContentRefSchema.optional(),
  links: z.array(LinkRefSchema).optional(),
});
export type Topic = z.infer<typeof TopicSchema>;

export const SubjectSchema = z.object({
  id: SubjectIdSchema,
  name: z.string().min(1, "La materia necesita un nombre"),
  /** Código del histórico, por ejemplo "FING 02001". */
  code: z.string().min(1).optional(),
  area: z.string().optional(),
  /** Aporte breve de la materia en lenguaje sencillo (editable en recap.json). */
  contribution: z
    .string()
    .min(1, "El aporte de la materia no puede estar vacío")
    .max(160, "El aporte de la materia debe ser breve (máximo 160 caracteres)")
    .optional(),
  /** Enlaces externos de la materia (repositorios de GitHub, notas, etc.). */
  links: z.array(LinkRefSchema).optional(),
  topics: z.array(TopicSchema),
  notes: z.string().optional(),
  tags: z.array(z.string()).optional(),
});
export type Subject = z.infer<typeof SubjectSchema>;

// ---------- Cuadernos y apuntes ----------

/**
 * Tipo de material de estudio: un cuaderno completo o material derivado de él
 * (apuntes, temario, extracto, ejercicios u otro).
 */
export const NotebookKindSchema = z.enum([
  "cuaderno",
  "apunte",
  "temario",
  "extracto",
  "ejercicios",
  "otro",
]);
export type NotebookKind = z.infer<typeof NotebookKindSchema>;

export const NotebookMediumSchema = z.enum(["fisico", "digital"]);
export type NotebookMedium = z.infer<typeof NotebookMediumSchema>;

export const DigitizationStatusSchema = z.enum([
  "pendiente",
  "en_proceso",
  "digitalizado",
  "no_aplica",
]);
export type DigitizationStatus = z.infer<typeof DigitizationStatusSchema>;

export const SummaryStatusSchema = z.enum(["pendiente", "en_proceso", "resumido"]);
export type SummaryStatus = z.infer<typeof SummaryStatusSchema>;

export const DispositionSchema = z.enum(["activo", "archivado", "descartado"]);
export type Disposition = z.infer<typeof DispositionSchema>;

export const NotebookSchema = z.object({
  id: NotebookIdSchema,
  title: z.string().min(1, "El cuaderno necesita un título"),
  kind: NotebookKindSchema,
  medium: NotebookMediumSchema,
  /** Vacío = sin clasificar. Un cuaderno puede cubrir varias materias. */
  subjectIds: z.array(SubjectIdSchema),
  period: z.string().optional(),
  year: z.number().int().min(1900).max(2100).optional(),
  section: z.string().optional(),
  instructors: z.array(z.string().min(1)).optional(),
  topicIds: z.array(TopicIdSchema),
  digitizationStatus: DigitizationStatusSchema,
  summaryStatus: SummaryStatusSchema,
  disposition: DispositionSchema,
  location: z.string().optional(),
  sourceRef: z.string().optional(),
  summary: z.string().optional(),
  /** Contenido principal del cuaderno (temario, transcripción, etc.). */
  contentRef: ContentRefSchema.optional(),
  links: z.array(LinkRefSchema).optional(),
  tags: z.array(z.string()).optional(),
});
export type Notebook = z.infer<typeof NotebookSchema>;

// ---------- Hitos de trayectoria (TEG, etapa laboral, proyectos) ----------

export const MilestoneTrackSchema = z.enum(["teg", "etapa_laboral", "proyectos"]);
export type MilestoneTrack = z.infer<typeof MilestoneTrackSchema>;

export const MilestoneStatusSchema = z.enum([
  "pendiente",
  "en_curso",
  "cumplido",
  "bloqueado",
]);
export type MilestoneStatus = z.infer<typeof MilestoneStatusSchema>;

export const MilestoneSchema = z.object({
  id: MilestoneIdSchema,
  track: MilestoneTrackSchema,
  title: z.string().min(1, "El hito necesita un título"),
  description: z.string().optional(),
  status: MilestoneStatusSchema,
  targetDate: isoDate.optional(),
  completedAt: isoDate.optional(),
  notes: z.string().optional(),
  links: z.array(LinkRefSchema).optional(),
});
export type Milestone = z.infer<typeof MilestoneSchema>;

// ---------- Hitos por periodo ----------

/** Hito o evento personal asociado a un periodo del histórico. */
export const PeriodMilestoneSchema = z.object({
  id: PeriodMilestoneIdSchema,
  periodId: PeriodIdSchema,
  title: z.string().min(1, "El hito necesita un título"),
  description: z.string().min(1).optional(),
  /** Etiqueta de fecha cuando no hay día exacto (p. ej. "Septiembre 2025"). */
  dateLabel: z.string().min(1).optional(),
  /** Fecha exacta del hito, si se conoce. */
  date: isoDate.optional(),
});
export type PeriodMilestone = z.infer<typeof PeriodMilestoneSchema>;

// ---------- Contenedor raíz e invariantes ----------

const baseRecapDataSchema = z.object({
  schemaVersion: z.literal(2),
  programId: z.literal("ucab-ing-informatica"),
  academicRecord: AcademicRecordMetaSchema,
  periods: z.array(AcademicPeriodSchema),
  studyPlans: z.array(StudyPlanSchema),
  subjects: z.array(SubjectSchema),
  academicRecords: z.array(AcademicRecordSchema),
  notebooks: z.array(NotebookSchema),
  milestones: z.array(MilestoneSchema),
  periodMilestones: z.array(PeriodMilestoneSchema),
});

export const RecapDataSchema = baseRecapDataSchema.superRefine((data, ctx) => {
  const subjectById = new Map<string, Subject>();

  data.subjects.forEach((subject, index) => {
    if (subjectById.has(subject.id)) {
      ctx.addIssue({
        code: "custom",
        path: ["subjects", index, "id"],
        message: `ID de materia duplicado: ${subject.id}`,
      });
    }
    subjectById.set(subject.id, subject);
  });

  const topicEntries = new Map<string, { topic: Topic; subject: Subject }>();

  data.subjects.forEach((subject, subjectIndex) => {
    subject.topics.forEach((topic) => {
      if (topicEntries.has(topic.id)) {
        ctx.addIssue({
          code: "custom",
          path: ["subjects"],
          message: `ID de tema duplicado: ${topic.id}`,
        });
        return;
      }
      topicEntries.set(topic.id, { topic, subject });
    });

    const subjectLinkUrls = new Set<string>();
    subject.links?.forEach((link, linkIndex) => {
      if (subjectLinkUrls.has(link.url)) {
        ctx.addIssue({
          code: "custom",
          path: ["subjects", subjectIndex, "links", linkIndex, "url"],
          message: `Enlace duplicado en la materia "${subject.id}": ${link.url}`,
        });
      }
      subjectLinkUrls.add(link.url);
    });
  });

  // Planes de estudio: IDs únicos.
  const studyPlanById = new Map<string, StudyPlan>();

  data.studyPlans.forEach((plan, index) => {
    if (studyPlanById.has(plan.id)) {
      ctx.addIssue({
        code: "custom",
        path: ["studyPlans", index, "id"],
        message: `ID de plan de estudio duplicado: ${plan.id}`,
      });
    }
    studyPlanById.set(plan.id, plan);
  });

  // Periodos: IDs, orden y plan de estudio únicos.
  const periodById = new Map<string, AcademicPeriod>();
  const periodOrders = new Map<number, string>();
  const usedStudyPlans = new Set<string>();

  data.periods.forEach((period, index) => {
    if (periodById.has(period.id)) {
      ctx.addIssue({
        code: "custom",
        path: ["periods", index, "id"],
        message: `ID de periodo duplicado: ${period.id}`,
      });
    }
    periodById.set(period.id, period);

    const existingId = periodOrders.get(period.order);
    if (existingId) {
      ctx.addIssue({
        code: "custom",
        path: ["periods", index, "order"],
        message: `Orden de periodo duplicado (${period.order}): ${existingId} y ${period.id}`,
      });
    } else {
      periodOrders.set(period.order, period.id);
    }

    if (period.category === "pregrado") {
      if (!period.studyPlanId) {
        ctx.addIssue({
          code: "custom",
          path: ["periods", index, "studyPlanId"],
          message: `El periodo de pregrado "${period.id}" debe declarar studyPlanId`,
        });
      } else if (!studyPlanById.has(period.studyPlanId)) {
        ctx.addIssue({
          code: "custom",
          path: ["periods", index, "studyPlanId"],
          message: `El plan de estudio "${period.studyPlanId}" no existe en el dataset`,
        });
      } else {
        usedStudyPlans.add(period.studyPlanId);
      }
    } else if (period.studyPlanId) {
      ctx.addIssue({
        code: "custom",
        path: ["periods", index, "studyPlanId"],
        message: `Solo los periodos de pregrado pueden declarar studyPlanId (${period.id})`,
      });
    }
  });

  data.studyPlans.forEach((plan, index) => {
    if (!usedStudyPlans.has(plan.id)) {
      ctx.addIssue({
        code: "custom",
        path: ["studyPlans", index, "id"],
        message: `El plan de estudio "${plan.id}" no tiene periodos asociados`,
      });
    }
  });

  // Registros académicos: referencias y duplicados (las notas 17-20 las valida el esquema).
  const recordIds = new Set<string>();

  data.academicRecords.forEach((record, index) => {
    if (recordIds.has(record.id)) {
      ctx.addIssue({
        code: "custom",
        path: ["academicRecords", index, "id"],
        message: `ID de registro académico duplicado: ${record.id}`,
      });
    }
    recordIds.add(record.id);

    if (!subjectById.has(record.subjectId)) {
      ctx.addIssue({
        code: "custom",
        path: ["academicRecords", index, "subjectId"],
        message: `La materia "${record.subjectId}" no existe en el dataset`,
      });
    }

    if (!periodById.has(record.periodId)) {
      ctx.addIssue({
        code: "custom",
        path: ["academicRecords", index, "periodId"],
        message: `El periodo "${record.periodId}" no existe en el dataset`,
      });
    }
  });

  const notebookIds = new Set<string>();

  data.notebooks.forEach((notebook, index) => {
    if (notebookIds.has(notebook.id)) {
      ctx.addIssue({
        code: "custom",
        path: ["notebooks", index, "id"],
        message: `ID de cuaderno duplicado: ${notebook.id}`,
      });
    }
    notebookIds.add(notebook.id);

    const linkedSubjects = new Set(notebook.subjectIds);

    notebook.subjectIds.forEach((subjectId, subjectIndex) => {
      if (!subjectById.has(subjectId)) {
        ctx.addIssue({
          code: "custom",
          path: ["notebooks", index, "subjectIds", subjectIndex],
          message: `La materia "${subjectId}" no existe en el dataset`,
        });
      }
    });

    notebook.topicIds.forEach((topicId, topicIndex) => {
      const entry = topicEntries.get(topicId);
      if (!entry) {
        ctx.addIssue({
          code: "custom",
          path: ["notebooks", index, "topicIds", topicIndex],
          message: `El tema "${topicId}" no existe en el dataset`,
        });
        return;
      }
      if (!linkedSubjects.has(entry.subject.id)) {
        ctx.addIssue({
          code: "custom",
          path: ["notebooks", index, "topicIds", topicIndex],
          message: `El tema "${topicId}" pertenece a "${entry.subject.name}", que no está vinculada al cuaderno`,
        });
      }
    });
  });

  const milestoneIds = new Set<string>();

  data.milestones.forEach((milestone, index) => {
    if (milestoneIds.has(milestone.id)) {
      ctx.addIssue({
        code: "custom",
        path: ["milestones", index, "id"],
        message: `ID de hito duplicado: ${milestone.id}`,
      });
    }
    milestoneIds.add(milestone.id);

    if (milestone.targetDate && !isValidIsoDate(milestone.targetDate)) {
      ctx.addIssue({
        code: "custom",
        path: ["milestones", index, "targetDate"],
        message: "La fecha objetivo no es una fecha de calendario válida",
      });
    }
    if (milestone.completedAt && !isValidIsoDate(milestone.completedAt)) {
      ctx.addIssue({
        code: "custom",
        path: ["milestones", index, "completedAt"],
        message: "La fecha de cumplimiento no es una fecha de calendario válida",
      });
    }
  });

  // Hitos por periodo: IDs únicos, periodo existente y fecha válida.
  const periodMilestoneIds = new Set<string>();

  data.periodMilestones.forEach((milestone, index) => {
    if (periodMilestoneIds.has(milestone.id)) {
      ctx.addIssue({
        code: "custom",
        path: ["periodMilestones", index, "id"],
        message: `ID de hito de periodo duplicado: ${milestone.id}`,
      });
    }
    periodMilestoneIds.add(milestone.id);

    if (!periodById.has(milestone.periodId)) {
      ctx.addIssue({
        code: "custom",
        path: ["periodMilestones", index, "periodId"],
        message: `El periodo "${milestone.periodId}" no existe en el dataset`,
      });
    }

    if (milestone.date && !isValidIsoDate(milestone.date)) {
      ctx.addIssue({
        code: "custom",
        path: ["periodMilestones", index, "date"],
        message: "La fecha del hito no es una fecha de calendario válida",
      });
    }
  });
});

export type RecapData = z.infer<typeof RecapDataSchema>;

function isValidIsoDate(value: string): boolean {
  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day) return false;
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

export function parseRecapData(input: unknown): RecapData {
  return RecapDataSchema.parse(input);
}

export function formatValidationError(error: z.ZodError): string[] {
  return error.issues.map((issue) => {
    const path = issue.path.length > 0 ? issue.path.join(".") : "(raíz)";
    return `${path}: ${issue.message}`;
  });
}
