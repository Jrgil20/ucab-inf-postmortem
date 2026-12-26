import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  BookOpen,
  ExternalLink,
  FolderOpen,
  HardDrive,
  Lock,
  NotebookPen,
  Search,
  X,
} from "lucide-react";
import {
  DRIVE_ACCESS_NOTE,
  DRIVE_KIND_LABEL,
  allDriveItems,
  driveLooseFiles,
  driveOtherLooseFiles,
  driveRootItems,
  driveSemesterFolders,
  driveSubjectFolders,
  getDriveSubjectIds,
  type DriveItem,
} from "../../data/drive";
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

type MaterialTab = "github" | "drive" | "registrado";

const MATERIAL_FILTER_OPTIONS: { value: MaterialFilter; label: string }[] = [
  { value: "todos", label: "Todos" },
  { value: "digitalizacion-pendiente", label: "Digitalización pendiente" },
  { value: "por-resumir", label: "Por resumir" },
  { value: "resumido", label: "Resumidos" },
  { value: "archivado", label: "Archivados" },
  { value: "descartado", label: "Descartados" },
];

function matchesDriveQuery(
  item: DriveItem,
  query: string,
  subjectId: string,
): boolean {
  if (subjectId !== "all" && item.subjectId !== subjectId) {
    return false;
  }
  if (!query) return true;
  const subjectName = item.subjectId ? (getSubject(recapData, item.subjectId)?.name ?? "") : "";
  const haystack = [
    item.label,
    DRIVE_KIND_LABEL[item.kind],
    item.parent ?? "",
    item.updated ?? "",
    item.note ?? "",
    subjectName,
  ]
    .join(" ")
    .toLocaleLowerCase("es");
  return haystack.includes(query);
}

