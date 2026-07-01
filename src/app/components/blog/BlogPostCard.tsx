import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { Card, CardContent } from '../ui/card'
import { TagList } from '../shared/TagList'
import { ContentMeta } from '../shared/ContentMeta'
import { useLanguage } from '../../context/LanguageContext'
import type { BlogPost } from '../../data/blog'

interface BlogPostCardProps {
  post: BlogPost
  variant?: 'full' | 'compact'
}

export function BlogPostCard({ post, variant = 'full' }: BlogPostCardProps) {
  const { language, pathPrefix, t } = useLanguage()

  const title = language === 'fa' ? post.titleFa : post.titleEn
  const excerpt = language === 'fa' ? post.excerptFa : post.excerptEn

  return (
    <Card className="group story-card hover-sheen border-border/70 bg-portfolio-surface-raised shadow-card card-lift overflow-hidden h-full flex flex-col">
      {post.coverImageUrl && variant === 'full' && (
        <div className="h-48 overflow-hidden relative">
          <img
            src={post.coverImageUrl}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-background/75 via-background/10 to-transparent opacity-80" />
        </div>
      )}
      <CardContent className="pt-5 pb-5 flex flex-col flex-1">
        <ContentMeta
          date={post.date}
          readingTime={post.readingTimeMinutes}
          className="mb-3"
        />

        <Link to={`${pathPrefix}/blog/${post.slug}`}>
          <h3 className="mb-2 leading-snug hover:text-portfolio-accent transition-colors cursor-pointer">
            {title}
          </h3>
        </Link>

        {variant === 'full' && (
          <p className="text-sm text-muted-foreground mb-4 leading-relaxed line-clamp-3">
            {excerpt}
          </p>
        )}

        <div className="flex items-center justify-between gap-3 flex-wrap">
          <TagList tags={post.tags} />
          <Link
            to={`${pathPrefix}/blog/${post.slug}`}
            className="text-sm text-portfolio-accent hover:underline flex items-center gap-1 shrink-0"
          >
            {t('blog.readMore')}
            <ArrowRight size={14} />
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
