import { Suspense, useEffect, type MouseEvent } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import {
  BookOpen,
  ExternalLink,
  GraduationCap,
  Info,
  LayoutDashboard,
  NotebookPen,
  Star,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { APP_IDENTITY } from "../domain/identity";
import { PageSkeleton } from "../ui/components/Skeleton";

interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  end?: boolean;
}

const PRIMARY_NAV: NavItem[] = [
  { to: "/", label: "Vistazo", icon: LayoutDashboard, end: true },
  { to: "/periodos", label: "Periodos", icon: BookOpen },
  { to: "/planes", label: "Planes", icon: GraduationCap },
  { to: "/material", label: "Material", icon: NotebookPen },
];

function navLinkClass({ isActive }: { isActive: boolean }): string {
  return `nav-link${isActive ? " is-active" : ""}`;
}

/** Evita que el hash del skip link cambie la ruta del HashRouter. */
function handleSkipToContent(event: MouseEvent<HTMLAnchorElement>) {
  event.preventDefault();
  const main = document.getElementById("contenido");
  if (!main) return;
  main.focus();
  main.scrollIntoView?.();
}

export function Layout() {
  const location = useLocation();
  const primaryNav = PRIMARY_NAV;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="app-shell">
      <a className="skip-link" href="#contenido" onClick={handleSkipToContent}>
        Saltar al contenido
      </a>

      <aside className="sidebar">
        <Link to="/" className="brand" aria-label="ucab-inf-postmortem — ir al vistazo">
          <span className="brand__mark" aria-hidden="true">
            P
          </span>
          <span className="brand__copy">
            <span className="brand__eyebrow">UCAB · Ingeniería Informática</span>
            <span className="brand__name">ucab-inf-postmortem</span>
            <span className="brand__sub">Postmortem · Caracas</span>
          </span>
        </Link>

        <nav className="nav" aria-label="Secciones principales">
          <ol className="nav__list">
            {primaryNav.map((item, index) => {
              const Icon = item.icon;
              return (
                <li key={item.to}>
                  <NavLink to={item.to} end={item.end} className={navLinkClass}>
                    <span className="nav-link__index" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <Icon
                      className="nav-link__icon"
                      size={18}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="nav-link__label">{item.label}</span>
                  </NavLink>
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="sidebar__footer">
          <a
            href={APP_IDENTITY.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="sidebar-star"
          >
            <Star
              className="sidebar-star__icon"
              size={16}
              strokeWidth={1.9}
              aria-hidden="true"
            />
            <span className="sidebar-star__label">Estrella en GitHub</span>
            <ExternalLink
              className="sidebar-star__external"
              size={13}
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </a>
          <NavLink to="/acerca" className={navLinkClass}>
            <Info
              className="nav-link__icon"
              size={17}
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span className="nav-link__label">Acerca</span>
          </NavLink>
        </div>
      </aside>

      <main id="contenido" className="main" tabIndex={-1}>
        <div className="main__inner">
          <Suspense fallback={<PageSkeleton />}>
            <Outlet />
          </Suspense>
        </div>
      </main>
    </div>
  );
}
