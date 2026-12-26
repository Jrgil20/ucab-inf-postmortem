import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  FileCheck2,
  GraduationCap,
  History,
  Layers,
  NotebookPen,
} from "lucide-react";
import { programsData } from "../../data/programs";
import { recapData } from "../../data/recap";
import { getProgramCoverage } from "../../domain/programSelectors";
import {
  getOverviewStats,
  getPeriodCounts,
  getRecapSubjects,
  getStudyPlans,
} from "../../domain/selectors";
import {
  countLabel,
  periodCountsHint,
  programCoverageHint,
} from "../format";
import { EmptyState } from "../components/EmptyState";
import { PageHeader } from "../components/PageHeader";
import { StatCard } from "../components/StatCard";
import { SubjectCard } from "../components/SubjectCard";

export function OverviewPage() {
  const data = recapData;
  const stats = getOverviewStats(data);
  const plans = getStudyPlans(data);
  const programCoverage = getProgramCoverage(programsData);
  const recapSubjects = getRecapSubjects(data)
    .slice()
    .sort((a, b) => {
      const aActive = a.progress.topicsTotal + a.progress.activeNotebooks;
      const bActive = b.progress.topicsTotal + b.progress.activeNotebooks;
      if ((aActive > 0) !== (bActive > 0)) return bActive > 0 ? 1 : -1;
      if (aActive !== bActive) return bActive - aActive;
      if (a.progress.linksCount !== b.progress.linksCount) {
        return b.progress.linksCount - a.progress.linksCount;
      }
      return a.subject.name.localeCompare(b.subject.name, "es");
    });
  const featuredRecapSubjects = recapSubjects.slice(0, 6);

  const periodCounts = getPeriodCounts(data);
  const periodHint = periodCountsHint(periodCounts);

  const projectsHint = countLabel(
    stats.subjectProjects,
    "proyecto de materia",
    "proyectos de materias",
  );

  return (
    <div className="page">
      <PageHeader
        eyebrow="Vistazo · Postmortem"
        title="Vistazo al postmortem"
        description="Retrospectiva de la carga de Ingeniería Informática UCAB: histórico académico no oficial, planes de estudio, análisis por materia, material de estudio y periodos. Todo se calcula con datos reales."
      />

      <section className="stat-grid stat-grid--six" aria-label="Resumen del postmortem">
        <StatCard
          icon={BookOpen}
          label="Materias de pregrado"
          value={stats.pregradoSubjects}
          hint={stats.pregradoSubjects === 0 ? "Sin materias registradas" : projectsHint}
        />
        <StatCard
          icon={History}
          label="Periodos del histórico"
          value={stats.periods}
          hint={periodHint}
        />
        <StatCard
          icon={NotebookPen}
          label="Material activo"
          value={stats.activeNotebooks}
          hint={
            stats.activeNotebooks === 0
              ? "Sin material activo"
              : `${stats.digitizationResolved} con digitalización resuelta · ${stats.summarizedNotebooks} resumidos`
          }
        />
        <StatCard
          icon={FileCheck2}
          label="Programas oficiales"
          value={`${programCoverage.available}/${programCoverage.total}`}
          hint={programCoverageHint(programCoverage)}
        />
        <StatCard
          icon={Layers}
          label="Temas clave"
          value={stats.topicsTotal}
          hint={
            stats.topicsTotal === 0
              ? "Sin temas registrados"
              : `${stats.topicsCompleted} completados · ${stats.topicsInProgress} en proceso · ${stats.topicsPending} pendientes`
          }
        />
        <StatCard
          icon={GraduationCap}
          label="Planes de estudio"
          value={plans.length}
          hint={
            plans.length === 0
              ? "Sin planes registrados"
              : plans.map((plan) => plan.shortLabel).join(" · ")
          }
        />
      </section>

      <div className="overview-grid">
        <div className="overview-main">
          <section aria-labelledby="materias-en-analisis">
            <div className="section-head">
              <div>
                <p className="eyebrow">Material, temas y enlaces</p>
                <h2 id="materias-en-analisis">Materias en análisis</h2>
              </div>
              <Link to="/periodos" className="text-link">
                Ver todas ({recapSubjects.length}) <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            {recapSubjects.length === 0 ? (
              <div className="panel">
                <EmptyState icon={BookOpen} title="Aún no hay materias con temas o material">
                  <p>
                    Cuando agregues temas clave o material de estudio a una materia,
                    aparecerá aquí con su avance real de análisis.
                  </p>
                </EmptyState>
              </div>
            ) : (
              <div className="subject-grid">
                {featuredRecapSubjects.map(({ subject, progress, academic }) => (
                  <SubjectCard
                    key={subject.id}
                    subject={subject}
                    progress={progress}
                    academic={academic}
                    headingLevel="h3"
                  />
                ))}
              </div>
            )}
          </section>

        </div>

        <aside className="overview-aside" aria-label="Resumen de periodos">
          <section className="panel" aria-labelledby="resumen-periodos">
            <div className="section-head section-head--compact">
              <div>
                <p className="eyebrow">Histórico</p>
                <h2 id="resumen-periodos">Periodos por tipo</h2>
              </div>
            </div>
            <dl className="data-grid period-summary-grid">
              <div>
                <dt>Semestrales</dt>
                <dd>{periodCounts.semestrales}</dd>
              </div>
              <div>
                <dt>Intensivos</dt>
                <dd>{periodCounts.intensivos}</dd>
              </div>
              <div>
                <dt>Pandemia</dt>
                <dd>{periodCounts.pandemia}</dd>
              </div>
              <div>
                <dt>Extensión</dt>
                <dd>{periodCounts.extension}</dd>
              </div>
            </dl>
            {periodCounts.pandemia > 0 ? (
              <p className="panel-note">
                Pandemia es un subconjunto de los periodos semestrales.
              </p>
            ) : null}
          </section>
        </aside>
      </div>
    </div>
  );
}
