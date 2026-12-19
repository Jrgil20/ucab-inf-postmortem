import { Link, useParams } from "react-router-dom";
import { ArrowRight, FileText, NotebookPen } from "lucide-react";
import { loadProgramContentRef, programsData } from "../../data/programs";
import { recapData } from "../../data/recap";
import type { AcademicPeriod, Subject } from "../../domain/model";
import { getProgramForSubject } from "../../domain/programSelectors";
import {
  getSubject,
  getSubjectAcademicSummary,
  getSubjectInstructors,
  getSubjectNotebooks,
  getSubjectProgress,
  getStudyPlanForPeriod,
  isIntensivePeriod,
  isPandemicPeriod,
  splitSubjectLinks,
  type SubjectAcademicSummary,
  type SubjectProgress,
} from "../../domain/selectors";
import { countLabel } from "../format";
import {
  DIGITIZATION_STATUS_META,
  NOTEBOOK_KIND_LABEL,
  NOTEBOOK_MEDIUM_LABEL,
  SUBJECT_SCOPE_LABEL,
  SUMMARY_STATUS_META,
  TOPIC_STATUS_META,
} from "../labels";
import { Badge } from "../components/Badge";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { EmptyState } from "../components/EmptyState";
import { ExternalLinkList } from "../components/ExternalLinkList";
import { OfficialProgramSection } from "../components/OfficialProgramSection";
import { PageHeader } from "../components/PageHeader";
import { ProgressBar } from "../components/ProgressBar";
import { useLoadedContent } from "../hooks/useLoadedContent";
import { NotFoundPage } from "./NotFoundPage";

export function SubjectDetailPage() {
  const { subjectId } = useParams<{ subjectId: string }>();
  const subject = subjectId ? getSubject(recapData, subjectId) : undefined;

  if (!subject) {
    return (
      <NotFoundPage
        title="Materia no encontrada"
        message="La materia solicitada no existe en el dataset actual."
      />
    );
  }

  return <SubjectDetailContent subject={subject} />;
}

