const variantClasses = {
  default: 'border-border bg-surface-elevated/80 text-ink-muted',
  accent: 'border-accent/30 bg-accent/10 text-accent',
  mono: 'border-border-strong bg-canvas/80 font-mono text-ink-muted',
};

export default function Badge({
  children,
  variant = 'default',
  icon: Icon,
  className = '',
}) {
  const styles = variantClasses[variant] || variantClasses.default;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium tracking-tight ${styles} ${className}`}
    >
      {Icon && <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
      <span>{children}</span>
    </span>
  );
}
