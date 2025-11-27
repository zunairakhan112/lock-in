interface LockInLogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'hero';
  className?: string;
}

export function LockInLogo({ size = 'md', className = '' }: LockInLogoProps) {
  const sizeClasses = {
    xs: 'text-sm sm:text-base',
    sm: 'text-xl sm:text-2xl',
    md: 'text-2xl sm:text-3xl lg:text-4xl',
    lg: 'text-4xl sm:text-5xl lg:text-6xl',
    xl: 'text-5xl sm:text-6xl lg:text-8xl',
    hero: 'text-5xl sm:text-7xl lg:text-9xl',
  };

  // Enhanced depth with multiple shadow layers
  const textShadowStyle = `
    1px 1px 0 rgba(220, 38, 38, 0.8),
    2px 2px 0 rgba(220, 38, 38, 0.7),
    3px 3px 0 rgba(220, 38, 38, 0.6),
    4px 4px 0 rgba(220, 38, 38, 0.5),
    5px 5px 0 rgba(220, 38, 38, 0.4),
    6px 6px 0 rgba(220, 38, 38, 0.3),
    7px 7px 0 rgba(220, 38, 38, 0.2),
    8px 8px 0 rgba(220, 38, 38, 0.1),
    -1px -1px 0 rgba(220, 38, 38, 0.3),
    -2px -2px 0 rgba(220, 38, 38, 0.2)
  `;

  return (
    <div
      className={`${sizeClasses[size]} tracking-tighter ${className}`}
      style={{
        fontWeight: 900,
        letterSpacing: '-0.05em',
        textShadow: textShadowStyle,
      }}
    >
      THE LOCK-IN
    </div>
  );
}
