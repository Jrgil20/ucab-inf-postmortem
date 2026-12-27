import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  BookOpen,
  ChevronDown,
  ExternalLink,
  FileCheck2,
  FileQuestion,
  FileText,
  Flag,
  FolderGit2,
  NotebookPen,
  ScanText,
  Search,
  X,
} from "lucide-react";
import { programsData } from "../../data/programs";
import { recapData } from "../../data/recap";
import type { AcademicPeriod } from "../../domain/model";
import {
  getProgramCoverage,
  getProgramForSubject,
} from "../../domain/programSelectors";
import {
  getPeriodMilestonesForPeriod,
  getOverviewStats,
  getRecordsByPeriod,
  getStudyPlanForPeriod,
  getStudyPlans,
  getSubjectWorkCounts,
  hasSubjectWork,
  isIntensivePeriod,
  isPandemicPeriod,
} from "../../domain/selectors";
import { countLabel, programCoverageLabel } from "../format";
import {
  PERIOD_CATEGORY_META,
  PERIOD_TYPE_META,
  periodTagMeta,
} from "../labels";
import { Badge } from "../components/Badge";
import { EmptyState } from "../components/EmptyState";
import { PageHeader } from "../components/PageHeader";

type PeriodFilter = "all" | "semestral" | "intensivo" | "pandemia" | "extension";

const PERIOD_FILTER_OPTIONS: { value: PeriodFilter; label: string }[] = [
  { value: "all", label: "Todos los periodos" },
  { value: "semestral", label: "Semestrales" },
  { value: "intensivo", label: "Intensivos" },
  { value: "pandemia", label: "Pandemia" },
  { value: "extension", label: "Extensión" },
];

function parsePeriodFilter(value: string | null): PeriodFilter {
  if (
    value === "semestral" ||
    value === "intensivo" ||
    value === "pandemia" ||
    value === "extension"
  ) {
    return value;
  }
  return "all";
}

function matchesPeriodFilter(period: AcademicPeriod, filter: PeriodFilter): boolean {
  switch (filter) {
    case "semestral":
      return (
        period.category === "pregrado" &&
        !isIntensivePeriod(period) &&
        !isPandemicPeriod(period)
      );
    case "intensivo":
      return isIntensivePeriod(period);
    case "pandemia":
      return isPandemicPeriod(period);
    case "extension":
      return period.category === "extension";
    default:
      return true;
  }
}

