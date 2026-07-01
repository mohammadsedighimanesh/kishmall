import { useState } from 'react'
import { PageHeader } from '../components/shared/PageHeader'
import { ProjectCard } from '../components/projects/ProjectCard'
import { EmptyState } from '../components/shared/EmptyState'
import { useLanguage } from '../context/LanguageContext'
import { projects, projectCategories } from '../data/projects'
import type { ProjectCategory } from '../data/projects'
import type { Project } from '../data/projects'
import { useCms } from '../context/CmsContext'

export default function ProjectsPage() {
  const { language, t } = useLanguage()
  const cms = useCms()
  const visibleProjects: Project[] = cms.isLoaded && !cms.hasError
    ? (cms.projects ?? []).filter((item) => Boolean(language === 'fa' ? item.title_fa : item.title_en)).map((item) => ({
        id: String(item.slug ?? item.id),
        category: 'research',
        titleEn: String(item.title_en ?? ''),
        titleFa: String(item.title_fa ?? ''),
        descriptionEn: String(item.description_en ?? ''),
        descriptionFa: String(item.description_fa ?? ''),
        longDescriptionEn: String(item.description_en ?? ''),
        longDescriptionFa: String(item.description_fa ?? ''),
        techStack: Array.isArray(item.tech_stack) ? item.tech_stack.map(String) : [],
        imageUrl: String(item.image ?? ''),
        links: { github: String(item.github_url ?? ''), demo: String(item.demo_url ?? '') },
        year: new Date().getFullYear(),
        featured: Boolean(item.featured),
      }))
    : projects
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | 'all'>('all')

  const filtered = activeCategory === 'all'
    ? visibleProjects
    : visibleProjects.filter((p) => p.category === activeCategory)

  const allLabel = language === 'fa' ? 'همه' : 'All'

  return (
    <div className="container mx-auto max-w-6xl px-4 py-12">
      <PageHeader title={t('projects.title')} subtitle={t('projects.subtitle')} />

      {/* Category filter tabs */}
      <div className="flex flex-wrap gap-2 mt-8 mb-8">
        <button
          onClick={() => setActiveCategory('all')}
          className={`px-4 py-1.5 rounded-full text-sm transition-colors ${
            activeCategory === 'all'
              ? 'bg-portfolio-accent text-portfolio-accent-fg'
              : 'bg-muted text-muted-foreground hover:text-foreground'
          }`}
        >
          {allLabel}
        </button>
        {projectCategories.filter((c) => c.value !== 'all').map((cat) => (
          <button
            key={cat.value}
            onClick={() => setActiveCategory(cat.value)}
            className={`px-4 py-1.5 rounded-full text-sm transition-colors ${
              activeCategory === cat.value
                ? 'bg-portfolio-accent text-portfolio-accent-fg'
                : 'bg-muted text-muted-foreground hover:text-foreground'
            }`}
          >
            {language === 'fa' ? cat.labelFa : cat.labelEn}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState message={t('projects.empty')} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  )
}
