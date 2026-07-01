import { PageHeader } from '../components/shared/PageHeader'
import { BookCard } from '../components/books/BookCard'
import { useLanguage } from '../context/LanguageContext'
import { books } from '../data/books'
import { useCms } from '../context/CmsContext'
import type { Book } from '../data/books'

export default function BooksPage() {
  const { language, t } = useLanguage()
  const cms = useCms()
  const visibleBooks: Book[] = cms.isLoaded && !cms.hasError
    ? (cms.books ?? []).filter((item) => Boolean(language === 'fa' ? item.title_fa : item.title_en)).map((item) => ({
        id: String(item.slug ?? item.id),
        titleEn: String(item.title_en ?? ''),
        titleFa: String(item.title_fa ?? ''),
        subtitleEn: String(item.subtitle_en ?? ''),
        subtitleFa: String(item.subtitle_fa ?? ''),
        publisherEn: String(item.publisher_en ?? ''),
        publisherFa: String(item.publisher_fa ?? ''),
        year: String(item.year ?? ''),
        editionEn: '',
        editionFa: '',
        pages: 0,
        descriptionEn: String(item.description_en ?? ''),
        descriptionFa: String(item.description_fa ?? ''),
        downloadUrl: String(item.file ?? ''),
        featured: false,
        theme: 'blue',
      }))
    : books

  return (
    <div className="container mx-auto max-w-6xl px-4 py-12">
      <PageHeader
        title={t('books.title')}
        subtitle={t('books.subtitle')}
      >
        <div className="grid grid-cols-3 gap-3 max-w-lg">
          <div className="rounded-xl bg-background/70 border border-border/70 px-3 py-2">
            <div className="text-xl font-semibold text-gradient-accent">{visibleBooks.length}</div>
            <div className="text-xs text-muted-foreground">{t('books.stats.total')}</div>
          </div>
          <div className="rounded-xl bg-background/70 border border-border/70 px-3 py-2">
            <div className="text-xl font-semibold text-gradient-accent">{visibleBooks.length}</div>
            <div className="text-xs text-muted-foreground">{t('books.stats.featured')}</div>
          </div>
          <div className="rounded-xl bg-background/70 border border-border/70 px-3 py-2">
            <div className="text-xl font-semibold text-gradient-accent">
              {Math.round(visibleBooks.reduce((sum, book) => sum + book.pages, 0) / 100) / 10}k
            </div>
            <div className="text-xs text-muted-foreground">{language === 'fa' ? 'صفحه' : 'pages'}</div>
          </div>
        </div>
      </PageHeader>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleBooks.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  )
}
