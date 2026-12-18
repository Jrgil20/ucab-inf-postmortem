import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  FileCheck2,
  Flag,
  History,
  Layers,
  NotebookPen,
} from "lucide-react";
import { programsData } from "../../data/programs";
import { recapData } from "../../data/recap";
import { getProgramCoverage } from "../../domain/programSelectors";
import {
  getOpenMilestones,
  getOverviewStats,
  getPeriodCounts,
  getRecapSubjects,
} from "../../domain/selectors";
import {
  countLabel,
  formatIsoDate,
  periodCountsHint,
  programCoverageHint,
} from "../format";
import { MILESTONE_STATUS_META } from "../labels";
import { Badge } from "../components/Badge";
import { EmptyState } from "../components/EmptyState";
import { PageHeader } from "../components/PageHeader";
import { StatCard } from "../components/StatCard";
import { SubjectCard } from "../components/SubjectCard";

interface OpenItem {
  key: string;
  title: string;
  detail: string;
  to: string;
  linkLabel: string;
}

export function OverviewPage() {
  const data = recapData;
  const stats = getOverviewStats(data);
  const programCoverage = getProgramCoverage(programsData);
  const openMilestones = getOpenMilestones(data, 3);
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

  const unsummarized = stats.activeNotebooks - stats.summarizedNotebooks;
  const pendingDigitization = stats.activeNotebooks - stats.digitizationResolved;
  const pendingTopics = stats.topicsTotal - stats.topicsCompleted;
  const periodHint = periodCountsHint(getPeriodCounts(data));

  const academicHint = countLabel(
    stats.gradedSubjects,
    "materia con nota de 17 o más",
    "materias con nota de 17 o más",
  );

  const openItems: OpenItem[] = [];

  if (programCoverage.pending > 0) {
    const pendingDetail = [
      programCoverage.pendienteOcr > 0
        ? `${programCoverage.pendienteOcr} PDF escaneado pendiente de OCR`
        : null,
      programCoverage.noLocalizado > 0
        ? `${programCoverage.noLocalizado} sin programa localizado`
        : null,
    ]
      .filter((part): part is string => part !== null)
      .join(" · ");
    openItems.push({
      key: "programs",
      title: `${countLabel(programCoverage.pending, "programa oficial", "programas oficiales")} por completar`,
      detail: pendingDetail,
      to: "/periodos",
      linkLabel: "Periodos",
    });
  }

  if (pendingTopics > 0) {
    openItems.push({
      key: "topics",
      title: `${countLabel(pendingTopics, "tema clave", "temas clave")} por completar`,
      detail: `${stats.topicsInProgress} en proceso · ${stats.topicsPending} pendientes`,
      to: "/periodos",
      linkLabel: "Periodos",
    });
  }

  if (unsummarized > 0) {
    openItems.push({
      key: "summaries",
      title: `${countLabel(unsummarized, "material activo", "materiales activos")} sin resumen`,
      detail: `${stats.summarizedNotebooks} de ${stats.activeNotebooks} activos ya están resumidos`,
      to: "/material",
      linkLabel: "Material",
    });
  }

  if (pendingDigitization > 0) {
    openItems.push({
      key: "digitization",
      title: `${countLabel(pendingDigitization, "material activo", "materiales activos")} con digitalización pendiente`,
      detail: `${stats.digitizationResolved} de ${stats.activeNotebooks} activos tienen la digitalización resuelta`,
      to: "/material",
      linkLabel: "Material",
    });
  }

  if (stats.milestonesTotal === 0) {
    openItems.push({
      key: "milestones",
      title: "Sin hitos de trayectoria registrados todavía",
      detail: "TEG, etapa laboral y proyectos se organizan en Después de la carga",
      to: "/cierre",
      linkLabel: "Después de la carga",
    });
  } else if (stats.milestonesOpen > 0) {
    openItems.push({
      key: "milestones-open",
      title: countLabel(stats.milestonesOpen, "hito abierto", "hitos abiertos"),
      detail: `${stats.milestonesDone} de ${stats.milestonesTotal} hitos cumplidos`,
      to: "/cierre",
      linkLabel: "Después de la carga",
    });
  }

  return (
    <div className="page">
      <PageHeader
        eyebrow="Vistazo · Postmortem"
        title="Vistazo al postmortem"
        description="Retrospectiva de la carga de Ingeniería Informática UCAB: histórico académico no oficial, análisis por materia, material de estudio e hitos siguientes. Todo se calcula con datos reales."
      />

      <section className="stat-grid stat-grid--six" aria-label="Resumen del postmortem">
        <StatCard
          icon={BookOpen}
          label="Materias de pregrado"
          value={stats.pregradoSubjects}
          hint={stats.pregradoSubjects === 0 ? "Sin materias registradas" : academicHint}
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
          icon={Flag}
          label="Hitos de egreso"
          value={stats.milestonesTotal}
          hint={
            stats.milestonesTotal === 0
              ? "Aún sin hitos registrados"
              : `${stats.milestonesOpen} abiertos · ${stats.milestonesDone} cumplidos`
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

        <aside className="overview-aside" aria-label="Pendientes y próximos hitos">
          <section className="panel">
            <div className="section-head section-head--compact">
              <div>
                <p className="eyebrow">Qué falta</p>
                <h2>Frentes abiertos</h2>
              </div>
            </div>

            {openItems.length === 0 ? (
              <EmptyState icon={CheckCircle2} title="Sin frentes abiertos con los datos actuales">
                <p>
                  Cuando registres materias, material de estudio o hitos, aquí aparecerá lo
                  que falte por cerrar.
                </p>
              </EmptyState>
            ) : (
              <ul className="action-list">
                {openItems.map((item) => (
                  <li key={item.key} className="action-item">
                    <span className="action-item__dot" aria-hidden="true" />
                    <div className="action-item__body">
                      <p className="action-item__title">{item.title}</p>
                      <p className="action-item__detail">{item.detail}</p>
                    </div>
                    <Link
                      to={item.to}
                      className="action-item__link"
                      aria-label={`Ir a ${item.linkLabel}`}
                    >
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="panel">
            <div className="section-head section-head--compact">
              <div>
                <p className="eyebrow">Después de la carga</p>
                <h2>Próximos hitos</h2>
              </div>
            </div>

            {openMilestones.length === 0 ? (
              <EmptyState icon={Flag} title="Sin hitos pendientes registrados">
                <p>
                  Los hitos de TEG, etapa laboral y proyectos se agrupan en{" "}
                  <Link to="/cierre" className="text-link text-link--inline">
                    Después de la carga
                  </Link>
                  .
                </p>
              </EmptyState>
            ) : (
              <ul className="milestone-mini-list">
                {openMilestones.map((milestone) => {
                  const status = MILESTONE_STATUS_META[milestone.status];
                  return (
                    <li key={milestone.id} className="milestone-mini">
                      <div className="milestone-mini__top">
                        <Badge tone={status.tone}>{status.label}</Badge>
                        <span className="milestone-mini__date">
                          {milestone.targetDate
                            ? formatIsoDate(milestone.targetDate)
                            : "Sin fecha objetivo"}
                        </span>
                      </div>
                      <p className="milestone-mini__title">{milestone.title}</p>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}
