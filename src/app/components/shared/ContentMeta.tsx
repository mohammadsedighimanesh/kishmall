import { Calendar, Clock, User } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'

interface ContentMetaProps {
  date?: string
  readingTime?: number
  authors?: string[]
  className?: string
}

export function ContentMeta({ date, readingTime, authors, className = '' }: ContentMetaProps) {
  const { t } = useLanguage()

  const formatDate = (dateStr: string) => {
    try {
      return new Date(dateStr).toLocaleDateString('en-GB', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    } catch {
      return dateStr
    }
  }

  return (
    <div className={`flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground ${className}`}>
      {date && (
        <span className="flex items-center gap-1.5">
          <Calendar size={14} />
          {formatDate(date)}
        </span>
      )}
      {readingTime && (
        <span className="flex items-center gap-1.5">
          <Clock size={14} />
          {readingTime} {t('blog.readingTime')}
        </span>
      )}
      {authors && authors.length > 0 && (
        <span className="flex items-center gap-1.5">
          <User size={14} />
          {authors.join(', ')}
        </span>
      )}
    </div>
  )
}