export function NotebooksPage() {
  const [tab, setTab] = useState<MaterialTab>("github");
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

  const driveSubjectOptions = useMemo(() => {
    const ids = new Set(getDriveSubjectIds());
    return recapData.subjects
      .filter((subject) => ids.has(subject.id))
      .sort((a, b) => a.name.localeCompare(b.name, "es"));
  }, []);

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

  const normalizedDriveQuery = query.trim().toLocaleLowerCase("es");
  const filteredDriveRoot = useMemo(
    () =>
      driveRootItems.filter((item) =>
        matchesDriveQuery(item, normalizedDriveQuery, subjectFilter),
      ),
    [normalizedDriveQuery, subjectFilter],
  );
  const filteredDriveSemesters = useMemo(
    () =>
      driveSemesterFolders.filter((item) =>
        matchesDriveQuery(item, normalizedDriveQuery, subjectFilter),
      ),
    [normalizedDriveQuery, subjectFilter],
  );
  const filteredDriveSubjects = useMemo(
    () =>
      driveSubjectFolders.filter((item) =>
        matchesDriveQuery(item, normalizedDriveQuery, subjectFilter),
      ),
    [normalizedDriveQuery, subjectFilter],
  );
  const filteredDriveLoose = useMemo(
    () =>
      driveLooseFiles.filter((item) =>
        matchesDriveQuery(item, normalizedDriveQuery, subjectFilter),
      ),
    [normalizedDriveQuery, subjectFilter],
  );
  const filteredDriveOtherLoose = useMemo(
    () =>
      driveOtherLooseFiles.filter((item) =>
        matchesDriveQuery(item, normalizedDriveQuery, subjectFilter),
      ),
    [normalizedDriveQuery, subjectFilter],
  );
  const filteredDriveCount =
    filteredDriveRoot.length +
    filteredDriveSemesters.length +
    filteredDriveSubjects.length +
    filteredDriveLoose.length +
    filteredDriveOtherLoose.length;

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

  const subjectOptions =
    tab === "registrado"
      ? materialSubjects
      : tab === "drive"
        ? driveSubjectOptions
        : githubSubjectOptions;

  return (
    <div className="page">
      <PageHeader
        eyebrow="Análisis · Material y enlaces"
        title="Material de estudio"
        description="Repositorios de GitHub, carpetas y archivos de Google Drive (acceso con correo académico UCAB) y material de estudio registrado (cuadernos, temarios, extractos, ejercicios o apuntes). El contenido de los enlaces externos no se copia a la app."
      />

      <div className="tabs" role="tablist" aria-label="Secciones de material">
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
        <button
          type="button"
          role="tab"
          id="tab-drive"
          aria-selected={tab === "drive"}
          aria-controls="panel-drive"
          className={`tab${tab === "drive" ? " is-active" : ""}`}
          onClick={() => switchTab("drive")}
        >
          <HardDrive size={16} aria-hidden="true" />
          Google Drive
          <span className="tab__count">
            {countLabel(allDriveItems.length, "elemento", "elementos")}
          </span>
        </button>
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
      </div>

      <div
        className={`filters panel${tab !== "registrado" ? " filters--two" : ""}`}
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
                  : tab === "drive"
                    ? "Carpeta, archivo, materia o tipo…"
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
          : tab === "drive"
            ? countLabel(filteredDriveCount, "elemento en Google Drive", "elementos en Google Drive")
            : `${countLabel(filteredGithub.length, "materia", "materias")} · ${countLabel(
                filteredGithubLinks,
                "enlace",
                "enlaces",
              )}`}
      </p>

      {tab === "drive" ? (
        <section
          id="panel-drive"
          role="tabpanel"
          aria-labelledby="tab-drive"
          className="material-links"
        >
          <div className="panel drive-notice" role="note">
            <Lock size={17} aria-hidden="true" />
            <div>
              <strong>Acceso restringido con correo académico</strong>
              <p>{DRIVE_ACCESS_NOTE}</p>
            </div>
          </div>

          {filteredDriveCount === 0 ? (
            <div className="panel">
              <EmptyState icon={Search} title="Ningún elemento de Drive coincide con los filtros">
                <p>Prueba con otro término o limpia los filtros para ver toda la estructura.</p>
                {hasActiveFilters ? (
                  <button type="button" className="btn btn--ghost" onClick={resetFilters}>
                    <X size={15} aria-hidden="true" /> Limpiar filtros
                  </button>
                ) : null}
              </EmptyState>
            </div>
          ) : (
            <div className="drive-sections">
              {filteredDriveRoot.length > 0 ? (
                <section className="panel drive-section">
                  <div className="section-head section-head--compact">
                    <div>
                      <p className="eyebrow">Google Drive · Estructura principal</p>
                      <h2>Raíz de Ucab</h2>
                    </div>
                    <span className="section-count">{filteredDriveRoot.length}</span>
                  </div>
                  <DriveItemList items={filteredDriveRoot} />
                </section>
              ) : null}

              {filteredDriveSubjects.length > 0 ? (
                <section className="panel drive-section">
                  <div className="section-head section-head--compact">
                    <div>
                      <p className="eyebrow">Ing.informáticaPN8/</p>
                      <h2>Carpetas por materia</h2>
                    </div>
                    <span className="section-count">{filteredDriveSubjects.length}</span>
                  </div>
                  <DriveItemList items={filteredDriveSubjects} showSubject />
                </section>
              ) : null}

              {filteredDriveSemesters.length > 0 ? (
                <section className="panel drive-section">
                  <div className="section-head section-head--compact">
                    <div>
                      <p className="eyebrow">Ing.informáticaPN8/</p>
                      <h2>Carpetas por semestre</h2>
                    </div>
                    <span className="section-count">{filteredDriveSemesters.length}</span>
                  </div>
                  <DriveItemList items={filteredDriveSemesters} />
                </section>
              ) : null}

              {filteredDriveLoose.length > 0 ? (
                <section className="panel drive-section">
                  <div className="section-head section-head--compact">
                    <div>
                      <p className="eyebrow">Ing.informáticaPN8/</p>
                      <h2>Archivos sueltos listados</h2>
                    </div>
                    <span className="section-count">{filteredDriveLoose.length}</span>
                  </div>
                  <DriveFileTable items={filteredDriveLoose} />
                </section>
              ) : null}

              {filteredDriveOtherLoose.length > 0 ? (
                <section className="panel drive-section">
                  <div className="section-head section-head--compact">
                    <div>
                      <p className="eyebrow">Ing.informáticaPN8/</p>
                      <h2>Otros archivos sueltos y mallas curriculares</h2>
                    </div>
                    <span className="section-count">{filteredDriveOtherLoose.length}</span>
                  </div>
                  <DriveFileTable items={filteredDriveOtherLoose} />
                </section>
              ) : null}
            </div>
          )}
        </section>
      ) : tab === "registrado" ? (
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

function DriveItemList({
  items,
  showSubject = false,
}: {
  items: ReadonlyArray<DriveItem>;
  showSubject?: boolean;
}) {
  return (
    <ul className="drive-grid">
      {items.map((item) => {
        const subject = item.subjectId ? getSubject(recapData, item.subjectId) : undefined;
        return (
          <li key={item.id} className="drive-card">
            <div className="drive-card__top">
              <span className="drive-card__kind">
                <FolderOpen size={14} aria-hidden="true" />
                {DRIVE_KIND_LABEL[item.kind]}
              </span>
              {item.parent ? <span className="drive-card__parent">{item.parent}</span> : null}
            </div>
            <a
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="drive-card__title text-link"
            >
              <span>{item.label}</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
            {showSubject && subject ? (
              <Link to={`/materias/${subject.id}`} className="chip-link drive-card__subject">
                <BookOpen size={13} aria-hidden="true" /> {subject.name}
              </Link>
            ) : item.note ? (
              <p className="drive-card__note">{item.note}</p>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

function DriveFileTable({ items }: { items: ReadonlyArray<DriveItem> }) {
  return (
    <div className="drive-table-wrap">
      <table className="drive-table">
        <thead>
          <tr>
            <th scope="col">Archivo</th>
            <th scope="col">Tipo</th>
            <th scope="col">Última modificación</th>
            <th scope="col">Materia</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => {
            const subject = item.subjectId ? getSubject(recapData, item.subjectId) : undefined;
            return (
              <tr key={item.id}>
                <td>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-link text-link--inline"
                  >
                    {item.label} <ExternalLink size={13} aria-hidden="true" />
                  </a>
                </td>
                <td>{DRIVE_KIND_LABEL[item.kind]}</td>
                <td className="drive-table__date">{item.updated ?? "—"}</td>
                <td>
                  {subject ? (
                    <Link to={`/materias/${subject.id}`} className="text-link text-link--inline">
                      {subject.name}
                    </Link>
                  ) : (
                    <span className="drive-table__muted">Sin asignar</span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

