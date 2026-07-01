import { useLocation } from 'react-router'
import {
  BookOpen,
  BriefcaseBusiness,
  Download,
  FileText,
  FolderKanban,
  Mail,
  PenTool,
  UserRound,
  type LucideIcon,
} from 'lucide-react'
import { useCms } from '../../context/CmsContext'
import { useLanguage } from '../../context/LanguageContext'
import { getPageKey } from '../../utils/pageKey'

interface PageHeaderProps {
  title: string
  subtitle?: string
  className?: string
  children?: React.ReactNode
}

interface PageIdentity {
  icon: LucideIcon
  titleKey: string
  eyebrowEn: string
  eyebrowFa: string
  signal: string
  motifsEn: string[]
  motifsFa: string[]
}

const pageIdentities: Record<string, PageIdentity> = {
  about: { icon: UserRound, titleKey: 'nav.about', eyebrowEn: 'Personal journey', eyebrowFa: 'مسیر شخصی', signal: '01', motifsEn: ['Story', 'Education', 'Milestones'], motifsFa: ['داستان', 'تحصیلات', 'نقاط عطف'] },
  articles: { icon: FileText, titleKey: 'nav.publications', eyebrowEn: 'Research archive', eyebrowFa: 'آرشیو پژوهش', signal: '02', motifsEn: ['Evidence', 'Methods', 'Findings'], motifsFa: ['شواهد', 'روش‌ها', 'یافته‌ها'] },
  projects: { icon: FolderKanban, titleKey: 'nav.projects', eyebrowEn: 'Selected work', eyebrowFa: 'کارهای منتخب', signal: '03', motifsEn: ['Build', 'Measure', 'Improve'], motifsFa: ['ساخت', 'سنجش', 'بهبود'] },
  books: { icon: BookOpen, titleKey: 'nav.books', eyebrowEn: 'Published works', eyebrowFa: 'آثار منتشرشده', signal: '04', motifsEn: ['Ideas', 'Chapters', 'Knowledge'], motifsFa: ['ایده‌ها', 'فصل‌ها', 'دانش'] },
  downloads: { icon: Download, titleKey: 'nav.downloads', eyebrowEn: 'Resource library', eyebrowFa: 'کتابخانه منابع', signal: '05', motifsEn: ['Files', 'Resources', 'Open access'], motifsFa: ['فایل‌ها', 'منابع', 'دسترسی آزاد'] },
  blog: { icon: PenTool, titleKey: 'nav.blog', eyebrowEn: 'Notes and ideas', eyebrowFa: 'یادداشت‌ها و ایده‌ها', signal: '06', motifsEn: ['Notes', 'Tutorials', 'Reflection'], motifsFa: ['یادداشت', 'آموزش', 'تأمل'] },
  cv: { icon: BriefcaseBusiness, titleKey: 'nav.cv', eyebrowEn: 'Professional record', eyebrowFa: 'سوابق حرفه‌ای', signal: '07', motifsEn: ['Experience', 'Skills', 'Impact'], motifsFa: ['تجربه', 'مهارت', 'اثرگذاری'] },
  contact: { icon: Mail, titleKey: 'nav.contact', eyebrowEn: 'Start a conversation', eyebrowFa: 'شروع گفتگو', signal: '08', motifsEn: ['Connect', 'Collaborate', 'Create'], motifsFa: ['ارتباط', 'همکاری', 'خلق'] },
}

export function PageHeader({ title, subtitle, className = '', children }: PageHeaderProps) {
  const cms = useCms()
  const { sections } = cms
  const { language, t } = useLanguage()
  const location = useLocation()
  const pageKey = getPageKey(location.pathname)
  const managed = sections?.find((section) => section.page === pageKey && section.region === 'header')
  const identity = pageIdentities[pageKey]
  const Icon = identity?.icon ?? FileText
  // The route is the source of truth for page identity. This prevents a stale
  // or duplicated CMS header from labeling every page as Home.
  const pageTitle = identity ? t(identity.titleKey) : title
  const managedSubtitle = String(
    language === 'fa'
      ? managed?.subtitle_fa ?? ((!cms.isLoaded || cms.hasError) ? subtitle ?? '' : '')
      : managed?.subtitle_en ?? ((!cms.isLoaded || cms.hasError) ? subtitle ?? '' : '')
  )
  const eyebrow = identity
    ? (language === 'fa' ? identity.eyebrowFa : identity.eyebrowEn)
    : (language === 'fa' ? 'بخش سایت' : 'Portfolio section')

  return (
    <header
      data-page={pageKey}
      className={`page-identity-header relative mb-10 overflow-hidden rounded-2xl border border-border/70 bg-hero-gradient px-5 py-7 shadow-card md:px-9 md:py-10 ${className}`}
    >
      <div aria-hidden className="absolute inset-0 bg-grid-faint opacity-30 pointer-events-none" />
      <div aria-hidden className="page-header-orbit pointer-events-none absolute -end-16 -top-24 h-72 w-72 rounded-full border border-portfolio-accent/20" />
      <div aria-hidden className="pointer-events-none absolute end-16 top-8 hidden h-24 w-40 opacity-50 md:block">
        {[0, 1, 2, 3].map((bar) => (
          <span
            key={bar}
            className="absolute bottom-0 w-1 rounded-full bg-portfolio-accent/60"
            style={{ insetInlineStart: `${bar * 28 + 8}px`, height: `${28 + ((bar + Number(identity?.signal ?? 1)) % 4) * 14}px` }}
          />
        ))}
      </div>

      <div className="relative grid items-center gap-7 md:grid-cols-[minmax(0,1fr)_11rem]">
        <div className="animate-rise">
          <div className="mb-4 flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-portfolio-accent/25 bg-portfolio-accent-muted text-portfolio-accent shadow-soft">
              <Icon size={16} strokeWidth={1.8} aria-hidden />
            </span>
            <span className="font-mono text-[0.68rem] font-medium uppercase text-muted-foreground">
              {eyebrow}
            </span>
            <span aria-hidden className="h-px w-10 bg-portfolio-accent/60" />
            <span aria-hidden className="font-mono text-[0.65rem] text-portfolio-accent/75">
              {identity?.signal ?? '00'}
            </span>
          </div>
          <h1 className="mb-3 max-w-3xl">{pageTitle}</h1>
          {managedSubtitle && (
            <p className="max-w-2xl leading-relaxed text-muted-foreground" dangerouslySetInnerHTML={{ __html: managedSubtitle }} />
          )}
          {identity && <div className="mt-5 flex flex-wrap gap-2">
            {(language === 'fa' ? identity.motifsFa : identity.motifsEn).map((motif) => (
              <span key={motif} className="soft-chip rounded-full px-2.5 py-1 font-mono text-[0.65rem]">{motif}</span>
            ))}
          </div>}
          {children && <div className="mt-5">{children}</div>}
        </div>

        <div aria-hidden className="page-header-emblem relative hidden aspect-square place-items-center md:grid">
          <div className="absolute inset-4 rotate-6 rounded-2xl border border-portfolio-accent/20 bg-portfolio-accent-muted" />
          <div className="relative grid h-24 w-24 place-items-center rounded-2xl border border-portfolio-accent/30 bg-card/65 text-portfolio-accent shadow-elevated backdrop-blur-md">
            <Icon size={39} strokeWidth={1.35} />
            <span className="absolute -bottom-3 rounded-md border border-border bg-background px-2 py-1 font-mono text-[0.62rem] text-muted-foreground">
              /{pageKey}
            </span>
          </div>
        </div>
      </div>
    </header>
  )
}
