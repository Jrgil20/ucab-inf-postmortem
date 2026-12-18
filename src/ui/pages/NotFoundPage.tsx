import { Link } from "react-router-dom";
import { ArrowLeft, Compass } from "lucide-react";

interface NotFoundPageProps {
  title?: string;
  message?: string;
}

export function NotFoundPage({
  title = "No encontramos esa página",
  message = "La ruta no existe dentro de ucab-inf-postmortem.",
}: NotFoundPageProps) {
  return (
    <div className="page">
      <div className="panel not-found">
        <span className="not-found__icon" aria-hidden="true">
          <Compass size={26} strokeWidth={1.75} />
        </span>
        <p className="eyebrow">ucab-inf-postmortem · 404</p>
        <h1 className="not-found__title">{title}</h1>
        <p className="not-found__message">{message}</p>
        <Link to="/" className="btn btn--primary">
          <ArrowLeft size={16} aria-hidden="true" /> Volver al vistazo
        </Link>
      </div>
    </div>
  );
}
