import { ExternalLink } from 'lucide-react'
import { Button } from '../ui/button'
import { useLanguage } from '../../context/LanguageContext'

interface ExternalLinkButtonProps {
  href: string
  children: React.ReactNode
  variant?: 'default' | 'outline' | 'ghost' | 'secondary'
  size?: 'default' | 'sm' | 'lg' | 'icon'
  className?: string
  icon?: React.ReactNode
}

export function ExternalLinkButton({
  href,
  children,
  variant = 'outline',
  size = 'sm',
  className = '',
  icon,
}: ExternalLinkButtonProps) {
  const { t } = useLanguage()

  return (
    <Button
      variant={variant}
      size={size}
      className={`gap-1.5 ${className}`}
      asChild
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('shared.externalLink')}
      >
        {icon && icon}
        {children}
        <ExternalLink size={12} className="opacity-60 shrink-0" />
      </a>
    </Button>
  )
}
