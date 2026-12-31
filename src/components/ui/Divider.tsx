import { BotanicalSprig, CoffeeBeanMark } from './BrandGraphics'

export function Divider({ variant = 'hairline', className }: { variant?: 'hairline' | 'bean' | 'sprig'; className?: string }) {
  if (variant === 'hairline') {
    return <hr className={className ? `sk-divider sk-divider--hairline ${className}` : 'sk-divider sk-divider--hairline'} />
  }
  return (
    <div className={className ? `sk-divider ${className}` : 'sk-divider'} role="separator" aria-hidden="true">
      <span className="sk-divider__line" />
      <span className="sk-divider__mark">
        {variant === 'bean' ? <CoffeeBeanMark size={16} /> : <BotanicalSprig size={28} />}
      </span>
      <span className="sk-divider__line" />
    </div>
  )
}
