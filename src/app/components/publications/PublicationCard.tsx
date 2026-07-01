import { FileText, ExternalLink, Download } from 'lucide-react'
import { Card, CardContent } from '../ui/card'
import { Badge } from '../ui/badge'
import { Button } from '../ui/button'
import { TagList } from '../shared/TagList'
import { useLanguage } from '../../context/LanguageContext'
import type { Publication, PublicationType } from '../../data/publications'

const typeBadgeClasses: Record<PublicationType, string> = {
  journal: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
  conference: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
  'book-chapter': 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
  preprint: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300',
}

interface PublicationCardProps {
  publication: Publication
  variant?: 'full' | 'compact'
  onTagClick?: (tag: string) => void
}

export function PublicationCard({ publication, variant = 'full', onTagClick }: PublicationCardProps) {
  const { language, t } = useLanguage()

  const title = language === 'fa' ? publication.titleFa : publication.titleEn
  const abstract = language === 'fa' ? publication.abstractFa : publication.abstractEn
  const typeLabel = t(`publications.type.${publication.type}`)

  return (
    <Card className="group story-card border-border/70 bg-portfolio-surface-raised shadow-card card-lift overflow-hidden">
      <CardContent className="pt-5 pb-5">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <Badge className={`text-xs font-medium border-0 ${typeBadgeClasses[publication.type]}`}>
            {typeLabel}
          </Badge>
          <span className="text-xs text-muted-foreground">{publication.year}</span>
          {publication.venueShort && (
            <span className="text-xs font-medium text-portfolio-accent">{publication.venueShort}</span>
          )}
        </div>

        <h3 className="mb-2 leading-snug group-hover:text-portfolio-accent transition-colors">
          {title}
        </h3>

        <p className="text-sm text-muted-foreground mb-3 leading-relaxed" dir="ltr">
          {publication.authors.join(', ')}
        </p>

        <p className="text-sm text-muted-foreground mb-3 italic" dir="ltr">
          {publication.venueFull}
          {publication.volumeIssue && `, ${publication.volumeIssue}`}
          {publication.pages && `, ${publication.pages}`}
        </p>

        {variant === 'full' && (
          <p className="text-sm text-muted-foreground mb-4 leading-relaxed line-clamp-3">
            {abstract}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <TagList tags={publication.tags} onTagClick={onTagClick} />

          <div className="flex items-center gap-2 shrink-0">
            {publication.doi && (
              <Button variant="outline" size="sm" className="gap-1.5 h-8 text-xs" asChild>
                <a
                  href={`https://doi.org/${publication.doi}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink size={12} />
                  DOI
                </a>
              </Button>
            )}
            <Button variant="outline" size="sm" className="gap-1.5 h-8 text-xs" asChild>
              <a href={publication.pdfUrl || `${import.meta.env.BASE_URL}downloads/articles/${publication.id}.pdf`} download>
                <Download size={12} />
                {t('publications.pdf')}
              </a>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
