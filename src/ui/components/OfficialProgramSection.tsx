import { AlertCircle, ExternalLink, FileQuestion, FileText, RotateCcw, ScanText } from "lucide-react";
import type {
  OfficialProgram,
  ProgramHours,
  ProgramSourceLink,
  ProgramUnitItem,
} from "../../domain/program";
import { PROGRAM_STATUS_META } from "../labels";
import { Badge } from "./Badge";
import { EmptyState } from "./EmptyState";
import { MarkdownView } from "./MarkdownView";
import { ContentSkeleton } from "./Skeleton";

interface OfficialProgramSectionProps {
  program?: OfficialProgram;
  /** Extracto Markdown de los PDFs del plan anterior; `undefined` = cargando. */
  markdown?: string | null | undefined;
  /** Callback opcional para reintentar la carga del extracto en caso de fallo. */
  onRetry?: () => void;
}

export function OfficialProgramSection({
  program,
  markdown,
  onRetry,
}: OfficialProgramSectionProps) {
  if (!program) {
    return (
      <section className="panel program-panel" aria-labelledby="programa-oficial">
        <div className="section-head">
          <div>
            <p className="eyebrow">Programa oficial</p>
            <h2 id="programa-oficial">Programa oficial de la asignatura</h2>
          </div>
        </div>
        <EmptyState
          icon={FileQuestion}
          title="Fuera del alcance de programas de pregrado"
        >
          <p>
            Los cursos de extensión no forman parte del índice de Programas de
            Asignatura de pregrado de Ingeniería Informática.
          </p>
        </EmptyState>
      </section>
    );
  }

  const status = PROGRAM_STATUS_META[program.status];
  const officialLinkLabel =
    program.kind === "ficha"
      ? "Ver ficha oficial"
      : program.kind === "pdf"
        ? program.status === "pendiente_ocr"
          ? "Ver PDF oficial"
          : `Abrir PDF oficial${program.pageCount ? ` (${program.pageCount} págs.)` : ""}`
        : "Ver fuente oficial";

  return (
    <section className="panel program-panel" aria-labelledby="programa-oficial">
      <div className="section-head">
        <div>
          <p className="eyebrow">Programa oficial · {program.plan}</p>
          <h2 id="programa-oficial">Programa oficial de la asignatura</h2>
        </div>
        <div className="badge-row">
          <Badge tone={status.tone}>{status.label}</Badge>
        </div>
      </div>

      {program.officialUrl || program.sourceFormat ? (
        <div className="program-actions">
          {program.officialUrl ? (
            <a
              href={program.officialUrl}
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              {program.kind === "pdf" ? (
                <FileText size={15} aria-hidden="true" />
              ) : (
                <ExternalLink size={15} aria-hidden="true" />
              )}
              {officialLinkLabel}
            </a>
          ) : null}
          {program.sourceFormat ? (
            <span className="program-actions__format">{program.sourceFormat}</span>
          ) : null}
        </div>
      ) : null}

      {program.status === "disponible" ? (
        <ProgramAvailable
          program={program}
          markdown={markdown}
          onRetry={onRetry}
        />
      ) : program.status === "pendiente_ocr" ? (
        <div className="program-block">
          <EmptyState icon={ScanText} title="PDF oficial localizado, pendiente de OCR">
            <p>
              El PDF oficial está disponible para consulta en el sitio oficial, pero es
              un documento escaneado sin capa de texto. El extracto en la app se
              incorporará cuando se transcriba.
            </p>
            {program.officialUrl ? (
              <a
                href={program.officialUrl}
                target="_blank"
                rel="noreferrer"
                className="text-link"
              >
                <FileText size={15} aria-hidden="true" />
                Abrir PDF escaneado
              </a>
            ) : null}
          </EmptyState>
        </div>
      ) : (
        <div className="program-block">
          <EmptyState
            icon={FileQuestion}
            title="No se localizó el programa oficial de esta asignatura"
          >
            <p>
              Fase 1 no encontró ficha oficial ni PDF del programa en el sitio de
              Ingeniería Informática. Se muestra la trazabilidad de la búsqueda.
            </p>
          </EmptyState>
        </div>
      )}

      {program.notes && program.notes.length > 0 ? (
        <div className="program-block">
          <h3 className="program-block__title">Notas de verificación</h3>
          <ul className="program-notes">
            {program.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      ) : null}

      {program.relatedSources && program.relatedSources.length > 0 ? (
        <RelatedSources sources={program.relatedSources} />
      ) : null}
    </section>
  );
}

function ProgramAvailable({
  program,
  markdown,
  onRetry,
}: {
  program: OfficialProgram;
  markdown?: string | null | undefined;
  onRetry?: () => void;
}) {
  const facts = buildFacts(program);

  return (
    <>
      {facts.length > 0 ? (
        <dl className="program-facts">
          {facts.map((fact) => (
            <div key={fact.label} className="program-fact">
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}

      {program.summary ? (
        <div className="program-block">
          <h3 className="program-block__title">Resumen</h3>
          <p className="program-summary">{program.summary}</p>
        </div>
      ) : null}

      {program.units && program.units.length > 0 ? (
        <div className="program-block">
          <div className="program-block__head">
            <h3 className="program-block__title">Unidades temáticas</h3>
            <span className="section-count">{program.units.length}</span>
          </div>
          <ol className="program-units">
            {program.units.map((unit) => (
              <li key={unit.title} className="program-unit">
                <h4 className="program-unit__title">{unit.title}</h4>
                <ProgramItems items={unit.items} />
              </li>
            ))}
          </ol>
        </div>
      ) : null}

      {program.contentRef ? (
        <div className="program-block program-extract">
          <div className="program-extract__note">
            <p>
              Extracto transcrito o extraído del PDF oficial; puede conservar
              artefactos de maquetación. Usa «Abrir PDF oficial» para consultar la
              fuente fiel.
            </p>
          </div>
          {markdown ? (
            <MarkdownView source={markdown} />
          ) : markdown === undefined ? (
            <ContentSkeleton label="Cargando extracto del programa…" lines={6} />
          ) : (
            <div role="alert">
              <EmptyState icon={AlertCircle} title="No se pudo cargar el extracto del programa">
                <p>Ocurrió un problema al leer el extracto de este programa oficial.</p>
                {onRetry ? (
                  <button type="button" className="btn btn--ghost" onClick={onRetry}>
                    <RotateCcw size={15} aria-hidden="true" /> Reintentar
                  </button>
                ) : null}
              </EmptyState>
            </div>
          )}
        </div>
      ) : null}

      {program.learningStrategies || program.evaluationStrategies ? (
        <div className="program-columns">
          {program.learningStrategies ? (
            <div className="program-block">
              <h3 className="program-block__title">Estrategias de aprendizaje</h3>
              <ul className="program-tags">
                {program.learningStrategies.map((strategy) => (
                  <li key={strategy} className="program-tag">
                    {strategy}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {program.evaluationStrategies ? (
            <div className="program-block">
              <h3 className="program-block__title">Estrategias de evaluación</h3>
              <ul className="program-tags">
                {program.evaluationStrategies.map((strategy) => (
                  <li key={strategy} className="program-tag">
                    {strategy}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      ) : null}

      {program.references && program.references.length > 0 ? (
        <div className="program-block">
          <h3 className="program-block__title">Referencias bibliográficas</h3>
          <ul className="program-references">
            {program.references.map((reference) => (
              <li key={reference}>{reference}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </>
  );
}

function ProgramItems({ items }: { items: ProgramUnitItem[] }) {
  return (
    <ul className="program-items">
      {items.map((item, index) => (
        <li key={`${index}-${item.text}`}>
          <span>{item.text}</span>
          {item.children && item.children.length > 0 ? (
            <ProgramItems items={item.children} />
          ) : null}
        </li>
      ))}
    </ul>
  );
}

function RelatedSources({ sources }: { sources: ProgramSourceLink[] }) {
  return (
    <div className="program-block">
      <h3 className="program-block__title">Fuentes relacionadas</h3>
      <ul className="program-related">
        {sources.map((source) => (
          <li key={source.url}>
            <a
              href={source.url}
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              <ExternalLink size={15} aria-hidden="true" />
              {source.label}
            </a>
            {source.note ? <p className="panel-note">{source.note}</p> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

interface ProgramFact {
  label: string;
  value: string;
}

function buildFacts(program: OfficialProgram): ProgramFact[] {
  const facts: ProgramFact[] = [];
  if (program.vigencia) {
    facts.push({ label: "Vigencia", value: program.vigencia });
  }
  if (program.officialCourse) {
    facts.push({ label: "Código oficial", value: program.officialCourse });
  }
  if (program.officialCredits !== undefined) {
    facts.push({
      label: "Créditos oficiales",
      value: `${program.officialCredits} UC`,
    });
  }
  if (program.hours) {
    const hours = formatHours(program.hours);
    if (hours) facts.push({ label: "Horas semanales", value: hours });
  }
  if (program.prerequisites) {
    facts.push({ label: "Prerrequisitos", value: program.prerequisites });
  }
  return facts;
}

function formatHours(hours: ProgramHours): string {
  const parts = [
    hours.theory !== null ? `Teoría ${hours.theory}` : null,
    hours.practice !== null ? `Práctica ${hours.practice}` : null,
    hours.lab !== null ? `Lab. ${hours.lab}` : null,
    hours.independent !== null ? `Indep. ${hours.independent}` : null,
  ].filter((part): part is string => part !== null);
  return parts.join(" · ");
}
