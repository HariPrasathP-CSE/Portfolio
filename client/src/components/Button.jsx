import { motion } from 'framer-motion';

const variantClasses = {
  primary:
    'bg-accent text-canvas font-semibold hover:bg-accent-hover shadow-sm shadow-accent/15 border border-transparent',
  secondary:
    'bg-surface-elevated text-ink font-medium border border-border hover:border-border-strong hover:bg-surface-elevated/80',
  outline:
    'bg-transparent text-accent font-medium border border-accent/40 hover:bg-accent/10 hover:border-accent/70',
  ghost:
    'bg-transparent text-ink-muted font-medium border border-transparent hover:text-ink hover:bg-surface-elevated/60',
};

const sizeClasses = {
  sm: 'min-h-9 px-3.5 py-1.5 text-xs gap-1.5 rounded-lg',
  md: 'min-h-10 px-4 py-2 text-sm gap-2 rounded-lg',
  lg: 'min-h-11 px-5 py-2.5 text-sm sm:text-base gap-2.5 rounded-xl',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  external = false,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  disabled = false,
  className = '',
  type = 'button',
  ...props
}) {
  const styles = `${variantClasses[variant] || variantClasses.primary} ${
    sizeClasses[size] || sizeClasses.md
  }`;

  const baseClasses = `inline-flex items-center justify-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:pointer-events-none disabled:opacity-45 cursor-pointer select-none ${styles} ${className}`;

  const content = (
    <>
      {LeftIcon && <LeftIcon className="h-4 w-4 shrink-0" aria-hidden="true" />}
      <span>{children}</span>
      {RightIcon && <RightIcon className="h-4 w-4 shrink-0" aria-hidden="true" />}
    </>
  );

  if (href) {
    const isExternal = external || href.startsWith('http');
    return (
      <motion.a
        whileTap={disabled ? undefined : { scale: 0.98 }}
        href={disabled ? undefined : href}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        aria-disabled={disabled || undefined}
        className={baseClasses}
        {...props}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      whileTap={disabled ? undefined : { scale: 0.98 }}
      type={type}
      disabled={disabled}
      className={baseClasses}
      {...props}
    >
      {content}
    </motion.button>
  );
}
