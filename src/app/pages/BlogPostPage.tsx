import { useParams, Link } from 'react-router'
import { ArrowLeft } from 'lucide-react'
import { ContentMeta } from '../components/shared/ContentMeta'
import { TagList } from '../components/shared/TagList'
import { useLanguage } from '../context/LanguageContext'
import { blogPosts } from '../data/blog'
import { useCms } from '../context/CmsContext'

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>()
  const { language, pathPrefix, t } = useLanguage()
  const cms = useCms()

  const cmsPost = cms.blog?.find((item) => String(item.slug ?? item.id) === slug)
  const post = cms.isLoaded && !cms.hasError
    ? (cmsPost ? {
        slug: String(cmsPost.slug ?? cmsPost.id),
        titleEn: String(cmsPost.title_en ?? ''),
        titleFa: String(cmsPost.title_fa ?? ''),
        excerptEn: String(cmsPost.excerpt_en ?? ''),
        excerptFa: String(cmsPost.excerpt_fa ?? ''),
        contentEn: String(cmsPost.body_en ?? ''),
        contentFa: String(cmsPost.body_fa ?? ''),
        date: String(cmsPost.published_at ?? ''),
        tags: [],
        coverImageUrl: String(cmsPost.cover ?? ''),
        readingTimeMinutes: 1,
        featured: false,
      } : undefined)
    : blogPosts.find((p) => p.slug === slug)

  if (!post) {
    return (
      <div className="container mx-auto max-w-3xl px-4 py-24 text-center">
        <p className="text-muted-foreground">{language === 'fa' ? 'نوشته یافت نشد.' : 'Post not found.'}</p>
        <Link to={`${pathPrefix}/blog`} className="mt-4 inline-flex items-center gap-2 text-sm text-portfolio-accent hover:underline">
          <ArrowLeft size={14} />
          {t('nav.blog')}
        </Link>
      </div>
    )
  }

  const title = language === 'fa' ? post.titleFa : post.titleEn
  const content = language === 'fa' ? post.contentFa : post.contentEn

  return (
    <div className="container mx-auto max-w-3xl px-4 py-12">
      <Link
        to={`${pathPrefix}/blog`}
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
      >
        <ArrowLeft size={14} />
        {t('nav.blog')}
      </Link>

      {/* Cover image */}
      {post.coverImageUrl && (
        <div className="relative w-full h-56 md:h-80 rounded-2xl overflow-hidden mb-8 bg-muted shadow-floating">
          <img src={post.coverImageUrl} alt={title} className="w-full h-full object-cover" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent" />
        </div>
      )}

      <article className="space-y-8">
        <header className="story-card rounded-2xl p-5 md:p-6 space-y-4">
          <h1 className="text-2xl md:text-3xl leading-snug">{title}</h1>
          <ContentMeta
            date={post.date}
            readingTime={post.readingTimeMinutes}
          />
          {post.tags.length > 0 && <TagList tags={post.tags} />}
        </header>

        {/* Blog content rendered as HTML */}
        <div
          className="prose prose-sm max-w-none text-foreground
            story-card rounded-2xl p-5 md:p-7
            prose-headings:font-medium prose-headings:text-foreground
            prose-p:text-muted-foreground prose-p:leading-relaxed
            prose-a:text-portfolio-accent prose-a:no-underline hover:prose-a:underline
            prose-code:text-sm prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:font-mono
            prose-pre:bg-[#0d1117] prose-pre:rounded-lg prose-pre:overflow-x-auto
            prose-blockquote:border-s-portfolio-accent prose-blockquote:text-muted-foreground
            prose-strong:text-foreground"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      </article>
    </div>
  )
}
