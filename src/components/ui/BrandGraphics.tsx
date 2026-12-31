import type { ReactNode } from 'react'

export function CoffeeBeanMark({ size = 16, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <ellipse cx="12" cy="12" rx="7" ry="10" transform="rotate(-24 12 12)" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9.5 4.2c1.2 4 3.8 5.2 4.4 8.2.5 2.5-.2 5-1.3 7.3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export function SteamWisp({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path d="M11 26c-2.5-4.5 2.5-6.5 0-11s2.5-6.5 0-9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M18 26c-2.5-4.5 2.5-6.5 0-11s2.5-6.5 0-9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
      <path d="M24 24c-2-3.5 2-5.5 0-9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" opacity="0.45" />
    </svg>
  )
}

export function CoffeeRingMark({ size = 180, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      className={className ? `sk-ring-watermark ${className}` : 'sk-ring-watermark'}
      aria-hidden="true"
    >
      <circle cx="100" cy="100" r="78" stroke="currentColor" strokeWidth="2.5" strokeDasharray="18 6 95 10" />
      <circle cx="102" cy="99" r="73" stroke="currentColor" strokeWidth="1" opacity="0.55" />
    </svg>
  )
}

export function BotanicalSprig({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 18C12 16 21 12 32 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M12 15c-1-4 1.5-7 5-7 0 3.5-2 6-5 7Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M19 12c2.5 1.5 4.5 3.5 5 6.5-3.5-.5-5.5-2.5-5-6.5Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M23 10c-.5-3.5 1.5-6 4.5-6.5 0 3-1.5 5.5-4.5 6.5Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  )
}

export function ArchFrame({
  children,
  double = false,
  className,
}: {
  children: ReactNode
  double?: boolean
  className?: string
}) {
  const classes = ['sk-arch-frame', double ? 'sk-arch-frame--double' : '', className ?? ''].filter(Boolean).join(' ')
  return (
    <div className={classes}>
      {double ? <div className="sk-arch-inner">{children}</div> : children}
    </div>
  )
}
