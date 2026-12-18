import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, BookOpen, NotebookPen, Search, X } from "lucide-react";
import { recapData } from "../../data/recap";
import type { Notebook, Subject } from "../../domain/model";
import {
  filterGithubLinks,
  filterRegisteredMaterial,
  type MaterialFilter,
} from "../../domain/material";
import {
  getSubject,
  getSubjectsWithLinks,
  splitSubjectLinks,
} from "../../domain/selectors";
import { countLabel } from "../format";
import {
  DIGITIZATION_STATUS_META,
  DISPOSITION_META,
  NOTEBOOK_KIND_LABEL,
  NOTEBOOK_MEDIUM_LABEL,
  SUMMARY_STATUS_META,
} from "../labels";
import { Badge } from "../components/Badge";
import { EmptyState } from "../components/EmptyState";
import { ExternalLinkList } from "../components/ExternalLinkList";
import { PageHeader } from "../components/PageHeader";

type MaterialTab = "registrado" | "github";

const MATERIAL_FILTER_OPTIONS: { value: MaterialFilter; label: string }[] = [
  { value: "todos", label: "Todos" },
  { value: "digitalizacion-pendiente", label: "Digitalización pendiente" },
  { value: "por-resumir", label: "Por resumir" },
  { value: "resumido", label: "Resumidos" },
  { value: "archivado", label: "Archivados" },
  { value: "descartado", label: "Descartados" },
];

