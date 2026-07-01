import { Badge } from '../ui/badge'

interface TagListProps {
  tags: string[]
  className?: string
  onTagClick?: (tag: string) => void
  selectedTags?: string[]
}

export function TagList({ tags, className = '', onTagClick, selectedTags = [] }: TagListProps) {
  if (tags.length === 0) return null

  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {tags.map((tag) => {
        const isSelected = selectedTags.includes(tag)
        return (
          <Badge
            key={tag}
            variant={isSelected ? 'default' : 'secondary'}
            className={`
              text-xs cursor-default transition-all duration-200 border border-transparent
              ${onTagClick ? 'cursor-pointer hover:bg-portfolio-accent hover:text-portfolio-accent-fg hover:border-portfolio-accent hover:-translate-y-0.5 hover:shadow-sm' : ''}
              ${isSelected ? 'bg-portfolio-accent text-portfolio-accent-fg shadow-sm' : ''}
            `}
            onClick={onTagClick ? () => onTagClick(tag) : undefined}
          >
            {tag}
          </Badge>
        )
      })}
    </div>
  )
}