export function PeriodsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const stats = getOverviewStats(recapData);
  const allGroups = useMemo(() => getRecordsByPeriod(recapData), []);
  const coverage = getProgramCoverage(programsData);
  const plans = getStudyPlans(recapData);

  const query = searchParams.get("q") ?? "";
  const planFilter = searchParams.get("plan") ?? "all";
  const periodFilter = parsePeriodFilter(searchParams.get("period"));
  const [openPeriods, setOpenPeriods] = useState<Set<string>>(() => new Set());

  function updateFilterParam(key: "q" | "plan" | "period", value: string, fallback: string) {
    const next = new URLSearchParams(searchParams);
    if (value === fallback || value.trim() === "") next.delete(key);
    else next.set(key, value);
    setSearchParams(next, { replace: true });
  }

  const workBySubject = useMemo(
    () =>
      new Map(
        recapData.subjects.map((subject) => [
          subject.id,
          getSubjectWorkCounts(recapData, subject.id),
        ]),
      ),
    [],
  );

  const normalizedQuery = query.trim().toLocaleLowerCase("es");
  const hasActiveFilters =
    normalizedQuery !== "" || planFilter !== "all" || periodFilter !== "all";

  const groups = useMemo(() => {
    return allGroups
      .filter(({ period }) => {
        if (planFilter !== "all" && period.studyPlanId !== planFilter) return false;
        return matchesPeriodFilter(period, periodFilter);
      })
      .map(({ period, entries }) => {
        if (!normalizedQuery) return { period, entries };
        const periodMatches =
          (period.code ?? "").toLocaleLowerCase("es").includes(normalizedQuery) ||
          period.label.toLocaleLowerCase("es").includes(normalizedQuery);
        if (periodMatches) return { period, entries };
        return {
          period,
          entries: entries.filter(
            ({ subject }) =>
              subject.name.toLocaleLowerCase("es").includes(normalizedQuery) ||
              (subject.code ?? "").toLocaleLowerCase("es").includes(normalizedQuery),
          ),
        };
      })
      .filter((group) => group.entries.length > 0);
  }, [allGroups, normalizedQuery, planFilter, periodFilter]);

  const visibleEntries = useMemo(
    () => groups.reduce((total, group) => total + group.entries.length, 0),
    [groups],
  );

  function togglePeriod(periodId: string) {
    setOpenPeriods((current) => {
      const next = new Set(current);
      if (next.has(periodId)) next.delete(periodId);
      else next.add(periodId);
      return next;
    });
  }

  function expandAll() {
    setOpenPeriods(new Set(groups.map((group) => group.period.id)));
  }

  function collapseAll() {
    setOpenPeriods(new Set());
  }

  function resetFilters() {
    setSearchParams({}, { replace: true });
  }

  return (
    <div className="page">
      <PageHeader
        eyebrow="Periodos · Histórico académico UCAB"
        title="Periodos y histórico académico"
        description="Recorrido por Ingeniería Informática en el orden en que se cursó (histórico no oficial), con el aporte, programa oficial y proyectos o enlaces de cada materia. Filtra por plan o tipo de periodo y expande cada bloque para guiarte."
      >
        <div className="badge-row">
          <Badge tone="neutral">
            {countLabel(stats.pregradoSubjects, "materia de pregrado", "materias de pregrado")}
          </Badge>
          {stats.subjectProjects > 0 ? (
            <Badge tone="green">
              {countLabel(stats.subjectProjects, "proyecto de materia", "proyectos de materias")}
            </Badge>
          ) : null}
          {stats.extensionSubjects > 0 ? (
            <Badge tone="gold">
              {countLabel(stats.extensionSubjects, "curso de extensión", "cursos de extensión")}
            </Badge>
          ) : null}
          <Badge tone="blue">{programCoverageLabel(coverage)}</Badge>
        </div>
      </PageHeader>

      <div className="filters panel" role="search" aria-label="Filtrar periodos">
        <div className="filter filter--search">
          <label htmlFor="subjects-search">Buscar</label>
          <div className="search-input">
            <Search size={16} aria-hidden="true" />
            <input
              id="subjects-search"
              type="search"
              value={query}
              onChange={(event) => updateFilterParam("q", event.target.value, "")}
              placeholder="Materia, código o periodo…"
            />
          </div>
        </div>

        <div className="filter">
          <label htmlFor="subjects-plan">Plan de estudio</label>
          <select
            id="subjects-plan"
            value={planFilter}
            onChange={(event) => updateFilterParam("plan", event.target.value, "all")}
          >
            <option value="all">Todos los planes</option>
            {plans.map((plan) => (
              <option key={plan.id} value={plan.id}>
                {plan.shortLabel}
              </option>
            ))}
          </select>
        </div>

        <div className="filter">
          <label htmlFor="subjects-period">Periodo</label>
          <select
            id="subjects-period"
            value={periodFilter}
            onChange={(event) =>
              updateFilterParam("period", event.target.value as PeriodFilter, "all")
            }
          >
            {PERIOD_FILTER_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {hasActiveFilters ? (
          <button type="button" className="btn btn--ghost filter-reset" onClick={resetFilters}>
            <X size={15} aria-hidden="true" /> Limpiar
          </button>
        ) : null}
      </div>

      <div className="subjects-results">
        <p className="results-count" role="status">
          {countLabel(visibleEntries, "materia", "materias")} en{" "}
          {countLabel(groups.length, "periodo", "periodos")}
        </p>
        {!hasActiveFilters ? (
          <div className="subjects-results__actions">
            <button type="button" className="btn btn--ghost btn--compact" onClick={expandAll}>
              Expandir todos
            </button>
            <button type="button" className="btn btn--ghost btn--compact" onClick={collapseAll}>
              Colapsar todos
            </button>
          </div>
        ) : null}
      </div>

      {groups.length === 0 ? (
        <div className="panel">
          <EmptyState icon={Search} title="Ninguna materia coincide con los filtros">
            <p>Prueba con otro término o limpia los filtros para ver todo el histórico.</p>
            <button type="button" className="btn btn--ghost" onClick={resetFilters}>
              <X size={15} aria-hidden="true" /> Limpiar filtros
            </button>
          </EmptyState>
        </div>
      ) : (
        <div className="period-list">
          {groups.map(({ period, entries }) => {
            const category = PERIOD_CATEGORY_META[period.category];
            const plan = getStudyPlanForPeriod(recapData, period);
            const milestones = getPeriodMilestonesForPeriod(recapData, period.id);
            const intensive = isIntensivePeriod(period);
            const typeMeta = PERIOD_TYPE_META.intensivo;
            const periodClass = [
              "period",
              "panel",
              period.category === "extension" ? "period--extension" : "",
              intensive ? "period--intensive" : "",
            ]
              .filter(Boolean)
              .join(" ");
            const isOpen = hasActiveFilters || openPeriods.has(period.id);
            const bodyId = `period-body-${period.id}`;
            return (
              <section
                key={period.id}
                className={periodClass}
                aria-labelledby={`period-${period.id}`}
              >
                <div className="period__head">
                  <div className="period__title-wrap">
                    <span className="period__order" aria-hidden="true">
                      {String(period.order).padStart(2, "0")}
                    </span>
                    <div>
                      <h2 id={`period-${period.id}`} className="period__label">
                        {period.code ? (
                          <span className="period__code">{period.code}</span>
                        ) : null}
                        <span>{period.label}</span>
                      </h2>
                      <p className="period__meta">
                        {countLabel(entries.length, "registro", "registros")}
                        {plan ? (
                          <>
                            {" · "}
                            <Link to={`/planes?plan=${plan.id}`} className="period__plan">
                              {plan.shortLabel}
                            </Link>
                          </>
                        ) : null}
                        {milestones.length > 0
                          ? ` · ${countLabel(milestones.length, "hito", "hitos")}`
                          : null}
                      </p>
                    </div>
                  </div>
                  <div className="period__actions">
                    <div className="badge-row">
                      {intensive ? (
                        <Badge tone={typeMeta.tone}>{typeMeta.label}</Badge>
                      ) : (
                        <Badge tone={category.tone}>{category.label}</Badge>
                      )}
                      {(period.tags ?? []).map((tag) => {
                        const tagMeta = periodTagMeta(tag);
                        return (
                          <Badge key={tag} tone={tagMeta.tone}>
                            {tagMeta.label}
                          </Badge>
                        );
                      })}
                    </div>
                    {!hasActiveFilters ? (
                      <button
                        type="button"
                        className="period__toggle"
                        aria-expanded={isOpen}
                        aria-controls={bodyId}
                        onClick={() => togglePeriod(period.id)}
                      >
                        <ChevronDown
                          size={15}
                          aria-hidden="true"
                          className={`period__toggle-icon${isOpen ? " is-open" : ""}`}
                        />
                        {isOpen
                          ? "Ocultar"
                          : `Ver ${countLabel(entries.length, "materia", "materias")}`}
                      </button>
                    ) : null}
                  </div>
                </div>

                {milestones.length > 0 ? (
                  <ul
                    className="period-milestones"
                    aria-label={`Hitos del periodo ${period.label}`}
                  >
                    {milestones.map((milestone) => (
                      <li key={milestone.id} className="period-milestone">
                        <span className="period-milestone__icon" aria-hidden="true">
                          <Flag size={14} />
                        </span>
                        <div className="period-milestone__body">
                          <p className="period-milestone__title">
                            <span>{milestone.title}</span>
                            {milestone.dateLabel ? (
                              <span className="period-milestone__date">
                                {milestone.dateLabel}
                              </span>
                            ) : null}
                          </p>
                          {milestone.description ? (
                            <p className="period-milestone__description">
                              {milestone.description}
                            </p>
                          ) : null}
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : null}

                <div id={bodyId} className="period__body" hidden={!isOpen}>
                  <div className="table-scroll record-table-wrap">
                    <table className="record-table">
                      <thead>
                        <tr>
                          <th scope="col">Materia</th>
                          <th scope="col">Aporte</th>
                          <th scope="col">Programa</th>
                          <th scope="col">Análisis</th>
                        </tr>
                      </thead>
                      <tbody>
                        {entries.map(({ record, subject }) => {
                          const program = getProgramForSubject(programsData, subject.id);
                          const work = workBySubject.get(subject.id);
                          const hasRecap = work !== undefined && hasSubjectWork(work);
                          const otherLinks = work ? work.links - work.projectLinks : 0;
                          const submeta = [
                            subject.code ?? "Sin código",
                            record.grade !== undefined ? `Nota ${record.grade}` : null,
                            countLabel(record.credits, "crédito", "créditos"),
                          ]
                            .filter((part): part is string => part !== null)
                            .join(" · ");
                          return (
                            <tr key={record.id}>
                              <td className="record-subject">
                                <Link to={`/materias/${subject.id}`}>{subject.name}</Link>
                                <span className="record-submeta">{submeta}</span>
                              </td>
                              <td className="record-contribution">
                                {subject.contribution ?? <span className="row-empty">—</span>}
                              </td>
                              <td className="record-program">
                                {program ? (
                                  program.status === "disponible" ? (
                                    <span className="row-flag">
                                      {program.kind === "ficha" ? (
                                        <FileCheck2 size={13} aria-hidden="true" />
                                      ) : (
                                        <FileText size={13} aria-hidden="true" />
                                      )}
                                      {program.kind === "ficha"
                                        ? "Ficha oficial"
                                        : "PDF oficial"}
                                    </span>
                                  ) : program.status === "pendiente_ocr" ? (
                                    <span className="row-flag row-flag--warning">
                                      <ScanText size={13} aria-hidden="true" />
                                      OCR pendiente
                                    </span>
                                  ) : (
                                    <span className="row-flag row-flag--muted">
                                      <FileQuestion size={13} aria-hidden="true" />
                                      No localizado
                                    </span>
                                  )
                                ) : (
                                  <span className="row-empty">—</span>
                                )}
                              </td>
                              <td className="record-recap">
                                {hasRecap && work ? (
                                  <span className="row-flags">
                                    {work.notebooks > 0 ? (
                                      <span className="row-flag">
                                        <NotebookPen size={13} aria-hidden="true" />
                                        {countLabel(work.notebooks, "material", "materiales")}
                                      </span>
                                    ) : null}
                                    {work.projectLinks > 0 ? (
                                      <span className="row-flag row-flag--project">
                                        <FolderGit2 size={13} aria-hidden="true" />
                                        {work.projectLinks === 1
                                          ? "Proyecto de la materia"
                                          : countLabel(
                                              work.projectLinks,
                                              "proyecto de la materia",
                                              "proyectos de la materia",
                                            )}
                                      </span>
                                    ) : null}
                                    {otherLinks > 0 ? (
                                      <span className="row-flag">
                                        <ExternalLink size={13} aria-hidden="true" />
                                        {countLabel(otherLinks, "enlace", "enlaces")}
                                      </span>
                                    ) : null}
                                    {work.topics > 0 ? (
                                      <span className="row-flag">
                                        <BookOpen size={13} aria-hidden="true" />
                                        {countLabel(work.topics, "tema", "temas")}
                                      </span>
                                    ) : null}
                                  </span>
                                ) : (
                                  <span className="row-empty">—</span>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
