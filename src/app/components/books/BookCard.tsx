import { BookOpen, Download, Star } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import type { Book } from '../../data/books'
import { Button } from '../ui/button'

const coverTheme: Record<Book['theme'], string> = {
  gold: 'from-yellow-950/90 via-yellow-800/70 to-amber-600/50',
  blue: 'from-blue-950/90 via-blue-800/70 to-sky-600/50',
  emerald: 'from-emerald-950/90 via-emerald-800/70 to-teal-600/50',
  violet: 'from-violet-950/90 via-violet-800/70 to-fuchsia-600/50',
  rose: 'from-rose-950/90 via-rose-800/70 to-pink-600/50',
  cyan: 'from-cyan-950/90 via-cyan-800/70 to-blue-500/50',
}

const spineTheme: Record<Book['theme'], string> = {
  gold: 'bg-yellow-800',
  blue: 'bg-blue-800',
  emerald: 'bg-emerald-800',
  violet: 'bg-violet-800',
  rose: 'bg-rose-800',
  cyan: 'bg-cyan-800',
}

interface BookCardProps {
  book: Book
  compact?: boolean
}

export function BookCard({ book, compact = false }: BookCardProps) {
  const { language } = useLanguage()
  const title = language === 'fa' ? book.titleFa : book.titleEn
  const subtitle = language === 'fa' ? book.subtitleFa : book.subtitleEn
  const publisher = language === 'fa' ? book.publisherFa : book.publisherEn
  const edition = language === 'fa' ? book.editionFa : book.editionEn
  const description = language === 'fa' ? book.descriptionFa : book.descriptionEn
  const pagesLabel = language === 'fa' ? `${book.pages} صفحه` : `${book.pages} pages`

  return (
    <article className="group story-card hover-sheen h-full rounded-2xl overflow-hidden shadow-card card-lift">
      <div className={`relative ${compact ? 'h-40' : 'h-48'} bg-gradient-to-br ${coverTheme[book.theme]} flex items-center justify-center overflow-hidden`}>
        <div className={`absolute inset-y-0 end-0 w-7 ${spineTheme[book.theme]} flex items-center justify-center`}>
          <div className="rotate-90 whitespace-nowrap text-[10px] text-white/65 font-medium" dir="auto">
            {publisher}
          </div>
        </div>
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(120deg,transparent,rgba(255,255,255,.16),transparent)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <div className="flex flex-col items-center gap-3 px-10 text-center">
          <BookOpen size={34} className="text-white/38" />
          <div className="text-white/88 text-sm font-semibold leading-relaxed">
            {title}
          </div>
        </div>
        <div aria-hidden className="absolute start-4 top-4 h-0.5 w-14 bg-white/15" />
        <div aria-hidden className="absolute start-4 top-7 h-0.5 w-9 bg-white/15" />
        <div aria-hidden className="absolute start-4 bottom-4 h-0.5 w-12 bg-white/15" />
      </div>

      <div className="p-5">
        <h3 className="mb-1 leading-snug group-hover:text-portfolio-accent transition-colors">
          {title}
        </h3>
        <p className="text-sm text-portfolio-accent mb-3">{subtitle}</p>
        {!compact && (
          <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-3">
            {description}
          </p>
        )}

        <div className="flex items-center justify-between gap-3 border-t border-border/70 pt-4">
          <div className="flex items-center gap-0.5" aria-label="Book rating">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star
                key={index}
                size={12}
                className={index < 4 ? 'text-portfolio-accent fill-portfolio-accent' : 'text-muted-foreground/30'}
              />
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-end gap-2 text-xs text-muted-foreground">
            <span>{edition}</span>
            <span className="text-border">/</span>
            <span dir="ltr">{book.year}</span>
            <span className="text-border">/</span>
            <span>{pagesLabel}</span>
          </div>
        </div>
        <Button variant="outline" size="sm" className="mt-4 w-full gap-2" asChild>
          <a href={book.downloadUrl || `${import.meta.env.BASE_URL}downloads/books/${book.id}.pdf`} download>
            <Download size={14} />
            {language === 'fa' ? 'دانلود کتاب' : 'Download book'}
          </a>
        </Button>
      </div>
    </article>
  )
}
