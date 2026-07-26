type SectionLabelProps = {
  number: string
  label: string
  className?: string
}

export function SectionLabel({ number, label, className = "" }: SectionLabelProps) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <span className="label-caps text-warm-dim">{number}</span>
      <span className="h-px w-8 bg-line" aria-hidden />
      <span className="label-caps text-muted">{label}</span>
    </div>
  )
}
