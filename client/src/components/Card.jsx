const paddingClasses = {
  none: '',
  sm: 'p-4',
  md: 'p-5 sm:p-6',
  lg: 'p-6 sm:p-8',
};

export default function Card({
  children,
  padding = 'md',
  interactive = false,
  as: Component = 'div',
  className = '',
  ...props
}) {
  const padClass = paddingClasses[padding] ?? paddingClasses.md;
  const interactiveClasses = interactive
    ? 'transition-all duration-200 hover:border-border-strong hover:bg-surface-elevated/70 hover:-translate-y-0.5'
    : '';

  return (
    <Component
      className={`rounded-xl border border-border bg-surface/90 backdrop-blur-sm ${padClass} ${interactiveClasses} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
