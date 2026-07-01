import { useParams, Link } from 'react-router'
import { ArrowLeft, Github, ExternalLink, FileText, BookOpen } from 'lucide-react'
import { TagList } from '../components/shared/TagList'
import { useLanguage } from '../context/LanguageContext'
import { projects } from '../data/projects'
import { useCms } from '../context/CmsContext'

const categoryColors: Record<string, string> = {
  research: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  'open-source': 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
  teaching: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
  industry: 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300',
}

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { language, pathPrefix, t } = useLanguage()
  const cms = useCms()

  const cmsProject = cms.projects?.find((item) => String(item.slug ?? item.id) === id)
  const project = cms.isLoaded && !cms.hasError
    ? (cmsProject ? {
        id: String(cmsProject.slug ?? cmsProject.id),
        category: 'research' as const,
        titleEn: String(cmsProject.title_en ?? ''),
        titleFa: String(cmsProject.title_fa ?? ''),
        descriptionEn: String(cmsProject.description_en ?? ''),
        descriptionFa: String(cmsProject.description_fa ?? ''),
        longDescriptionEn: String(cmsProject.description_en ?? ''),
        longDescriptionFa: String(cmsProject.description_fa ?? ''),
        techStack: Array.isArray(cmsProject.tech_stack) ? cmsProject.tech_stack.map(String) : [],
        imageUrl: String(cmsProject.image ?? ''),
        links: {
          github: String(cmsProject.github_url ?? ''),
          demo: String(cmsProject.demo_url ?? ''),
          paper: '',
          docs: '',
        },
        year: new Date().getFullYear(),
        featured: false,
      } : undefined)
    : projects.find((p) => p.id === id)

  if (!project) {
    return (
      <div className="container mx-auto max-w-5xl px-4 py-24 text-center">
        <p className="text-muted-foreground">{language === 'fa' ? 'پروژه یافت نشد.' : 'Project not found.'}</p>
        <Link to={`${pathPrefix}/projects`} className="mt-4 inline-flex items-center gap-2 text-sm text-portfolio-accent hover:underline">
          <ArrowLeft size={14} />
          {t('nav.projects')}
        </Link>
      </div>
    )
  }

  const title = language === 'fa' ? project.titleFa : project.titleEn
  const description = language === 'fa' ? project.descriptionFa : project.descriptionEn
  const longDescription = language === 'fa' ? project.longDescriptionFa : project.longDescriptionEn

  const categoryLabelMap: Record<string, string> = {
    research: language === 'fa' ? 'پژوهشی' : 'Research',
    'open-source': language === 'fa' ? 'متن‌باز' : 'Open Source',
    teaching: language === 'fa' ? 'آموزشی' : 'Teaching',
    industry: language === 'fa' ? 'صنعتی' : 'Industry',
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <Link
        to={`${pathPrefix}/projects`}
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
      >
        <ArrowLeft size={14} />
        {t('nav.projects')}
      </Link>

      {/* Cover image */}
      {project.imageUrl && (
        <div className="relative w-full h-56 md:h-80 rounded-2xl overflow-hidden mb-8 bg-muted shadow-floating">
          <img src={project.imageUrl} alt={title} className="w-full h-full object-cover" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
        </div>
      )}

      <div className="space-y-8">
        <div className="story-card rounded-2xl p-5 md:p-6 space-y-4">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${categoryColors[project.category]}`}>
              {categoryLabelMap[project.category]}
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl leading-snug">{title}</h1>
          <p className="text-muted-foreground leading-relaxed">{description}</p>
        </div>

        {/* Links */}
        <div className="glass-panel rounded-2xl p-4 flex flex-wrap gap-3">
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-md border border-border bg-background/70 hover:border-portfolio-accent hover:text-portfolio-accent transition-colors"
            >
              <Github size={14} />
              GitHub
            </a>
          )}
          {project.links.demo && (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-md border border-border bg-background/70 hover:border-portfolio-accent hover:text-portfolio-accent transition-colors"
            >
              <ExternalLink size={14} />
              {language === 'fa' ? 'نسخه آنلاین' : 'Live Demo'}
            </a>
          )}
          {project.links.paper && (
            <a
              href={project.links.paper}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-md border border-border bg-background/70 hover:border-portfolio-accent hover:text-portfolio-accent transition-colors"
            >
              <FileText size={14} />
              {language === 'fa' ? 'مقاله' : 'Paper'}
            </a>
          )}
          {project.links.docs && (
            <a
              href={project.links.docs}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-md border border-border bg-background/70 hover:border-portfolio-accent hover:text-portfolio-accent transition-colors"
            >
              <BookOpen size={14} />
              {language === 'fa' ? 'مستندات' : 'Docs'}
            </a>
          )}
        </div>

        {/* Tech stack */}
        <div className="story-card rounded-2xl p-5 space-y-2">
          <p className="text-sm font-medium">{language === 'fa' ? 'فناوری‌ها' : 'Tech Stack'}</p>
          <div className="flex flex-wrap gap-1.5" dir="ltr">
            {project.techStack.map((tech) => (
              <span key={tech} className="soft-chip text-xs px-2.5 py-1 rounded-md font-mono">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Long description */}
        {longDescription && (
          <div className="story-card rounded-2xl p-5 prose prose-sm max-w-none text-muted-foreground leading-relaxed space-y-4">
            {longDescription.split('\n\n').map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        )}

        {/* Tech stack as tags */}
        <TagList tags={project.techStack} />
      </div>
    </div>
  )
}
