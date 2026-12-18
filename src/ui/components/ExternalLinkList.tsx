import { ExternalLink } from "lucide-react";

interface ExternalLinkListProps {
  links: ReadonlyArray<{ label: string; url: string }>;
  className?: string;
  ariaLabel?: string;
}

/** Lista uniforme de enlaces externos (abre en pestaña nueva). */
export function ExternalLinkList({
  links,
  className = "link-list",
  ariaLabel,
}: ExternalLinkListProps) {
  return (
    <ul className={className} aria-label={ariaLabel}>
      {links.map((link) => (
        <li key={link.url}>
          <a href={link.url} target="_blank" rel="noreferrer" className="text-link">
            <ExternalLink size={15} aria-hidden="true" /> {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
