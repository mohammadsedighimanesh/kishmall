import { useMemo, useState } from 'react'
import { PageHeader } from '../components/shared/PageHeader'
import { PublicationCard } from '../components/publications/PublicationCard'
import { PublicationFilter } from '../components/publications/PublicationFilter'
import { EmptyState } from '../components/shared/EmptyState'
import { useLanguage } from '../context/LanguageContext'
import { publications } from '../data/publications'
import type { Publication } from '../data/publications'
import { useCms } from '../context/CmsContext'


export default function PublicationsPage() {
  const { language, t } = useLanguage()
  const cms = useCms()
  const visiblePublications: Publication[] = cms.isLoaded && !cms.hasError
    ? (cms.publications ?? []).filter((item) => Boolean(language === 'fa' ? item.title_fa : item.title_en)).map((item) => ({
        id: String(item.slug ?? item.id),
        type: 'journal',
        year: Number(item.year ?? new Date().getFullYear()),
        titleEn: String(item.title_en ?? ''),
        titleFa: String(item.title_fa ?? ''),
        authors: Array.isArray(item.authors) ? item.authors.map(String) : [],
        venueFull: String(item.venue ?? ''),
        doi: String(item.doi ?? ''),
        pdfUrl: String(item.pdf ?? ''),
        abstractEn: String(item.abstract_en ?? ''),
        abstractFa: String(item.abstract_fa ?? ''),
        tags: Array.isArray(item.tags) ? item.tags.map(String) : [],
        featured: Boolean(item.featured),
      }))
    : publications
  const [filtered, setFiltered] = useState<Publication[]>(visiblePublications)
  const stats = useMemo(() => ({
    total: visiblePublications.length,
    years: new Set(visiblePublications.map((p) => p.year)).size,
  }), [visiblePublications])

  return (
    <div className="container mx-auto max-w-5xl px-4 py-12">
      <PageHeader title={t('publications.title')} subtitle={t('publications.subtitle')}>
        <div className="grid grid-cols-3 gap-3 max-w-lg">
          {[
            { value: stats.total, label: t('nav.publications') },
            { value: stats.years, label: t('shared.year') },
            { value: visiblePublications.reduce((sum, item) => sum + item.tags.length, 0), label: t('shared.tags') },
          ].map((item) => (
            <div key={item.label} className="rounded-xl bg-background/70 border border-border/70 px-3 py-2">
              <div className="text-xl font-semibold text-gradient-accent">{item.value}</div>
              <div className="text-xs text-muted-foreground">{item.label}</div>
            </div>
          ))}
        </div>
      </PageHeader>
      <PublicationFilter onFilter={setFiltered} publications={visiblePublications} />
      <div className="mt-8 space-y-4">
        {filtered.length === 0 ? (
          <EmptyState message={t('publications.empty')} />
        ) : (
          filtered.map((pub) => (
            <PublicationCard key={pub.id} publication={pub} variant="full" />
          ))
        )}
      </div>
    </div>
  )
}
