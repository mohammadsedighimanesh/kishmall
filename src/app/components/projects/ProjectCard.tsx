import { Github, Globe, FileText, BookOpen, ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { Card, CardContent } from '../ui/card'
import { Badge } from '../ui/badge'
import { Button } from '../ui/button'
import { useLanguage } from '../../context/LanguageContext'
import type { Project, ProjectCategory } from '../../data/projects'

const categoryBadgeClasses: Record<ProjectCategory, string> = {
  research: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
  'open-source': 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300',
  teaching: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
  industry: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
}

const categoryLabelsEn: Record<ProjectCategory, string> = {
  research: 'Research',
  'open-source': 'Open Source',
  teaching: 'Teaching',
  industry: 'Industry',
}
const categoryLabelsFa: Record<ProjectCategory, string> = {
  research: 'پژوهش',
  'open-source': 'متن‌باز',
  teaching: 'آموزش',
  industry: 'صنعت',
}

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { language, pathPrefix, t } = useLanguage()

  const title = language === 'fa' ? project.titleFa : project.titleEn
  const description = language === 'fa' ? project.descriptionFa : project.descriptionEn
  const categoryLabel = language === 'fa' ? categoryLabelsFa[project.category] : categoryLabelsEn[project.category]

  return (
    <Card className="group story-card hover-sheen border-border/70 bg-portfolio-surface-raised shadow-card card-lift h-full flex flex-col overflow-hidden">
      {project.imageUrl && (
        <div className="relative h-48 overflow-hidden">
          <img
            src={project.imageUrl}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/15 to-transparent opacity-80" />
          <div className="absolute bottom-3 start-3 flex items-center gap-2">
            <Badge className={`text-xs font-medium border-0 shadow-sm ${categoryBadgeClasses[project.category]}`}>
              {categoryLabel}
            </Badge>
            <span className="rounded-full bg-background/80 px-2 py-1 text-xs text-muted-foreground backdrop-blur">
              {project.year}
            </span>
          </div>
        </div>
      )}
      <CardContent className="pt-5 pb-5 flex flex-col flex-1">
        {!project.imageUrl && (
          <div className="flex items-center gap-2 mb-3">
            <Badge className={`text-xs font-medium border-0 ${categoryBadgeClasses[project.category]}`}>
              {categoryLabel}
            </Badge>
            <span className="text-xs text-muted-foreground">{project.year}</span>
          </div>
        )}

        <h3 className="mb-2 leading-snug group-hover:text-portfolio-accent transition-colors">{title}</h3>
        <p className="text-sm text-muted-foreground mb-4 leading-relaxed flex-1">{description}</p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="text-xs px-2 py-0.5 rounded-md bg-portfolio-accent-muted text-foreground/80 font-mono"
              dir="ltr"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 4 && (
            <span className="text-xs text-muted-foreground px-1">+{project.techStack.length - 4}</span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {project.links.github && (
            <Button variant="outline" size="sm" className="h-8 text-xs gap-1.5" asChild>
              <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                <Github size={12} />
                {t('projects.links.github')}
              </a>
            </Button>
          )}
          {project.links.demo && (
            <Button variant="outline" size="sm" className="h-8 text-xs gap-1.5" asChild>
              <a href={project.links.demo} target="_blank" rel="noopener noreferrer">
                <Globe size={12} />
                {t('projects.links.demo')}
              </a>
            </Button>
          )}
          {project.links.paper && (
            <Button variant="outline" size="sm" className="h-8 text-xs gap-1.5" asChild>
              <a href={project.links.paper} target="_blank" rel="noopener noreferrer">
                <FileText size={12} />
                {t('projects.links.paper')}
              </a>
            </Button>
          )}
          {project.links.docs && (
            <Button variant="outline" size="sm" className="h-8 text-xs gap-1.5" asChild>
              <a href={project.links.docs} target="_blank" rel="noopener noreferrer">
                <BookOpen size={12} />
                {t('projects.links.docs')}
              </a>
            </Button>
          )}
          <Button variant="ghost" size="sm" className="h-8 text-xs gap-1 ms-auto text-portfolio-accent hover:text-portfolio-accent" asChild>
            <Link to={`${pathPrefix}/projects/${project.id}`}>
              {t('projects.readMore')}
              <ArrowRight size={12} />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
