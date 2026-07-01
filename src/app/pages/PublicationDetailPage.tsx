import { useParams, Link } from 'react-router'
import { ArrowLeft, ExternalLink, FileText, Tag } from 'lucide-react'
import { PageHeader } from '../components/shared/PageHeader'
import { TagList } from '../components/shared/TagList'
import { ExternalLinkButton } from '../components/shared/ExternalLinkButton'
import { useLanguage } from '../context/LanguageContext'
import { publications } from '../data/publications'
import { useCms } from '../context/CmsContext'

const typeColors: Record<string, string> = {
  journal: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  conference: 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300',
  'book-chapter': 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
  preprint: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
}

export default function PublicationDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { language, pathPrefix, t } = useLanguage()
  const cms = useCms()

  const cmsPublication = cms.publications?.find((item) => String(item.slug ?? item.id) === id)
  const pub = cms.isLoaded && !cms.hasError
    ? (cmsPublication ? {
        id: String(cmsPublication.slug ?? cmsPublication.id),
        type: 'journal' as const,
        year: Number(cmsPublication.year ?? new Date().getFullYear()),
        titleEn: String(cmsPublication.title_en ?? ''),
        titleFa: String(cmsPublication.title_fa ?? ''),
        authors: Array.isArray(cmsPublication.authors) ? cmsPublication.authors.map(String) : [],
        venueShort: String(cmsPublication.venue ?? ''),
        venueFull: String(cmsPublication.venue ?? ''),
        volumeIssue: '',
        pages: '',
        doi: String(cmsPublication.doi ?? ''),
        pdfUrl: String(cmsPublication.pdf ?? ''),
        abstractEn: String(cmsPublication.abstract_en ?? ''),
        abstractFa: String(cmsPublication.abstract_fa ?? ''),
        tags: Array.isArray(cmsPublication.tags) ? cmsPublication.tags.map(String) : [],
        featured: false,
      } : undefined)
    : publications.find((p) => p.id === id)

  if (!pub) {
    return (
      <div className="container mx-auto max-w-5xl px-4 py-24 text-center">
        <p className="text-muted-foreground">{language === 'fa' ? 'انتشار یافت نشد.' : 'Publication not found.'}</p>
        <Link to={`${pathPrefix}/publications`} className="mt-4 inline-flex items-center gap-2 text-sm text-portfolio-accent hover:underline">
          <ArrowLeft size={14} />
          {t('nav.publications')}
        </Link>
      </div>
    )
  }

  const title = language === 'fa' ? pub.titleFa : pub.titleEn
  const abstract = language === 'fa' ? pub.abstractFa : pub.abstractEn
  const typeLabelMap: Record<string, string> = {
    journal: language === 'fa' ? 'مجله علمی' : 'Journal Article',
    conference: language === 'fa' ? 'کنفرانس' : 'Conference Paper',
    'book-chapter': language === 'fa' ? 'فصل کتاب' : 'Book Chapter',
    preprint: language === 'fa' ? 'پیش‌چاپ' : 'Preprint',
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <Link
        to={`${pathPrefix}/publications`}
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
      >
        <ArrowLeft size={14} />
        {t('nav.publications')}
      </Link>

      <div className="space-y-8">
        <div className="story-card rounded-2xl p-5 md:p-6 space-y-4">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${typeColors[pub.type]}`}>
              {typeLabelMap[pub.type]}
            </span>
            <span className="text-sm text-muted-foreground" dir="ltr">{pub.year}</span>
          </div>

          <h1 className="text-2xl md:text-3xl leading-snug">{title}</h1>

          <p className="text-sm text-muted-foreground leading-relaxed" dir="ltr">
            {pub.authors.join(', ')}
          </p>

          <div className="flex items-center gap-2 text-sm text-muted-foreground rounded-xl bg-background/60 border border-border/70 p-3">
            <FileText size={14} className="shrink-0" />
            <span dir="ltr"><span className="font-medium">{pub.venueShort}</span> — {pub.venueFull}</span>
          </div>
        </div>

        {/* Abstract */}
        {abstract && (
          <div className="story-card rounded-2xl p-6 space-y-3">
            <p className="text-sm font-medium">{t('publications.abstract')}</p>
            <p className="text-sm text-muted-foreground leading-relaxed">{abstract}</p>
          </div>
        )}

        {/* Tags */}
        {pub.tags.length > 0 && (
          <div className="glass-panel rounded-2xl p-4 space-y-2">
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Tag size={14} />
              <span>{language === 'fa' ? 'کلیدواژه‌ها' : 'Keywords'}</span>
            </div>
            <TagList tags={pub.tags} />
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-wrap gap-3 pt-2">
          {pub.doi && (
            <ExternalLinkButton href={`https://doi.org/${pub.doi}`}>DOI</ExternalLinkButton>
          )}
          {pub.pdfUrl && (
            <ExternalLinkButton href={pub.pdfUrl}>{language === 'fa' ? 'دانلود PDF' : 'Download PDF'}</ExternalLinkButton>
          )}
        </div>

        {/* Citation box */}
        <div className="story-card rounded-2xl p-5 space-y-2">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-widest">
            {language === 'fa' ? 'استناد' : 'Citation'}
          </p>
          <pre className="text-xs text-muted-foreground whitespace-pre-wrap leading-relaxed font-mono" dir="ltr">
{`${pub.authors.join(', ')} (${pub.year}). "${pub.titleEn}." ${pub.venueFull}${pub.doi ? `. https://doi.org/${pub.doi}` : ''}`}
          </pre>
        </div>
      </div>
    </div>
  )
}
