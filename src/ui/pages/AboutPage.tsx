import { useEffect, useRef, useState } from "react";
import {
  Check,
  Database,
  Download,
  ExternalLink,
  MessageSquarePlus,
  ShieldCheck,
  Star,
} from "lucide-react";
import { getAvailableContentRefs, recapData } from "../../data/recap";
import { APP_IDENTITY } from "../../domain/identity";
import { getOverviewStats } from "../../domain/selectors";
import { Badge } from "../components/Badge";
import { PageHeader } from "../components/PageHeader";

export function AboutPage() {
  const stats = getOverviewStats(recapData);
  const contentRefs = getAvailableContentRefs();
  const academicRecord = recapData.academicRecord;
  const [exportState, setExportState] = useState<"idle" | "exporting" | "done">("idle");
  const resetTimerRef = useRef<number | null>(null);
  const revokeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) window.clearTimeout(resetTimerRef.current);
      if (revokeTimerRef.current !== null) window.clearTimeout(revokeTimerRef.current);
    };
  }, []);

  function handleExport() {
    if (exportState === "exporting") return;
    setExportState("exporting");
    const blob = new Blob([JSON.stringify(recapData, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "ucab-inf-postmortem.json";
    document.body.append(anchor);
    anchor.click();
    anchor.remove();

    revokeTimerRef.current = window.setTimeout(() => {
      URL.revokeObjectURL(url);
      revokeTimerRef.current = null;
    }, 1000);

    setExportState("done");
    if (resetTimerRef.current !== null) window.clearTimeout(resetTimerRef.current);
    resetTimerRef.current = window.setTimeout(() => {
      setExportState("idle");
      resetTimerRef.current = null;
    }, 2500);
  }

  return (
    <div className="page">
      <PageHeader
        eyebrow="Acerca · ucab-inf-postmortem"
        title="Acerca del proyecto y datos"
        description="Propósito de esta guía abierta, procedencia del histórico no oficial, repositorio en GitHub y exportación del dataset local."
      />

      <section className="panel github-star-panel" aria-labelledby="repositorio-github">
        <div className="section-head section-head--compact">
          <div>
            <p className="eyebrow">Código abierto</p>
            <h2 id="repositorio-github">Repositorio en GitHub</h2>
          </div>
          <Badge tone="gold">{APP_IDENTITY.repoSlug}</Badge>
        </div>
        <p className="github-star-panel__copy">
          Esta guía es un sitio estático de código abierto sin backend ni cuentas de usuario. Si te
          resultó útil, deja una estrella en GitHub para darle visibilidad o abre un issue para
          aportar programas faltantes y correcciones.
        </p>
        <div className="btn-row">
          <a
            href={APP_IDENTITY.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--star"
          >
            <Star size={16} aria-hidden="true" /> Dar estrella en GitHub{" "}
            <ExternalLink size={14} aria-hidden="true" />
          </a>
          <a
            href={APP_IDENTITY.issuesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
          >
            <MessageSquarePlus size={16} aria-hidden="true" /> Sugerir o reportar{" "}
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>
      </section>

      <div className="settings-grid">
        <section className="panel" aria-labelledby="identidad-programa">
          <div className="section-head section-head--compact">
            <div>
              <p className="eyebrow">Identidad</p>
              <h2 id="identidad-programa">Programa y propósito</h2>
            </div>
            <ShieldCheck size={22} strokeWidth={1.75} aria-hidden="true" />
          </div>
          <dl className="meta-list">
            <div>
              <dt>Producto</dt>
              <dd>{APP_IDENTITY.productName}</dd>
            </div>
            <div>
              <dt>Institución</dt>
              <dd>{APP_IDENTITY.institution}</dd>
            </div>
            <div>
              <dt>Sede</dt>
              <dd>{APP_IDENTITY.campus}</dd>
            </div>
            <div>
              <dt>Carrera</dt>
              <dd>{APP_IDENTITY.program}</dd>
            </div>
            <div>
              <dt>Propósito</dt>
              <dd>{APP_IDENTITY.scope}</dd>
            </div>
            <div>
              <dt>Repositorio</dt>
              <dd>
                <a
                  href={APP_IDENTITY.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  {APP_IDENTITY.repoSlug} <ExternalLink size={14} aria-hidden="true" />
                </a>
              </dd>
            </div>
            <div>
              <dt>programId</dt>
              <dd>
                <code>{APP_IDENTITY.programId}</code>
              </dd>
            </div>
          </dl>
        </section>

        <section className="panel" aria-labelledby="historico-academico">
          <div className="section-head section-head--compact">
            <div>
              <p className="eyebrow">Procedencia</p>
              <h2 id="historico-academico">Histórico académico</h2>
            </div>
            <Badge tone={academicRecord.official ? "green" : "gold"}>
              {academicRecord.official ? "Oficial" : "No oficial"}
            </Badge>
          </div>
          <dl className="meta-list">
            {academicRecord.holder ? (
              <div>
                <dt>Titular</dt>
                <dd>{academicRecord.holder}</dd>
              </div>
            ) : null}
            <div>
              <dt>Fuente</dt>
              <dd>{academicRecord.source}</dd>
            </div>
            {academicRecord.programLabel ? (
              <div>
                <dt>Programa</dt>
                <dd>{academicRecord.programLabel}</dd>
              </div>
            ) : null}
            {academicRecord.school ? (
              <div>
                <dt>Escuela</dt>
                <dd>{academicRecord.school}</dd>
              </div>
            ) : null}
            {academicRecord.campus ? (
              <div>
                <dt>Campus</dt>
                <dd>{academicRecord.campus}</dd>
              </div>
            ) : null}
            {academicRecord.career ? (
              <div>
                <dt>Carrera</dt>
                <dd>{academicRecord.career}</dd>
              </div>
            ) : null}
          </dl>
        </section>
      </div>

      <section className="panel" aria-labelledby="estado-dataset">
        <div className="section-head">
          <div>
            <p className="eyebrow">Dataset</p>
            <h2 id="estado-dataset">Estado y exportación</h2>
          </div>
          <Badge tone="green">Válido · esquema v{recapData.schemaVersion}</Badge>
        </div>

        <dl className="data-grid">
          <div>
            <dt>Periodos</dt>
            <dd>{stats.periods}</dd>
          </div>
          <div>
            <dt>Registros académicos</dt>
            <dd>{stats.academicRecords}</dd>
          </div>
          <div>
            <dt>Materias de pregrado</dt>
            <dd>{stats.pregradoSubjects}</dd>
          </div>
          <div>
            <dt>Cursos de extensión</dt>
            <dd>{stats.extensionSubjects}</dd>
          </div>
          <div>
            <dt>Proyectos de materias</dt>
            <dd>{stats.subjectProjects}</dd>
          </div>
          <div>
            <dt>Material de estudio</dt>
            <dd>{recapData.notebooks.length}</dd>
          </div>
          <div>
            <dt>Temas clave</dt>
            <dd>{stats.topicsTotal}</dd>
          </div>
          <div>
            <dt>Planes de estudio</dt>
            <dd>{recapData.studyPlans.length}</dd>
          </div>
          <div>
            <dt>Archivos de contenido</dt>
            <dd>{contentRefs.length}</dd>
          </div>
        </dl>

        <button
          type="button"
          className="btn btn--primary"
          onClick={handleExport}
          disabled={exportState === "exporting"}
        >
          {exportState === "done" ? (
            <>
              <Check size={16} aria-hidden="true" /> Exportado
            </>
          ) : (
            <>
              <Download size={16} aria-hidden="true" />{" "}
              {exportState === "exporting" ? "Exportando…" : "Exportar JSON"}
            </>
          )}
        </button>
        <p className="panel-note" role="status" aria-live="polite">
          {exportState === "done"
            ? "Descarga iniciada: ucab-inf-postmortem.json."
            : "Descarga el dataset validado en formato JSON."}
        </p>
      </section>

      <section className="panel" aria-labelledby="fuente-de-verdad">
        <div className="section-head">
          <div>
            <p className="eyebrow">Mantenimiento</p>
            <h2 id="fuente-de-verdad">Referencia técnica del dataset</h2>
          </div>
          <Database size={22} strokeWidth={1.75} aria-hidden="true" />
        </div>

        <details className="content-files content-files--lead">
          <summary>Cómo se alimentan los datos</summary>
          <div className="source-grid">
            <div className="source-item">
              <span className="source-item__label">Metadatos</span>
              <code>src/data/recap.json</code>
              <p>
                Histórico académico (periodos y registros), materias, temas clave, material
                de estudio, enlaces, hitos y estados. Se valida con Zod al cargar y en las
                pruebas.
              </p>
            </div>
            <div className="source-item">
              <span className="source-item__label">Contenido</span>
              <code>src/data/content/**/*.md</code>
              <p>
                Markdown con tablas GFM y fórmulas LaTeX (KaTeX), cargado bajo demanda al
                abrir cada material o tema.
              </p>
            </div>
            <div className="source-item">
              <span className="source-item__label">Verificación</span>
              <code>pnpm test</code> <span className="source-item__sep">y</span>{" "}
              <code>pnpm build</code>
              <p>
                Valida invariantes (IDs, referencias, cobertura y contenido) y compila la
                app.
              </p>
            </div>
          </div>
        </details>

        {contentRefs.length > 0 ? (
          <details className="content-files">
            <summary>Archivos de contenido cargados ({contentRefs.length})</summary>
            <ul className="file-list">
              {contentRefs.map((ref) => (
                <li key={ref}>
                  <code>{ref}</code>
                </li>
              ))}
            </ul>
          </details>
        ) : null}
      </section>
    </div>
  );
}