function SubjectDetailContent({ subject }: { subject: Subject }) {
  const academic = getSubjectAcademicSummary(recapData, subject.id);
  const progress = getSubjectProgress(recapData, subject);
  const notebooks = getSubjectNotebooks(recapData, subject.id);
  const links = subject.links ?? [];
  const { projects: projectLinks, others: otherLinks } = splitSubjectLinks(links);
  const instructors = getSubjectInstructors(recapData, subject.id);
  const program = getProgramForSubject(programsData, subject.id);
  const programMarkdown = useLoadedContent(program?.contentRef?.ref, loadProgramContentRef);
  const scopeLabel = SUBJECT_SCOPE_LABEL[academic.scope];
  const hasRescueWork = progress.topicsTotal > 0 || progress.activeNotebooks > 0;

  return (
    <div className="page">
      <Breadcrumbs
        items={[{ label: "Periodos", to: "/periodos" }, { label: subject.name }]}
      />

      <PageHeader
        eyebrow={subject.code ? `Materia · ${subject.code}` : "Materia · Postmortem"}
        title={subject.name}
        description={subject.notes ?? describeAcademic(academic)}
      >
        <div className="badge-row">
          <Badge tone={academic.scope === "extension" ? "gold" : "neutral"}>
            {scopeLabel}
          </Badge>
          {subject.tags?.map((tag) => (
            <Badge key={tag} tone="neutral">
              {tag}
            </Badge>
          ))}
        </div>
      </PageHeader>

      {subject.contribution ? (
        <section className="subject-contribution panel" aria-label="Aporte de la materia">
          <span className="subject-contribution__label">Aporte</span>
          <p>{subject.contribution}</p>
        </section>
      ) : null}

      <section className="meta-grid meta-grid--four panel" aria-label="Ficha de la materia">
        <div className="meta-item">
          <span className="meta-item__label">Código</span>
          <span className={`meta-item__value${subject.code ? "" : " is-pending"}`}>
            {subject.code ?? "Por confirmar"}
          </span>
        </div>
        <div className="meta-item">
          <span className="meta-item__label">Eje / área</span>
          <span className={`meta-item__value${subject.area ? "" : " is-pending"}`}>
            {subject.area ?? "Por confirmar"}
          </span>
        </div>
        <div className="meta-item">
          <span className="meta-item__label">Alcance</span>
          <span className="meta-item__value">{scopeLabel}</span>
        </div>
        <div className="meta-item">
          <span className="meta-item__label">Créditos</span>
          <span className="meta-item__value">
            {countLabel(academic.credits, "crédito", "créditos")}
          </span>
        </div>
      </section>

      <div className="detail-grid">
        <div className="detail-main">
          <OfficialProgramSection program={program} markdown={programMarkdown} />

          {subject.topics.length > 0 ? (
            <section className="panel" aria-labelledby="guias-material">
              <div className="section-head">
                <div>
                  <p className="eyebrow">Material complementario</p>
                  <h2 id="guias-material">Guías de estudio del material</h2>
                </div>
                <span className="section-count">{subject.topics.length}</span>
              </div>
              <p className="panel-note program-complement-note">
                Temas derivados del material de estudio (cuaderno, temario o extracto);
                complementan el programa oficial, no lo sustituyen.
              </p>
              <ol className="topic-list">
                {subject.topics.map((topic, index) => {
                  const topicStatus = TOPIC_STATUS_META[topic.status];
                  return (
                    <li key={topic.id} className="topic-item">
                      <span className="topic-item__index" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="topic-item__body">
                        <div className="topic-item__head">
                          <h3>{topic.title}</h3>
                          <Badge tone={topicStatus.tone}>{topicStatus.label}</Badge>
                        </div>
                        {topic.summary ? (
                          <p className="topic-item__summary">{topic.summary}</p>
                        ) : null}
                        {topic.contentRef ? (
                          <Link
                            to={`/materias/${subject.id}/temas/${topic.id}`}
                            className="text-link topic-item__link"
                          >
                            <FileText size={15} aria-hidden="true" />
                            Abrir guía de estudio
                            <ArrowRight size={15} aria-hidden="true" />
                          </Link>
                        ) : null}
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>
          ) : null}
        </div>

        <aside className="detail-aside" aria-label="Historial y análisis de la materia">
          <section className="panel" aria-labelledby="historial-academico">
            <div className="section-head section-head--compact">
              <div>
                <p className="eyebrow">Histórico UCAB · No oficial</p>
                <h2 id="historial-academico">Historial académico</h2>
              </div>
              <span className="section-count">{academic.attempts.length}</span>
            </div>

            {academic.attempts.length === 0 ? (
              <p className="panel-note">Sin registros académicos para esta materia.</p>
            ) : (
              <ol className="attempt-list">
                {academic.attempts.map(({ record, period }) => {
                  const plan = getStudyPlanForPeriod(recapData, period);
                  return (
                    <li key={record.id} className="attempt-item">
                      <div className="attempt-item__head">
                        <p className="attempt-item__period">
                          {period.code ? (
                            <span className="attempt-item__code">{period.code}</span>
                          ) : null}
                          <span>{period.label}</span>
                        </p>
                        <div className="badge-row">
                          {isIntensivePeriod(period) ? (
                            <Badge tone="amber">Intensivo</Badge>
                          ) : null}
                          {isPandemicPeriod(period) ? (
                            <Badge tone="ink">Pandemia</Badge>
                          ) : null}
                        </div>
                      </div>
                      <p className="attempt-item__facts">
                        {[
                          record.grade !== undefined ? `Nota ${record.grade}` : null,
                          countLabel(record.credits, "crédito", "créditos"),
                          record.campus ?? null,
                        ]
                          .filter((part): part is string => part !== null)
                          .join(" · ")}
                      </p>
                      {plan ? (
                        <p className="attempt-item__plan">
                          <Link
                            to={`/planes?plan=${plan.id}`}
                            className="text-link text-link--inline"
                          >
                            {plan.shortLabel}
                          </Link>
                        </p>
                      ) : null}
                    </li>
                  );
                })}
              </ol>
            )}
          </section>

          {hasRescueWork ? (
            <section className="panel" aria-labelledby="avance-analisis">
              <div className="section-head section-head--compact">
                <div>
                  <p className="eyebrow">Avance</p>
                  <h2 id="avance-analisis">Avance de análisis</h2>
                </div>
              </div>

              <div className="progress-block">
                <div className="progress-row">
                  <span>Temas completados</span>
                  <strong>
                    {progress.topicPercent === null ? "—" : `${progress.topicPercent}%`}
                  </strong>
                </div>
                {progress.topicPercent !== null ? (
                  <ProgressBar
                    value={progress.topicPercent}
                    label={`Temas completados de ${subject.name}`}
                    tone="blue"
                  />
                ) : null}
                <p className="progress-detail">
                  {progress.topicsCompleted} completados · {progress.topicsInProgress} en
                  proceso · {progress.topicsPending} pendientes
                </p>
              </div>

              <div className="progress-block">
                <div className="progress-row">
                  <span>Material resumido</span>
                  <strong>
                    {progress.notebookPercent === null
                      ? "—"
                      : `${progress.notebookPercent}%`}
                  </strong>
                </div>
                {progress.notebookPercent !== null ? (
                  <ProgressBar
                    value={progress.notebookPercent}
                    label={`Material resumido de ${subject.name}`}
                    tone="gold"
                  />
                ) : null}
                <p className="progress-detail">{summarizedDetail(progress)}</p>
              </div>
            </section>
          ) : null}

          <section className="panel" aria-labelledby="material-vinculado">
            <div className="section-head section-head--compact">
              <div>
                <p className="eyebrow">Evidencia</p>
                <h2 id="material-vinculado">Material vinculado</h2>
              </div>
              <span className="section-count">{notebooks.length + links.length}</span>
            </div>

            {notebooks.length === 0 && links.length === 0 ? (
              <EmptyState icon={NotebookPen} title="Sin material vinculado">
                <p>
                  Cuando registres un cuaderno, temario, extracto o enlace de GitHub con
                  esta materia aparecerá aquí.
                </p>
              </EmptyState>
            ) : (
              <>
                {notebooks.length > 0 ? (
                  <ul className="notebook-mini-list">
                    {notebooks.map((notebook) => {
                      const digitization =
                        DIGITIZATION_STATUS_META[notebook.digitizationStatus];
                      const summary = SUMMARY_STATUS_META[notebook.summaryStatus];
                      return (
                        <li key={notebook.id} className="notebook-mini">
                          <Link
                            to={`/material/${notebook.id}`}
                            className="notebook-mini__title"
                          >
                            {notebook.title}
                          </Link>
                          <p className="notebook-mini__meta">
                            {NOTEBOOK_KIND_LABEL[notebook.kind]} ·{" "}
                            {NOTEBOOK_MEDIUM_LABEL[notebook.medium]}
                            {notebook.year ? ` · ${notebook.year}` : ""}
                          </p>
                          <div className="badge-row">
                            <Badge tone={digitization.tone}>{digitization.label}</Badge>
                            <Badge tone={summary.tone}>{summary.label}</Badge>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                ) : null}
                {links.length > 0 ? (
                  <div className={notebooks.length > 0 ? "subject-links" : undefined}>
                    {projectLinks.length > 0 ? (
                      <div className="subject-links__group">
                        <p className="subject-links__label">Proyecto de la materia</p>
                        <ExternalLinkList
                          links={projectLinks}
                          className="link-list link-list--external"
                        />
                      </div>
                    ) : null}
                    {otherLinks.length > 0 ? (
                      <div className="subject-links__group">
                        <p className="subject-links__label">
                          {projectLinks.length > 0
                            ? "Otros enlaces"
                            : "Repositorios y enlaces externos"}
                        </p>
                        <ExternalLinkList
                          links={otherLinks}
                          className="link-list link-list--external"
                        />
                      </div>
                    ) : null}
                  </div>
                ) : null}
                {instructors.length > 0 ? (
                  <p className="panel-note">
                    Docente(s) registrado(s) en el material: {instructors.join(", ")}.
                  </p>
                ) : null}
              </>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}

function periodDisplay(period?: AcademicPeriod): string {
  if (!period) return "un periodo sin registrar";
  return period.code
    ? `el periodo ${period.code} (${period.label})`
    : `el periodo «${period.label}»`;
}

function describeAcademic(academic: SubjectAcademicSummary): string {
  if (academic.attempts.length === 0) return "Sin registros académicos por ahora.";
  const recordsLabel = countLabel(
    academic.attempts.length,
    "registro",
    "registros",
  );
  const gradePart =
    academic.finalGrade !== undefined ? ` con nota ${academic.finalGrade}` : "";
  return `Cursada en ${periodDisplay(academic.finalPeriod)}${gradePart}. ${recordsLabel[0].toUpperCase()}${recordsLabel.slice(1)} en el histórico no oficial.`;
}

function summarizedDetail(progress: SubjectProgress): string {
  return `${progress.summarizedNotebooks} de ${progress.activeNotebooks} con resumen · ${progress.digitizationResolved} con digitalización resuelta`;
}
