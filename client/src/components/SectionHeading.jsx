export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = '',
}) {
  const isCentered = align === 'center';

  return (
    <div
      className={`space-y-3 ${
        isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left'
      } ${className}`}
    >
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2 font-mono text-xs tracking-widest uppercase text-accent ${
            isCentered ? 'justify-center' : ''
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
      )}

      <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-4xl">
        {title}
      </h2>

      {subtitle && (
        <p className="text-sm leading-relaxed text-ink-muted sm:text-base">{subtitle}</p>
      )}
    </div>
  );
}
