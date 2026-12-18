import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  children?: ReactNode;
}

export function EmptyState({ icon: Icon, title, children }: EmptyStateProps) {
  return (
    <div className="empty-state">
      <span className="empty-state__icon" aria-hidden="true">
        <Icon size={22} strokeWidth={1.75} />
      </span>
      <div>
        <p className="empty-state__title">{title}</p>
        {children ? <div className="empty-state__body">{children}</div> : null}
      </div>
    </div>
  );
}
