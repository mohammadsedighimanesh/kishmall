import { useState, useMemo } from 'react'
import { Search } from 'lucide-react'
import { Input } from '../components/ui/input'
import { PageHeader } from '../components/shared/PageHeader'
import { BlogPostCard } from '../components/blog/BlogPostCard'
import { EmptyState } from '../components/shared/EmptyState'
import { useLanguage } from '../context/LanguageContext'
import { blogPosts } from '../data/blog'
import { useCms } from '../context/CmsContext'
import type { BlogPost } from '../data/blog'

export default function BlogPage() {
  const { language, t } = useLanguage()
  const cms = useCms()
  const visiblePosts: BlogPost[] = cms.isLoaded && !cms.hasError
    ? (cms.blog ?? []).filter((item) => Boolean(language === 'fa' ? item.title_fa : item.title_en)).map((item) => ({
        slug: String(item.slug ?? item.id),
        titleEn: String(item.title_en ?? ''),
        titleFa: String(item.title_fa ?? ''),
        excerptEn: String(item.excerpt_en ?? ''),
        excerptFa: String(item.excerpt_fa ?? ''),
        contentEn: String(item.body_en ?? ''),
        contentFa: String(item.body_fa ?? ''),
        date: String(item.published_at ?? ''),
        tags: [],
        coverImageUrl: String(item.cover ?? ''),
        readingTimeMinutes: 1,
        featured: false,
      }))
    : blogPosts
  const [search, setSearch] = useState('')
  const [activeTag, setActiveTag] = useState<string | null>(null)

  const allTags = useMemo(() => {
    const set = new Set<string>()
    visiblePosts.forEach((p) => p.tags.forEach((tag) => set.add(tag)))
    return Array.from(set)
  }, [visiblePosts])

  const filtered = useMemo(() => {
    return visiblePosts.filter((post) => {
      const title = language === 'fa' ? post.titleFa : post.titleEn
      const excerpt = language === 'fa' ? post.excerptFa : post.excerptEn
      const matchesSearch =
        !search ||
        title.toLowerCase().includes(search.toLowerCase()) ||
        excerpt.toLowerCase().includes(search.toLowerCase())
      const matchesTag = !activeTag || post.tags.includes(activeTag)
      return matchesSearch && matchesTag
    })
  }, [search, activeTag, language, visiblePosts])

  return (
    <div className="container mx-auto max-w-6xl px-4 py-12">
      <PageHeader title={t('blog.title')} subtitle={t('blog.subtitle')} />

      {/* Search + tag filter */}
      <div className="glass-panel mt-8 mb-8 space-y-4 rounded-2xl p-4">
        <div className="relative max-w-md">
          <Search size={16} className="absolute start-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder={language === 'fa' ? 'جستجو در نوشته‌ها...' : 'Search posts...'}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="ps-9"
            dir="auto"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveTag(null)}
            className={`px-3 py-1 rounded-full text-xs transition-colors ${
              activeTag === null
                ? 'bg-portfolio-accent text-portfolio-accent-fg shadow-accent-glow'
                : 'soft-chip hover:text-foreground'
            }`}
          >
            {language === 'fa' ? 'همه' : 'All'}
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag === activeTag ? null : tag)}
              className={`px-3 py-1 rounded-full text-xs transition-colors ${
                activeTag === tag
                  ? 'bg-portfolio-accent text-portfolio-accent-fg shadow-accent-glow'
                  : 'soft-chip hover:text-foreground'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState message={t('blog.empty')} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((post) => (
            <BlogPostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}
