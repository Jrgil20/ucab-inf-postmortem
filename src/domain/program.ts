import { z } from "zod";
import { SubjectIdSchema } from "./model";

// ---------- Enums ----------

export const ProgramStatusSchema = z.enum([
  "disponible",
  "pendiente_ocr",
  "no_localizado",
]);
export type ProgramStatus = z.infer<typeof ProgramStatusSchema>;

export const ProgramKindSchema = z.enum(["ficha", "pdf"]);
export type ProgramKind = z.infer<typeof ProgramKindSchema>;

// ---------- Unidades temáticas ----------

export interface ProgramUnitItem {
  text: string;
  children?: ProgramUnitItem[];
}

export const ProgramUnitItemSchema: z.ZodType<ProgramUnitItem> = z.lazy(() =>
  z.object({
    text: z.string().min(1, "El item de la unidad no puede estar vacío"),
    children: z
      .array(ProgramUnitItemSchema)
      .min(1, "Los subitems deben tener al menos un elemento")
      .optional(),
  }),
);

export const ProgramUnitSchema = z.object({
  title: z.string().min(1, "La unidad temática necesita un título"),
  items: z.array(ProgramUnitItemSchema).min(1, "La unidad temática necesita items"),
});
export type ProgramUnit = z.infer<typeof ProgramUnitSchema>;

// ---------- Metadatos de la ficha ----------

export const ProgramHoursSchema = z.object({
  theory: z.number().int().min(0).nullable(),
  practice: z.number().int().min(0).nullable(),
  lab: z.number().int().min(0).nullable(),
  independent: z.number().int().min(0).nullable(),
});
export type ProgramHours = z.infer<typeof ProgramHoursSchema>;

export const ProgramContentRefSchema = z.object({
  format: z.literal("markdown"),
  ref: z.string().min(1, "La referencia de contenido no puede estar vacía"),
});
export type ProgramContentRef = z.infer<typeof ProgramContentRefSchema>;

export const ProgramSourceLinkSchema = z.object({
  label: z.string().min(1, "El enlace necesita una etiqueta"),
  url: z
    .string()
    .regex(/^https?:\/\/\S+$/i, "La URL debe iniciar con http:// o https://"),
  note: z.string().min(1).optional(),
});
export type ProgramSourceLink = z.infer<typeof ProgramSourceLinkSchema>;

const httpsUrl = z
  .string()
  .regex(/^https:\/\/\S+$/i, "La URL oficial debe iniciar con https://");

// ---------- Programa oficial por materia ----------

export const OfficialProgramSchema = z.object({
  subjectId: SubjectIdSchema,
  status: ProgramStatusSchema,
  kind: ProgramKindSchema.optional(),
  plan: z.string().min(1),
  title: z.string().min(1),
  /** Código del curso según la ficha oficial (puede diferir del código del histórico). */
  officialCourse: z.string().min(1).optional(),
  officialCredits: z.number().int().min(0).optional(),
  vigencia: z.string().min(1).optional(),
  sourceFormat: z.string().min(1).optional(),
  officialUrl: httpsUrl.optional(),
  pageCount: z.number().int().positive().optional(),
  summary: z.string().min(1).optional(),
  units: z.array(ProgramUnitSchema).min(1).optional(),
  references: z.array(z.string().min(1)).min(1).optional(),
  hours: ProgramHoursSchema.optional(),
  prerequisites: z.string().min(1).optional(),
  learningStrategies: z.array(z.string().min(1)).min(1).optional(),
  evaluationStrategies: z.array(z.string().min(1)).min(1).optional(),
  /** Extracto Markdown de los PDFs del plan anterior. */
  contentRef: ProgramContentRefSchema.optional(),
  notes: z.array(z.string().min(1)).min(1).optional(),
  relatedSources: z.array(ProgramSourceLinkSchema).min(1).optional(),
});
export type OfficialProgram = z.infer<typeof OfficialProgramSchema>;

// ---------- Contenedor raíz e invariantes ----------

const baseProgramsDataSchema = z.object({
  schemaVersion: z.literal(1),
  generatedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Fecha inválida: usa YYYY-MM-DD"),
  sources: z.object({
    index: z.string().min(1),
    fichas: z.string().min(1),
    pdfs: z.string().min(1),
    note: z.string().min(1),
  }),
  programs: z.array(OfficialProgramSchema),
});

export const ProgramsDataSchema = baseProgramsDataSchema.superRefine((data, ctx) => {
  const seen = new Set<string>();

  data.programs.forEach((program, index) => {
    if (seen.has(program.subjectId)) {
      ctx.addIssue({
        code: "custom",
        path: ["programs", index, "subjectId"],
        message: `Programa duplicado para la materia: ${program.subjectId}`,
      });
    }
    seen.add(program.subjectId);

    const path = ["programs", index];
    const issue = (field: string, message: string) =>
      ctx.addIssue({
        code: "custom",
        path: field ? [...path, field] : path,
        message: `${program.subjectId}: ${message}`,
      });

    if (program.status === "disponible") {
      if (!program.kind) issue("kind", "un programa disponible necesita tipo de fuente");
      if (!program.officialUrl) issue("officialUrl", "un programa disponible necesita URL oficial");
      if (program.kind === "ficha") {
        if (!program.summary) issue("summary", "la ficha oficial necesita resumen");
        if (!program.units) issue("units", "la ficha oficial necesita unidades temáticas");
        if (program.contentRef) {
          issue("contentRef", "una ficha no debe declarar extracto Markdown");
        }
      }
      if (program.kind === "pdf") {
        if (!program.pageCount) issue("pageCount", "el programa PDF necesita número de páginas");
        if (!program.contentRef) {
          issue("contentRef", "un PDF disponible necesita extracto Markdown");
        }
        if (program.units) issue("units", "un programa PDF no debe declarar unidades estructuradas");
      }
    }

    if (program.status === "pendiente_ocr") {
      if (program.kind !== "pdf") issue("kind", "pendiente_ocr solo aplica a PDFs");
      if (!program.officialUrl) issue("officialUrl", "el PDF pendiente de OCR necesita URL oficial");
      if (program.contentRef) issue("contentRef", "un PDF pendiente de OCR no debe tener extracto");
    }

    if (program.status === "no_localizado") {
      if (
        program.kind ||
        program.officialUrl ||
        program.contentRef ||
        program.units ||
        program.summary ||
        program.hours ||
        program.pageCount
      ) {
        issue("", "un programa no localizado no debe declarar fuente ni contenido");
      }
    }
  });
});

export type ProgramsData = z.infer<typeof ProgramsDataSchema>;

export function parseProgramsData(input: unknown): ProgramsData {
  return ProgramsDataSchema.parse(input);
}
