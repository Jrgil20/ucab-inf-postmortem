import { Link, useParams } from "react-router-dom";
import { ArrowLeft, FileText } from "lucide-react";
import { loadContentRef, recapData } from "../../data/recap";
import { getSubject, getTopicEntry } from "../../domain/selectors";
import { TOPIC_STATUS_META } from "../labels";
import { Badge } from "../components/Badge";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { EmptyState } from "../components/EmptyState";
import { ExternalLinkList } from "../components/ExternalLinkList";
import { MarkdownView } from "../components/MarkdownView";
import { PageHeader } from "../components/PageHeader";
import { useLoadedContent } from "../hooks/useLoadedContent";
import { NotFoundPage } from "./NotFoundPage";

export function TopicDetailPage() {
  const { subjectId, topicId } = useParams<{ subjectId: string; topicId: string }>();
  const subject = subjectId ? getSubject(recapData, subjectId) : undefined;
  const entry = topicId ? getTopicEntry(recapData, topicId) : undefined;
  const topic = entry?.topic;
  const content = useLoadedContent(topic?.contentRef?.ref, loadContentRef);

  if (!subject || !entry || entry.subject.id !== subject.id) {
    return (
      <NotFoundPage
        title="Tema no encontrado"
        message="El tema solicitado no existe o no pertenece a esta materia."
      />
    );
  }

  const activeTopic = entry.topic;
  const isLoading = content === undefined && activeTopic.contentRef !== undefined;
  const status = TOPIC_STATUS_META[activeTopic.status];

  return (
    <div className="page">
      <Breadcrumbs
        items={[
          { label: "Periodos", to: "/periodos" },
          { label: subject.name, to: `/materias/${subject.id}` },
          { label: activeTopic.title },
        ]}
      />

      <PageHeader
        eyebrow={`${subject.name} · Tema clave`}
        title={activeTopic.title}
        description={activeTopic.summary}
      >
        <div className="badge-row">
          <Badge tone={status.tone}>{status.label}</Badge>
          {isLoading ? (
            <Badge tone="neutral">Cargando…</Badge>
          ) : content ? (
            <Badge tone="gold">Guía desarrollada</Badge>
          ) : (
            <Badge tone="neutral">Sin guía</Badge>
          )}
        </div>
      </PageHeader>

      <div className="topic-toolbar">
        <Link to={`/materias/${subject.id}`} className="text-link">
          <ArrowLeft size={15} aria-hidden="true" /> Volver a {subject.name}
        </Link>
        {activeTopic.links && activeTopic.links.length > 0 ? (
          <ExternalLinkList
            links={activeTopic.links}
            className="inline-links"
            ariaLabel="Enlaces del tema"
          />
        ) : null}
      </div>

      {content ? (
        <section className="panel content-panel" aria-label="Guía de estudio del tema">
          <div className="section-head">
            <div>
              <p className="eyebrow">Material de estudio</p>
              <h2>Desarrollo del tema</h2>
            </div>
          </div>
          <MarkdownView source={content} />
        </section>
      ) : isLoading ? (
        <div className="panel">
          <p className="panel-note" role="status">
            Cargando guía de estudio…
          </p>
        </div>
      ) : (
        <div className="panel">
          <EmptyState icon={FileText} title="Este tema aún no tiene guía desarrollada">
            <p>Cuando se transcriba el desarrollo de este tema, aparecerá aquí.</p>
          </EmptyState>
        </div>
      )}
    </div>
  );
}
