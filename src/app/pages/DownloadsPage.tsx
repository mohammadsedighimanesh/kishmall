import { Download, FileArchive, FileText } from 'lucide-react'
import { PageHeader } from '../components/shared/PageHeader'
import { Button } from '../components/ui/button'
import { useLanguage } from '../context/LanguageContext'
import { downloads } from '../data/downloads'
import { useCms } from '../context/CmsContext'

export default function DownloadsPage() {
  const { language } = useLanguage()
  const cms = useCms()
  const isFa = language === 'fa'
  const visibleDownloads = cms.isLoaded && !cms.hasError
    ? (cms.downloads ?? []).filter((item) => Boolean(language === 'fa' ? item.title_fa : item.title_en)).map((item) => ({
        id: String(item.id),
        titleEn: String(item.title_en ?? ''),
        titleFa: String(item.title_fa ?? ''),
        descriptionEn: String(item.description_en ?? ''),
        descriptionFa: String(item.description_fa ?? ''),
        type: String(item.file ?? item.external_url ?? '').split('.').pop()?.toUpperCase() || 'FILE',
        size: '',
        updated: '',
        url: String(item.file ?? item.external_url ?? '#'),
      }))
    : downloads

  return (
    <div className="container mx-auto max-w-5xl px-4 py-12">
      <PageHeader
        title={isFa ? 'دانلودها' : 'Downloads'}
        subtitle={isFa ? 'فایل‌ها، منابع آموزشی و مدارک قابل دریافت' : 'Files, learning resources, and documents ready to download'}
      />

      <div className="grid gap-5 md:grid-cols-2">
        {visibleDownloads.map((item) => {
          const Icon = item.type === 'ZIP' ? FileArchive : FileText
          return (
            <article key={item.id} className="story-card card-lift rounded-2xl p-5 md:p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-portfolio-accent-muted text-portfolio-accent">
                  <Icon size={22} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h2 className="text-lg">{isFa ? item.titleFa : item.titleEn}</h2>
                    <span className="soft-chip rounded-full px-2.5 py-1 font-mono text-[11px]">{item.type}</span>
                  </div>
                  {(isFa ? item.descriptionFa : item.descriptionEn) && <p className="mt-2 text-sm leading-7 text-muted-foreground">
                    {isFa ? item.descriptionFa : item.descriptionEn}
                  </p>}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4">
                    {(item.size || item.updated) && <span className="font-mono text-xs text-muted-foreground" dir="ltr">
                      {item.size} · {item.updated}
                    </span>}
                    {item.url && item.url !== '#' && <Button size="sm" className="gap-2" asChild>
                      <a href={item.url} download>
                        <Download size={14} />
                        {isFa ? 'دانلود فایل' : 'Download'}
                      </a>
                    </Button>}
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
