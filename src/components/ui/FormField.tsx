import { useId, type InputHTMLAttributes, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react'

interface FieldBaseProps {
  label: string
  hint?: string
  error?: string
  id?: string
}

export function TextField({
  label,
  hint,
  error,
  id,
  className,
  ...props
}: FieldBaseProps & InputHTMLAttributes<HTMLInputElement>) {
  const autoId = useId()
  const fieldId = id ?? autoId
  const describedBy = [hint ? `${fieldId}-hint` : '', error ? `${fieldId}-error` : ''].filter(Boolean).join(' ') || undefined

  return (
    <div className="sk-field">
      <label className="sk-field__label" htmlFor={fieldId}>
        {label}
      </label>
      <input
        id={fieldId}
        className={className ? `sk-field__control ${className}` : 'sk-field__control'}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        {...props}
      />
      {hint && !error && (
        <span className="sk-field__hint" id={`${fieldId}-hint`}>
          {hint}
        </span>
      )}
      {error && (
        <span className="sk-field__error" id={`${fieldId}-error`} role="alert">
          {error}
        </span>
      )}
    </div>
  )
}

export function TextAreaField({
  label,
  hint,
  error,
  id,
  className,
  ...props
}: FieldBaseProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const autoId = useId()
  const fieldId = id ?? autoId
  const describedBy = [hint ? `${fieldId}-hint` : '', error ? `${fieldId}-error` : ''].filter(Boolean).join(' ') || undefined

  return (
    <div className="sk-field">
      <label className="sk-field__label" htmlFor={fieldId}>
        {label}
      </label>
      <textarea
        id={fieldId}
        className={className ? `sk-field__control ${className}` : 'sk-field__control'}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        {...props}
      />
      {hint && !error && (
        <span className="sk-field__hint" id={`${fieldId}-hint`}>
          {hint}
        </span>
      )}
      {error && (
        <span className="sk-field__error" id={`${fieldId}-error`} role="alert">
          {error}
        </span>
      )}
    </div>
  )
}

export function SelectField({
  label,
  hint,
  error,
  id,
  className,
  children,
  ...props
}: FieldBaseProps & SelectHTMLAttributes<HTMLSelectElement>) {
  const autoId = useId()
  const fieldId = id ?? autoId
  const describedBy = [hint ? `${fieldId}-hint` : '', error ? `${fieldId}-error` : ''].filter(Boolean).join(' ') || undefined

  return (
    <div className="sk-field">
      <label className="sk-field__label" htmlFor={fieldId}>
        {label}
      </label>
      <select
        id={fieldId}
        className={className ? `sk-field__control ${className}` : 'sk-field__control'}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        {...props}
      >
        {children}
      </select>
      {hint && !error && (
        <span className="sk-field__hint" id={`${fieldId}-hint`}>
          {hint}
        </span>
      )}
      {error && (
        <span className="sk-field__error" id={`${fieldId}-error`} role="alert">
          {error}
        </span>
      )}
    </div>
  )
}
