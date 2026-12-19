import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, BookOpen, ExternalLink, FolderGit2, NotebookPen } from "lucide-react";
import type { Subject } from "../../domain/model";
import {
  splitSubjectLinks,
  type SubjectAcademicSummary,
  type SubjectProgress,
} from "../../domain/selectors";
import { countLabel } from "../format";
import { ProgressBar } from "./ProgressBar";

interface SubjectCardProps {
  subject: Subject;
  progress: SubjectProgress;
  academic: SubjectAcademicSummary;
  headingLevel?: "h2" | "h3";
}

export function SubjectCard({
  subject,
  progress,
  academic,
  headingLevel = "h2",
}: SubjectCardProps) {
  const Heading = headingLevel;
  const periodHint = academic.finalPeriod
    ? academic.finalPeriod.code ?? academic.finalPeriod.label
    : null;
  const headHint =
    academic.finalGrade && periodHint
      ? `Nota ${academic.finalGrade} · ${periodHint}`
      : periodHint;

  const { projects, others } = splitSubjectLinks(subject.links ?? []);
  const metaParts: ReactNode[] = [];
  function addMeta(key: string, icon: ReactNode, label: string) {
    if (metaParts.length > 0) {
      metaParts.push(
        <span key={`${key}-dot`} className="meta-dot" aria-hidden="true">
          ·
        </span>,
      );
    }
    metaParts.push(
      <span key={key} className="subject-card__meta-item">
        {icon}
        <span>{label}</span>
      </span>,
    );
  }

  if (progress.topicsTotal > 0) {
    addMeta(
      "topics",
      <BookOpen size={15} aria-hidden="true" />,
      countLabel(progress.topicsTotal, "tema clave", "temas clave"),
    );
  }
  if (progress.activeNotebooks > 0) {
    addMeta(
      "notebooks",
      <NotebookPen size={15} aria-hidden="true" />,
      countLabel(progress.activeNotebooks, "material activo", "materiales activos"),
    );
  }
  if (projects.length > 0) {
    addMeta(
      "projects",
      <FolderGit2 size={15} aria-hidden="true" />,
      projects.length === 1
        ? "Proyecto de la materia"
        : countLabel(projects.length, "proyecto de la materia", "proyectos de la materia"),
    );
  }
  if (others.length > 0) {
    addMeta(
      "links",
      <ExternalLink size={15} aria-hidden="true" />,
      countLabel(others.length, "enlace", "enlaces"),
    );
  }

  return (
    <Link to={`/materias/${subject.id}`} className="subject-card card card--interactive">
      {headHint ? (
        <div className="subject-card__head">
          <span className="subject-card__period">{headHint}</span>
        </div>
      ) : null}

      <div>
        <Heading className="subject-card__title">{subject.name}</Heading>
        <p className="subject-card__meta">{metaParts}</p>
        {subject.contribution ? (
          <p className="subject-card__contribution">{subject.contribution}</p>
        ) : null}
      </div>

      {progress.topicsTotal > 0 ? (
        <div className="subject-card__progress">
          <div className="progress-row">
            <span>Temas completados</span>
            <strong>{progress.topicPercent === null ? "—" : `${progress.topicPercent}%`}</strong>
          </div>
          {progress.topicPercent !== null ? (
            <ProgressBar
              value={progress.topicPercent}
              label={`Temas completados de ${subject.name}`}
              tone="blue"
            />
          ) : null}
          <p className="progress-detail">
            {progress.topicsCompleted} completados · {progress.topicsInProgress} en proceso ·{" "}
            {progress.topicsPending} pendientes
          </p>
        </div>
      ) : null}

      {progress.activeNotebooks > 0 ? (
        <div className="subject-card__progress">
          <div className="progress-row">
            <span>Material resumido</span>
            <strong>
              {progress.notebookPercent === null ? "—" : `${progress.notebookPercent}%`}
            </strong>
          </div>
          {progress.notebookPercent !== null ? (
            <ProgressBar
              value={progress.notebookPercent}
              label={`Material resumido de ${subject.name}`}
              tone="gold"
            />
          ) : null}
          <p className="progress-detail">
            {progress.summarizedNotebooks} de {progress.activeNotebooks} con resumen ·{" "}
            {progress.digitizationResolved} con digitalización resuelta
          </p>
        </div>
      ) : null}

      <div className="subject-card__footer">
        <span className="card-link">
          Abrir materia <ArrowUpRight size={16} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
