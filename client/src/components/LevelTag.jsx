const levelConfig = {
  intermediate: {
    label: 'Intermediate',
    badgeClass: 'border-accent/40 bg-accent/15 text-accent',
    dotClass: 'bg-accent',
  },
  beginner: {
    label: 'Beginner',
    badgeClass: 'border-border-strong bg-surface-elevated text-ink-muted',
    dotClass: 'bg-ink-subtle',
  },
  learning: {
    label: 'Learning',
    badgeClass: 'border-accent/30 border-dashed bg-accent/5 text-accent-hover font-mono',
    dotClass: 'bg-accent/80',
  },
};

export default function LevelTag({ level = 'Beginner', className = '' }) {
  const key = String(level).trim().toLowerCase();
  const config = levelConfig[key] || {
    label: level,
    badgeClass: 'border-border bg-surface-elevated text-ink-muted',
    dotClass: 'bg-ink-subtle',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${config.badgeClass} ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${config.dotClass}`} aria-hidden="true" />
      <span>{config.label}</span>
    </span>
  );
}
