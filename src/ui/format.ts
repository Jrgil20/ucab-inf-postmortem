import type { ProgramCoverageStats } from "../domain/programSelectors";
import type { PeriodCounts } from "../domain/selectors";

export function countLabel(count: number, singular: string, plural: string): string {
  return `${count} ${count === 1 ? singular : plural}`;
}

/** Etiqueta corta y consistente de cobertura de programas oficiales. */
export function programCoverageLabel(coverage: ProgramCoverageStats): string {
  return `${coverage.available}/${coverage.total} programas oficiales consultables`;
}

/** Detalle de cobertura que suma el total: consultables + pendientes. */
export function programCoverageHint(coverage: ProgramCoverageStats): string {
  if (coverage.total === 0) return "Sin programas cargados";
  const base = `${coverage.fichas} fichas 202415 · ${coverage.pdfs} PDFs oficiales`;
  const pendingDetail = [
    coverage.pendienteOcr > 0 ? `${coverage.pendienteOcr} OCR` : null,
    coverage.noLocalizado > 0 ? `${coverage.noLocalizado} sin localizar` : null,
  ]
    .filter((part): part is string => part !== null)
    .join(" · ");
  if (coverage.pending === 0 || !pendingDetail) return base;
  return `${base} · ${coverage.pending} pendientes (${pendingDetail})`;
}

/** Resumen aditivo de periodos: los semestres de pandemia se cuentan aparte. */
export function periodCountsHint(counts: PeriodCounts): string {
  return [
    `${counts.semestrales} semestrales`,
    counts.pandemia > 0 ? `${counts.pandemia} de pandemia` : null,
    counts.intensivos > 0 ? `${counts.intensivos} intensivos` : null,
    counts.extension > 0 ? `${counts.extension} de extensión` : null,
    counts.enProgreso > 0 ? `${counts.enProgreso} en progreso` : null,
  ]
    .filter((part): part is string => part !== null)
    .join(" · ");
}

export function formatIsoDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  if (!year || !month || !day) return iso;
  const date = new Date(year, month - 1, day);
  return new Intl.DateTimeFormat("es-VE", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}
