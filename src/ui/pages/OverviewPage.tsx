import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  FileCheck2,
  FolderGit2,
  GraduationCap,
  HardDrive,
  History,
  Layers,
  NotebookPen,
} from "lucide-react";
import { allDriveItems } from "../../data/drive";
import { programsData } from "../../data/programs";
import { recapData } from "../../data/recap";
import { getProgramCoverage } from "../../domain/programSelectors";
import {
  getOverviewStats,
  getPeriodCounts,
  getRecapSubjects,
  getStudyPlans,
  getSubjectsWithLinks,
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
  const subjectsWithLinks = getSubjectsWithLinks(data);
  const githubLinksCount = subjectsWithLinks.reduce(
    (total, entry) => total + entry.links.length,
    0,
  );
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
        description="Recorrido real por Ingeniería Informática (UCAB, Caracas) pensado como guía para cualquiera que quiera estudiar informática: programas oficiales, repositorios y proyectos de las materias esenciales, y Google Drive para ucabistas."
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

        <aside className="overview-aside" aria-label="Resumen de periodos y recursos">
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
                <dt>Pandemia</dt>
                <dd>{periodCounts.pandemia}</dd>
              </div>
              <div>
                <dt>Intensivos</dt>
                <dd>{periodCounts.intensivos}</dd>
              </div>
              <div>
                <dt>Extensión</dt>
                <dd>{periodCounts.extension}</dd>
              </div>
            </dl>
          </section>

          <section className="panel" aria-labelledby="guia-recursos">
            <div className="section-head section-head--compact">
              <div>
                <p className="eyebrow">Explorar</p>
                <h2 id="guia-recursos">Cómo usar esta guía</h2>
              </div>
            </div>
            <ul className="resource-list">
              <li>
                <Link to="/material?tab=github" className="resource-item">
                  <span className="resource-item__icon" aria-hidden="true">
                    <FolderGit2 size={17} />
                  </span>
                  <span className="resource-item__body">
                    <span className="resource-item__title">
                      Repositorios y proyectos
                    </span>
                    <span className="resource-item__desc">
                      {countLabel(subjectsWithLinks.length, "materia esencial", "materias esenciales")} ·{" "}
                      {countLabel(githubLinksCount, "enlace", "enlaces")} en GitHub
                    </span>
                  </span>
                  <ArrowRight className="resource-item__arrow" size={15} aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link to="/material?tab=drive" className="resource-item">
                  <span className="resource-item__icon" aria-hidden="true">
                    <HardDrive size={17} />
                  </span>
                  <span className="resource-item__body">
                    <span className="resource-item__title">
                      Google Drive para ucabistas
                    </span>
                    <span className="resource-item__desc">
                      {countLabel(allDriveItems.length, "elemento", "elementos")} (requiere correo UCAB)
                    </span>
                  </span>
                  <ArrowRight className="resource-item__arrow" size={15} aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link to="/periodos" className="resource-item">
                  <span className="resource-item__icon" aria-hidden="true">
                    <BookOpen size={17} />
                  </span>
                  <span className="resource-item__body">
                    <span className="resource-item__title">
                      Recorrido por periodo
                    </span>
                    <span className="resource-item__desc">
                      Orden de cursada, programas oficiales e hitos
                    </span>
                  </span>
                  <ArrowRight className="resource-item__arrow" size={15} aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
