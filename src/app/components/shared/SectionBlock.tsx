interface SectionBlockProps {
  title?: string
  subtitle?: string
  children: React.ReactNode
  className?: string
  titleRight?: React.ReactNode
  hidden?: boolean
}

export function SectionBlock({ title, subtitle, children, className = '', titleRight, hidden = false }: SectionBlockProps) {
  if (hidden) return null

  return (
    <section className={`mb-16 ${className}`}>
      {(title || titleRight) && (
        <div className="flex items-end justify-between mb-6 pb-3 border-b border-border/70">
          <div className="flex items-center gap-3">
            <span aria-hidden className="hidden sm:block w-1 h-7 rounded-full bg-accent-gradient" />
            <div>
              {title && <h2 className="tracking-tight">{title}</h2>}
              {subtitle && <p className="text-sm text-muted-foreground mt-0.5">{subtitle}</p>}
            </div>
          </div>
          {titleRight && <div className="shrink-0">{titleRight}</div>}
        </div>
      )}
      {children}
    </section>
  )
}
