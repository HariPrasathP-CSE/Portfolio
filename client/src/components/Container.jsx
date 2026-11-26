const sizeClasses = {
  narrow: 'max-w-3xl',
  default: 'max-w-5xl',
  wide: 'max-w-6xl',
};

export default function Container({
  children,
  size = 'default',
  as: Component = 'div',
  className = '',
}) {
  const maxWidth = sizeClasses[size] || sizeClasses.default;

  return (
    <Component className={`mx-auto w-full px-4 sm:px-6 lg:px-8 ${maxWidth} ${className}`}>
      {children}
    </Component>
  );
}
