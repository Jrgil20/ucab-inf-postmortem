import { Link, useParams } from "react-router-dom";
import { AlertCircle, FileText, RotateCcw } from "lucide-react";
import { loadContentRef, recapData } from "../../data/recap";
import type { Subject } from "../../domain/model";
import { getNotebook, getNotebookTopics, getSubject } from "../../domain/selectors";
import {
  DIGITIZATION_STATUS_META,
  DISPOSITION_META,
  NOTEBOOK_KIND_LABEL,
  NOTEBOOK_MEDIUM_LABEL,
  SUMMARY_STATUS_META,
  TOPIC_STATUS_META,
} from "../labels";
import { Badge } from "../components/Badge";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { EmptyState } from "../components/EmptyState";
import { ExternalLinkList } from "../components/ExternalLinkList";
import { MarkdownView } from "../components/MarkdownView";
import { PageHeader } from "../components/PageHeader";
import { ContentSkeleton } from "../components/Skeleton";
import { useLoadedContentState } from "../hooks/useLoadedContent";
import { NotFoundPage } from "./NotFoundPage";

export function NotebookDetailPage() {
  const { notebookId } = useParams<{ notebookId: string }>();
  const notebook = notebookId ? getNotebook(recapData, notebookId) : undefined;
  const { content, status, retry } = useLoadedContentState(
    notebook?.contentRef?.ref,
    loadContentRef,
  );

  if (!notebook) {
    return (
      <NotFoundPage
        title="Material no encontrado"
        message="El material solicitado no existe en el dataset actual."
      />
    );
  }

  const subjects = notebook.subjectIds
    .map((id) => getSubject(recapData, id))
    .filter((subject): subject is Subject => subject !== undefined);
  const topicEntries = getNotebookTopics(recapData, notebook);
  const isLoading = status === "loading" && notebook.contentRef !== undefined;
  const isError = status === "error" && notebook.contentRef !== undefined;

  const digitization = DIGITIZATION_STATUS_META[notebook.digitizationStatus];
  const summary = SUMMARY_STATUS_META[notebook.summaryStatus];
  const disposition = DISPOSITION_META[notebook.disposition];

  return (
    <div className="page">
      <Breadcrumbs
        items={[{ label: "Material", to: "/material" }, { label: notebook.title }]}
      />

      <PageHeader
        eyebrow={`${NOTEBOOK_KIND_LABEL[notebook.kind]} · ${NOTEBOOK_MEDIUM_LABEL[notebook.medium]}`}
        title={notebook.title}
        description={notebook.summary}
      >
        <div className="badge-row">
          <Badge tone={digitization.tone}>{digitization.label}</Badge>
          <Badge tone={summary.tone}>{summary.label}</Badge>
          <Badge tone={disposition.tone}>{disposition.label}</Badge>
        </div>
      </PageHeader>

      <section className="meta-grid panel" aria-label="Ficha del material">
        <div className="meta-item">
          <span className="meta-item__label">Materia(s)</span>
          <span className="meta-item__value">
            {subjects.length > 0 ? (
              subjects.map((subject, index) => (
                <span key={subject.id}>
                  {index > 0 ? " · " : ""}
                  <Link to={`/materias/${subject.id}`} className="text-link text-link--inline">
                    {subject.name}
                  </Link>
                </span>
              ))
            ) : (
              <span className="is-pending">Sin clasificar</span>
            )}
          </span>
        </div>
        <div className="meta-item">
          <span className="meta-item__label">Año</span>
          <span className={`meta-item__value${notebook.year ? "" : " is-pending"}`}>
            {notebook.year ?? "Por confirmar"}
          </span>
        </div>
        <div className="meta-item">
          <span className="meta-item__label">Periodo</span>
          <span className={`meta-item__value${notebook.period ? "" : " is-pending"}`}>
            {notebook.period ?? "Por confirmar"}
          </span>
        </div>
        <div className="meta-item">
          <span className="meta-item__label">Sección</span>
          <span className={`meta-item__value${notebook.section ? "" : " is-pending"}`}>
            {notebook.section ?? "Por confirmar"}
          </span>
        </div>
        <div className="meta-item">
          <span className="meta-item__label">Docente(s)</span>
          <span
            className={`meta-item__value${
              notebook.instructors && notebook.instructors.length > 0 ? "" : " is-pending"
            }`}
          >
            {notebook.instructors && notebook.instructors.length > 0
              ? notebook.instructors.join(", ")
              : "Por confirmar"}
          </span>
        </div>
        <div className="meta-item">
          <span className="meta-item__label">Soporte</span>
          <span className="meta-item__value">
            {NOTEBOOK_KIND_LABEL[notebook.kind]} ·{" "}
            {NOTEBOOK_MEDIUM_LABEL[notebook.medium]}
          </span>
        </div>
      </section>

      {topicEntries.length > 0 ? (
        <section className="panel" aria-labelledby="temas-del-material">
          <div className="section-head">
            <div>
              <p className="eyebrow">Vínculo con la materia</p>
              <h2 id="temas-del-material">Temas clave del material</h2>
            </div>
            <span className="section-count">{topicEntries.length}</span>
          </div>
          <ol className="compact-topic-list">
            {topicEntries.map(({ topic, subject }, index) => {
              const topicStatus = TOPIC_STATUS_META[topic.status];
              return (
                <li key={topic.id} className="compact-topic">
                  <span className="compact-topic__index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {topic.contentRef ? (
                    <Link
                      to={`/materias/${subject.id}/temas/${topic.id}`}
                      className="compact-topic__title"
                    >
                      {topic.title}
                    </Link>
                  ) : (
                    <span className="compact-topic__title">{topic.title}</span>
                  )}
                  <Badge tone={topicStatus.tone}>{topicStatus.label}</Badge>
                </li>
              );
            })}
          </ol>
        </section>
      ) : null}

      <section className="panel content-panel" aria-labelledby="contenido-material">
        <div className="section-head">
          <div>
            <p className="eyebrow">Contenido extraído</p>
            <h2 id="contenido-material">Contenido del material</h2>
          </div>
        </div>

        {content ? (
          <MarkdownView source={content} />
        ) : isLoading ? (
          <ContentSkeleton label="Cargando contenido…" lines={6} />
        ) : isError ? (
          <div role="alert">
            <EmptyState icon={AlertCircle} title="No se pudo cargar el contenido">
              <p>Ocurrió un problema al obtener el archivo de este material.</p>
              <button type="button" className="btn btn--ghost" onClick={retry}>
                <RotateCcw size={15} aria-hidden="true" /> Reintentar
              </button>
            </EmptyState>
          </div>
        ) : (
          <EmptyState icon={FileText} title="Sin contenido extraído todavía">
            <p>Cuando se transcriba este material, su contenido aparecerá aquí.</p>
          </EmptyState>
        )}
      </section>

      {notebook.links && notebook.links.length > 0 ? (
        <section className="panel" aria-labelledby="enlaces-material">
          <div className="section-head section-head--compact">
            <div>
              <p className="eyebrow">Referencias</p>
              <h2 id="enlaces-material">Enlaces del material</h2>
            </div>
          </div>
          <ExternalLinkList links={notebook.links} />
        </section>
      ) : null}
    </div>
  );
}
