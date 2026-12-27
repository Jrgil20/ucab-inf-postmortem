interface ContentSkeletonProps {
  label?: string;
  lines?: number;
}

/** Skeleton accesible para bloques de contenido Markdown en carga. */
export function ContentSkeleton({
  label = "Cargando contenido…",
  lines = 5,
}: ContentSkeletonProps) {
  const widths = ["100%", "94%", "98%", "86%", "72%", "90%", "64%"];
  return (
    <div className="skeleton-block" role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">{label}</span>
      <div className="skeleton-line skeleton-line--heading" aria-hidden="true" />
      <div className="skeleton-lines" aria-hidden="true">
        {Array.from({ length: lines }, (_, index) => (
          <div
            key={index}
            className="skeleton-line"
            style={{ width: widths[index % widths.length] }}
          />
        ))}
      </div>
    </div>
  );
}

/** Skeleton de página completa para transiciones de rutas diferidas (Suspense). */
export function PageSkeleton() {
  return (
    <div className="page" role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">Cargando página…</span>
      <div className="skeleton-header" aria-hidden="true">
        <div className="skeleton-line skeleton-line--eyebrow" />
        <div className="skeleton-line skeleton-line--title" />
        <div className="skeleton-line" style={{ width: "78%" }} />
        <div className="skeleton-line" style={{ width: "54%" }} />
      </div>
      <div className="panel skeleton-block" aria-hidden="true">
        <div className="skeleton-line skeleton-line--heading" />
        <div className="skeleton-lines">
          <div className="skeleton-line" style={{ width: "100%" }} />
          <div className="skeleton-line" style={{ width: "92%" }} />
          <div className="skeleton-line" style={{ width: "84%" }} />
          <div className="skeleton-line" style={{ width: "68%" }} />
        </div>
      </div>
    </div>
  );
}
