import type { OfficialProgram, ProgramsData } from "./program";

export interface ProgramCoverageStats {
  total: number;
  /** Programas con contenido consultable en la app (ficha estructurada o extracto de PDF). */
  available: number;
  fichas: number;
  pdfs: number;
  /** PDF oficial localizado pero escaneado sin capa de texto (pendiente de OCR). */
  pendienteOcr: number;
  /** Materias de pregrado sin programa oficial localizado en Fase 1. */
  noLocalizado: number;
  /** Localizados en Fase 1 (disponibles o pendientes de OCR). */
  located: number;
  /** Localizados que aún no son consultables (solo OCR pendiente). */
  pending: number;
}

export function getProgramForSubject(
  data: ProgramsData,
  subjectId: string,
): OfficialProgram | undefined {
  return data.programs.find((program) => program.subjectId === subjectId);
}

export function getProgramCoverage(data: ProgramsData): ProgramCoverageStats {
  const stats: ProgramCoverageStats = {
    total: data.programs.length,
    available: 0,
    fichas: 0,
    pdfs: 0,
    pendienteOcr: 0,
    noLocalizado: 0,
    located: 0,
    pending: 0,
  };

  for (const program of data.programs) {
    if (program.status === "disponible") {
      stats.available += 1;
      stats.located += 1;
      if (program.kind === "ficha") stats.fichas += 1;
      if (program.kind === "pdf") stats.pdfs += 1;
    } else if (program.status === "pendiente_ocr") {
      stats.pendienteOcr += 1;
      stats.located += 1;
      stats.pending += 1;
    } else {
      stats.noLocalizado += 1;
      stats.pending += 1;
    }
  }

  return stats;
}
