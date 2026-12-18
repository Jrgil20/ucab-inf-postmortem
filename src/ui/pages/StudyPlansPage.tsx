import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { recapData } from "../../data/recap";
import {
  getPeriodsByStudyPlan,
  getStudyPlans,
  isIntensivePeriod,
  isPandemicPeriod,
} from "../../domain/selectors";
import { Badge } from "../components/Badge";
import { ExternalLinkList } from "../components/ExternalLinkList";
import { PageHeader } from "../components/PageHeader";

export function StudyPlansPage() {
  const plans = getStudyPlans(recapData);
  const [searchParams] = useSearchParams();
  const focusPlanId = searchParams.get("plan");

  useEffect(() => {
    if (!focusPlanId) return;
    const target = document.getElementById(focusPlanId);
    if (!target) return;
    // Espera al scrollTo(0, 0) del layout antes de enfocar el plan enlazado.
    const timer = window.setTimeout(() => {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 0);
    return () => window.clearTimeout(timer);
  }, [focusPlanId]);

  return (
    <div className="page">
      <PageHeader
        eyebrow="Trayectoria · Planes de estudio"
        title="Planes de estudio cursados"
        description="Ingeniería Informática UCAB: cuatro planes por los que pasó el estudiante entre 2019-2020 y 2026-2027, incluido el ajuste 2026 vigente en el semestre actual. Cada periodo de pregrado queda asociado al plan vigente y se contrasta con sus fuentes oficiales."
      >
        <div className="badge-row">
          <Badge tone="blue">{plans.length} planes</Badge>
          <Badge tone="neutral">2019 – 2027</Badge>
        </div>
      </PageHeader>

      <div className="plan-stack">
        {plans.map((plan, index) => {
          const periods = getPeriodsByStudyPlan(recapData, plan.id);
          const facts = buildPlanFacts(plan);
          const isFocused = focusPlanId === plan.id;

          return (
            <article
              key={plan.id}
              id={plan.id}
              className={`panel plan-card${isFocused ? " plan-card--focus" : ""}`}
              aria-labelledby={`plan-${plan.id}`}
            >
              <div className="plan-card__head">
                <div>
                  <p className="eyebrow">
                    Plan {index + 1} de {plans.length} · {plan.code}
                  </p>
                  <h2 id={`plan-${plan.id}`}>{plan.name}</h2>
                </div>
                <div className="badge-row">
                  <Badge tone="blue">{plan.shortLabel}</Badge>
                  <Badge tone="green">Cursado</Badge>
                </div>
              </div>

              <dl className="program-facts plan-facts">
                {facts.map((fact) => (
                  <div key={fact.label} className="program-fact">
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>

              <p className="program-summary">{plan.summary}</p>

              {plan.notes && plan.notes.length > 0 ? (
                <div className="program-block">
                  <h3 className="program-block__title">Notas de verificación</h3>
                  <ul className="program-notes">
                    {plan.notes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className="program-block">
                <div className="program-block__head">
                  <h3 className="program-block__title">Periodos cursados en este plan</h3>
                  <span className="section-count">{periods.length}</span>
                </div>
                <ul className="plan-periods">
                  {periods.map((period) => (
                    <li key={period.id} className="plan-period">
                      <span className="plan-period__code">{period.code ?? "—"}</span>
                      <span className="plan-period__label">{period.label}</span>
                      <span className="plan-period__badges">
                        {isIntensivePeriod(period) ? (
                          <Badge tone="amber">Intensivo</Badge>
                        ) : null}
                        {isPandemicPeriod(period) ? <Badge tone="ink">Pandemia</Badge> : null}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="program-block">
                <h3 className="program-block__title">Fuentes oficiales</h3>
                <ExternalLinkList links={plan.sources} className="program-related" />
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

interface PlanFact {
  label: string;
  value: string;
}

function buildPlanFacts(plan: (typeof recapData.studyPlans)[number]): PlanFact[] {
  const facts: PlanFact[] = [
    { label: "Aprobación / norma", value: plan.approval },
    {
      label: "Vigencia",
      value: plan.effectiveTo
        ? `${plan.effectiveFrom} – ${plan.effectiveTo}`
        : `Desde ${plan.effectiveFrom.toLowerCase()}`,
    },
  ];
  if (plan.semesters !== undefined) {
    facts.push({
      label: "Duración",
      value: `${plan.semesters} semestres`,
    });
  }
  if (plan.totalCredits !== undefined) {
    facts.push({ label: "Unidades de crédito", value: `${plan.totalCredits} UC` });
  }
  return facts;
}
