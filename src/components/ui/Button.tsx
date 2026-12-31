import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router-dom'

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'icon'

function buttonClass(variant: ButtonVariant, size?: 'sm' | 'mobile', loading?: boolean, className?: string) {
  return [
    'sk-btn',
    `sk-btn--${variant}`,
    size === 'sm' ? 'sk-btn--sm' : '',
    size === 'mobile' ? 'sk-btn--mobile' : '',
    loading ? 'is-loading' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ')
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: 'sm' | 'mobile'
  loading?: boolean
}

export function Button({
  variant = 'primary',
  size,
  loading = false,
  disabled,
  className,
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClass(variant, size, loading, className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && <span className="sk-spinner" aria-hidden="true" />}
      {children}
    </button>
  )
}

export interface ButtonLinkProps extends LinkProps {
  variant?: ButtonVariant
  size?: 'sm' | 'mobile'
  children: ReactNode
}

export function ButtonLink({ variant = 'primary', size, className, children, ...props }: ButtonLinkProps) {
  return (
    <Link className={buttonClass(variant, size, false, className)} {...props}>
      {children}
    </Link>
  )
}

export interface ExternalButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string
  variant?: ButtonVariant
  size?: 'sm' | 'mobile'
  showArrow?: boolean
  children: ReactNode
}

export function ExternalButtonLink({
  href,
  variant = 'primary',
  size,
  showArrow = true,
  className,
  children,
  ...props
}: ExternalButtonLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={buttonClass(variant, size, false, className)}
      {...props}
    >
      <span>{children}</span>
      {showArrow && <span className="link-arrow" aria-hidden="true">↗</span>}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}
