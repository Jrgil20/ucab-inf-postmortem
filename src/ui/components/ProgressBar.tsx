interface ProgressBarProps {
  value: number;
  tone?: "blue" | "gold" | "green";
  label: string;
}

export function ProgressBar({ value, tone = "blue", label }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));
  return (
    <div
      className="progress"
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={clamped}
    >
      <span
        className={`progress__fill progress__fill--${tone}`}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
