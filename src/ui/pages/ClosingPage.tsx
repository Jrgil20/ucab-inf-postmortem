import { CheckCircle2, Clock, Flag } from "lucide-react";
import { recapData } from "../../data/recap";
import { getMilestonesByTrack, getOverviewStats } from "../../domain/selectors";
import { formatIsoDate } from "../format";
import { MILESTONE_STATUS_META, TRACK_META, TRACK_ORDER } from "../labels";
import { Badge } from "../components/Badge";
import { ExternalLinkList } from "../components/ExternalLinkList";
import { PageHeader } from "../components/PageHeader";
import { StatCard } from "../components/StatCard";

export function ClosingPage() {
  const stats = getOverviewStats(recapData);
  const grouped = getMilestonesByTrack(recapData);

  return (
    <div className="page">
      <PageHeader
        eyebrow="Después de la carga · TEG y trayectoria"
        title="Hitos de egreso y trayectoria"
        description="Trabajo Especial de Grado, etapa laboral y proyectos. Los hitos se agrupan por tramo; las fechas solo aparecen cuando están registradas."
      />

      <section className="stat-grid stat-grid--three" aria-label="Resumen de hitos">
        <StatCard
          icon={Flag}
          label="Hitos registrados"
          value={stats.milestonesTotal}
          hint="TEG · Etapa laboral · Proyectos"
        />
        <StatCard
          icon={Clock}
          label="Hitos abiertos"
          value={stats.milestonesOpen}
          hint="Pendientes, en curso o bloqueados"
        />
        <StatCard
          icon={CheckCircle2}
          label="Hitos cumplidos"
          value={stats.milestonesDone}
          hint="Marcados como cumplidos"
        />
      </section>

      <div className="track-grid">
        {TRACK_ORDER.map((track) => {
          const meta = TRACK_META[track];
          const items = grouped[track];
          return (
            <section
              key={track}
              className="track panel"
              aria-labelledby={`track-${track}`}
            >
              <div className="track__head">
                <span className="track__code" aria-hidden="true">
                  {meta.code}
                </span>
                <div>
                  <h2 id={`track-${track}`}>{meta.label}</h2>
                  <p>{meta.description}</p>
                </div>
              </div>

              <div className="track__count">
                <Badge tone="neutral">
                  {items.length === 1 ? "1 hito" : `${items.length} hitos`}
                </Badge>
              </div>

              {items.length === 0 ? (
                <div className="track__empty">
                  <p>Sin hitos registrados todavía.</p>
                  <span>Cuando registres un hito de este tramo, aparecerá aquí.</span>
                </div>
              ) : (
                <ol className="milestone-list">
                  {items.map((milestone) => {
                    const status = MILESTONE_STATUS_META[milestone.status];
                    return (
                      <li key={milestone.id} className="milestone card">
                        <div className="milestone__top">
                          <Badge tone={status.tone}>{status.label}</Badge>
                          {milestone.targetDate ? (
                            <span className="milestone__date">
                              Objetivo: {formatIsoDate(milestone.targetDate)}
                            </span>
                          ) : (
                            <span className="milestone__date is-pending">Sin fecha objetivo</span>
                          )}
                        </div>

                        <h3>{milestone.title}</h3>
                        {milestone.description ? <p>{milestone.description}</p> : null}
                        {milestone.notes ? (
                          <p className="milestone__notes">{milestone.notes}</p>
                        ) : null}

                        {milestone.completedAt ? (
                          <p className="milestone__date">
                            Cumplido: {formatIsoDate(milestone.completedAt)}
                          </p>
                        ) : null}

                        {milestone.links && milestone.links.length > 0 ? (
                          <ExternalLinkList links={milestone.links} />
                        ) : null}
                      </li>
                    );
                  })}
                </ol>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
