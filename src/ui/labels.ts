import type {
  DigitizationStatus,
  Disposition,
  MilestoneStatus,
  MilestoneTrack,
  NotebookKind,
  NotebookMedium,
  PeriodCategory,
  PeriodType,
  SummaryStatus,
  TopicStatus,
} from "../domain/model";
import type { ProgramStatus } from "../domain/program";
import type { SubjectScope } from "../domain/selectors";

export type BadgeTone = "neutral" | "blue" | "green" | "amber" | "red" | "gold" | "ink";

export interface StatusMeta {
  label: string;
  tone: BadgeTone;
}

export const PERIOD_CATEGORY_META: Record<PeriodCategory, StatusMeta> = {
  pregrado: { label: "Pregrado", tone: "neutral" },
  extension: { label: "Extensión", tone: "gold" },
  en_progreso: { label: "En progreso", tone: "amber" },
};

export const PERIOD_TYPE_META: Record<PeriodType, StatusMeta> = {
  semestral: { label: "Semestral", tone: "neutral" },
  intensivo: { label: "Intensivo", tone: "amber" },
};

export const PERIOD_TAG_META: Record<string, StatusMeta> = {
  pandemia: { label: "Pandemia", tone: "ink" },
};

export function periodTagMeta(tag: string): StatusMeta {
  return PERIOD_TAG_META[tag] ?? { label: tag, tone: "neutral" };
}

export const SUBJECT_SCOPE_LABEL: Record<SubjectScope, string> = {
  pregrado: "Pregrado",
  extension: "Extensión",
};

export const PROGRAM_STATUS_META: Record<ProgramStatus, StatusMeta> = {
  disponible: { label: "Disponible", tone: "green" },
  pendiente_ocr: { label: "Pendiente de OCR", tone: "amber" },
  no_localizado: { label: "No localizado", tone: "neutral" },
};

export const TOPIC_STATUS_META: Record<TopicStatus, StatusMeta> = {
  pendiente: { label: "Pendiente", tone: "neutral" },
  en_proceso: { label: "En proceso", tone: "amber" },
  completado: { label: "Completado", tone: "green" },
};

export const DIGITIZATION_STATUS_META: Record<DigitizationStatus, StatusMeta> = {
  pendiente: { label: "Digitalización pendiente", tone: "neutral" },
  en_proceso: { label: "Digitalización parcial", tone: "amber" },
  digitalizado: { label: "Digitalizado", tone: "green" },
  no_aplica: { label: "No aplica digitalizar", tone: "blue" },
};

export const SUMMARY_STATUS_META: Record<SummaryStatus, StatusMeta> = {
  pendiente: { label: "Por resumir", tone: "neutral" },
  en_proceso: { label: "Resumiendo", tone: "amber" },
  resumido: { label: "Resumido", tone: "green" },
};

export const DISPOSITION_META: Record<Disposition, StatusMeta> = {
  activo: { label: "Activo", tone: "blue" },
  archivado: { label: "Archivado", tone: "neutral" },
  descartado: { label: "Descartado", tone: "red" },
};

export const MILESTONE_STATUS_META: Record<MilestoneStatus, StatusMeta> = {
  pendiente: { label: "Pendiente", tone: "neutral" },
  en_curso: { label: "En curso", tone: "amber" },
  cumplido: { label: "Cumplido", tone: "green" },
  bloqueado: { label: "Bloqueado", tone: "red" },
};

export const NOTEBOOK_KIND_LABEL: Record<NotebookKind, string> = {
  cuaderno: "Cuaderno",
  apunte: "Apunte",
  temario: "Temario",
  extracto: "Extracto",
  ejercicios: "Ejercicios",
  otro: "Otro material",
};

export const NOTEBOOK_MEDIUM_LABEL: Record<NotebookMedium, string> = {
  fisico: "Físico",
  digital: "Digital",
};

export interface TrackMeta {
  code: string;
  label: string;
  shortLabel: string;
  description: string;
}

export const TRACK_ORDER: MilestoneTrack[] = ["teg", "etapa_laboral", "proyectos"];

export const TRACK_META: Record<MilestoneTrack, TrackMeta> = {
  teg: {
    code: "01",
    label: "Trabajo Especial de Grado",
    shortLabel: "TEG",
    description: "Hitos del Trabajo Especial de Grado.",
  },
  etapa_laboral: {
    code: "02",
    label: "Etapa laboral",
    shortLabel: "Etapa laboral",
    description: "Hitos de la etapa laboral.",
  },
  proyectos: {
    code: "03",
    label: "Proyectos",
    shortLabel: "Proyectos",
    description: "Hitos de proyectos personales o profesionales.",
  },
};