export function NotebooksPage() {
  const [tab, setTab] = useState<MaterialTab>("registrado");
  const [query, setQuery] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("all");
  const [materialFilter, setMaterialFilter] = useState<MaterialFilter>("todos");

  const subjectsWithLinks = useMemo(() => getSubjectsWithLinks(recapData), []);
  const githubLinksCount = useMemo(
    () => subjectsWithLinks.reduce((total, entry) => total + entry.links.length, 0),
    [subjectsWithLinks],
  );

  const materialSubjects = useMemo(() => {
    const ids = new Set<string>();
    for (const notebook of recapData.notebooks) {
      for (const subjectId of notebook.subjectIds) ids.add(subjectId);
    }
    return recapData.subjects.filter((subject) => ids.has(subject.id));
  }, []);

  const githubSubjectOptions = useMemo(
    () => subjectsWithLinks.map((entry) => entry.subject),
    [subjectsWithLinks],
  );

  const filteredMaterial = useMemo(
    () =>
      filterRegisteredMaterial(recapData, {
        query,
        subjectId: subjectFilter,
        materialFilter,
      }),
    [query, subjectFilter, materialFilter],
  );

  const filteredGithub = useMemo(
    () => filterGithubLinks(recapData, { query, subjectId: subjectFilter }),
    [query, subjectFilter],
  );

  const filteredGithubLinks = useMemo(
    () => filteredGithub.reduce((total, entry) => total + entry.links.length, 0),
    [filteredGithub],
  );

  const hasActiveFilters =
    query.trim() !== "" ||
    subjectFilter !== "all" ||
    (tab === "registrado" && materialFilter !== "todos");

  function switchTab(next: MaterialTab) {
    setTab(next);
    setSubjectFilter("all");
  }

  function resetFilters() {
    setQuery("");
    setSubjectFilter("all");
    setMaterialFilter("todos");
  }

  const subjectOptions = tab === "registrado" ? materialSubjects : githubSubjectOptions;

  return (
    <div className="page">
      <PageHeader
        eyebrow="Análisis · Material y enlaces"
        title="Material de estudio"
        description="Material de estudio registrado (cuadernos, temarios, extractos, ejercicios o apuntes) y repositorios de GitHub vinculados a cada materia. Cada ficha reúne materia, temas clave, estado de digitalización/transcripción y resumen; el contenido de los enlaces externos no se copia a la app."
      />

      <div className="tabs" role="tablist" aria-label="Secciones de material">
        <button
          type="button"
          role="tab"
          id="tab-registrado"
          aria-selected={tab === "registrado"}
          aria-controls="panel-registrado"
          className={`tab${tab === "registrado" ? " is-active" : ""}`}
          onClick={() => switchTab("registrado")}
        >
          <NotebookPen size={16} aria-hidden="true" />
          Material registrado
          <span className="tab__count">{recapData.notebooks.length}</span>
        </button>
        <button
          type="button"
          role="tab"
          id="tab-github"
          aria-selected={tab === "github"}
          aria-controls="panel-github"
          className={`tab${tab === "github" ? " is-active" : ""}`}
          onClick={() => switchTab("github")}
        >
          Enlaces de GitHub
          <span className="tab__count">
            {countLabel(subjectsWithLinks.length, "materia", "materias")} ·{" "}
            {countLabel(githubLinksCount, "enlace", "enlaces")}
          </span>
        </button>
      </div>

      <div
        className={`filters panel${tab === "github" ? " filters--two" : ""}`}
        role="search"
        aria-label="Filtrar material"
      >
        <div className="filter filter--search">
          <label htmlFor="material-search">Buscar</label>
          <div className="search-input">
            <Search size={16} aria-hidden="true" />
            <input
              id="material-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={
                tab === "registrado"
                  ? "Título, tema, docente…"
                  : "Materia, repositorio, etiqueta…"
              }
            />
          </div>
        </div>

        <div className="filter">
          <label htmlFor="material-subject">Materia</label>
          <select
            id="material-subject"
            value={subjectFilter}
            onChange={(event) => setSubjectFilter(event.target.value)}
          >
            <option value="all">Todas las materias</option>
            {subjectOptions.map((subject) => (
              <option key={subject.id} value={subject.id}>
                {subject.name}
              </option>
            ))}
          </select>
        </div>

        {tab === "registrado" ? (
          <div className="filter">
            <label htmlFor="material-status">Estado de análisis</label>
            <select
              id="material-status"
              value={materialFilter}
              onChange={(event) => setMaterialFilter(event.target.value as MaterialFilter)}
            >
              {MATERIAL_FILTER_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        ) : null}

        {hasActiveFilters ? (
          <button type="button" className="btn btn--ghost filter-reset" onClick={resetFilters}>
            <X size={15} aria-hidden="true" /> Limpiar
          </button>
        ) : null}
      </div>

      <p className="results-count" role="status">
        {tab === "registrado"
          ? countLabel(filteredMaterial.length, "material encontrado", "materiales encontrados")
          : `${countLabel(filteredGithub.length, "materia", "materias")} · ${countLabel(
              filteredGithubLinks,
              "enlace",
              "enlaces",
            )}`}
      </p>

      {tab === "registrado" ? (
        <div
          id="panel-registrado"
          role="tabpanel"
          aria-labelledby="tab-registrado"
          className="material-panel"
        >
          {filteredMaterial.length === 0 ? (
            <div className="panel">
              <EmptyState
                icon={Search}
                title={
                  recapData.notebooks.length === 0
                    ? "Aún no hay material registrado"
                    : "Ningún material coincide con los filtros"
                }
              >
                <p>
                  {recapData.notebooks.length === 0
                    ? "Cuando se registre un cuaderno, temario, extracto o ejercicios, aparecerá aquí."
                    : "Prueba con otro término o limpia los filtros para ver todo el registro."}
                </p>
                {hasActiveFilters ? (
                  <button type="button" className="btn btn--ghost" onClick={resetFilters}>
                    <X size={15} aria-hidden="true" /> Limpiar filtros
                  </button>
                ) : null}
              </EmptyState>
            </div>
          ) : (
            <div className="notebook-stack">
              {filteredMaterial.map((notebook) => (
                <NotebookRow
                  key={notebook.id}
                  notebook={notebook}
                  subjects={notebook.subjectIds
                    .map((id) => getSubject(recapData, id))
                    .filter((subject): subject is Subject => subject !== undefined)}
                />
              ))}
            </div>
          )}
        </div>
      ) : (
        <section
          id="panel-github"
          role="tabpanel"
          aria-labelledby="tab-github"
          className="material-links"
        >
          <div className="section-head">
            <div>
              <p className="eyebrow">GitHub · Enlaces externos</p>
              <h2>Repositorios y material en GitHub</h2>
            </div>
            <span className="section-count">
              {countLabel(filteredGithub.length, "materia", "materias")}
            </span>
          </div>
          <p className="panel-note material-links__note">
            Repositorios y carpetas del vault de GitHub vinculados a cada materia. Los
            enlaces abren GitHub; el contenido no se copia a esta app.
          </p>
          {filteredGithub.length === 0 ? (
            <div className="panel">
              <EmptyState
                icon={Search}
                title={
                  subjectsWithLinks.length === 0
                    ? "Aún no hay enlaces de GitHub vinculados"
                    : "Ninguna materia o enlace coincide con los filtros"
                }
              >
                <p>
                  {subjectsWithLinks.length === 0
                    ? "Cuando se vinculen repositorios a las materias, aparecerán aquí."
                    : "Prueba con otro término o limpia los filtros para ver todos los enlaces."}
                </p>
                {hasActiveFilters ? (
                  <button type="button" className="btn btn--ghost" onClick={resetFilters}>
                    <X size={15} aria-hidden="true" /> Limpiar filtros
                  </button>
                ) : null}
              </EmptyState>
            </div>
          ) : (
            <div className="github-grid">
              {filteredGithub.map(({ subject, links }) => {
                const { projects, others } = splitSubjectLinks(links);
                return (
                  <article key={subject.id} className="panel github-card">
                    <div className="github-card__head">
                      <h3>
                        <Link
                          to={`/materias/${subject.id}`}
                          className="text-link text-link--inline"
                        >
                          {subject.name}
                        </Link>
                      </h3>
                      {subject.code ? (
                        <span className="github-card__code">{subject.code}</span>
                      ) : null}
                    </div>
                    {projects.length > 0 ? (
                      <div className="github-card__group">
                        <p className="subject-links__label">Proyecto de la materia</p>
                        <ExternalLinkList
                          links={projects}
                          className="link-list link-list--external"
                        />
                      </div>
                    ) : null}
                    {others.length > 0 ? (
                      <div className="github-card__group">
                        <p className="subject-links__label">
                          {projects.length > 0
                            ? "Otros enlaces"
                            : "Repositorios y enlaces externos"}
                        </p>
                        <ExternalLinkList
                          links={others}
                          className="link-list link-list--external"
                        />
                      </div>
                    ) : null}
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}
    </div>
  );
}

function NotebookRow({
  notebook,
  subjects,
}: {
  notebook: Notebook;
  subjects: Subject[];
}) {
  const digitization = DIGITIZATION_STATUS_META[notebook.digitizationStatus];
  const summary = SUMMARY_STATUS_META[notebook.summaryStatus];
  const disposition = DISPOSITION_META[notebook.disposition];

  return (
    <article className="notebook-card card">
      <div className="notebook-card__body">
        <p className="card-eyebrow">
          {NOTEBOOK_KIND_LABEL[notebook.kind]} · {NOTEBOOK_MEDIUM_LABEL[notebook.medium]}
          {notebook.year ? ` · ${notebook.year}` : ""}
        </p>
        <h2 className="notebook-card__title">
          <Link to={`/material/${notebook.id}`}>{notebook.title}</Link>
        </h2>
        <p className="notebook-card__summary">
          {notebook.summary ?? "Sin resumen personal todavía."}
        </p>
        <div className="badge-row">
          {subjects.length > 0 ? (
            subjects.map((subject) => (
              <Link
                key={subject.id}
                to={`/materias/${subject.id}`}
                className="chip-link"
              >
                <BookOpen size={13} aria-hidden="true" /> {subject.name}
              </Link>
            ))
          ) : (
            <Badge tone="neutral">Sin clasificar</Badge>
          )}
          <Badge tone={digitization.tone}>{digitization.label}</Badge>
          <Badge tone={summary.tone}>{summary.label}</Badge>
          {notebook.disposition !== "activo" ? (
            <Badge tone={disposition.tone}>{disposition.label}</Badge>
          ) : null}
        </div>
      </div>

      <div className="notebook-card__aside">
        <dl className="notebook-card__facts">
          <div>
            <dt>Temas</dt>
            <dd>{notebook.topicIds.length}</dd>
          </div>
          <div>
            <dt>Periodo</dt>
            <dd>{notebook.period ?? "—"}</dd>
          </div>
        </dl>
        <Link to={`/material/${notebook.id}`} className="card-link">
          Abrir material <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
