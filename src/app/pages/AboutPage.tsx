import { GraduationCap, Briefcase, Award, Code, LogIn } from 'lucide-react'
import { Button } from '../components/ui/button'
import { PageHeader } from '../components/shared/PageHeader'
import { SectionBlock } from '../components/shared/SectionBlock'
import { TagList } from '../components/shared/TagList'
import { AnimatedLifeTimeline } from '../components/about/AnimatedLifeTimeline'
import { StoryVideoPlayer } from '../components/about/StoryVideoPlayer'
import { useLanguage } from '../context/LanguageContext'
import { profile } from '../data/profile'
import { useCms } from '../context/CmsContext'

export default function AboutPage() {
  const { language, t } = useLanguage()
  const cms = useCms()
  const site = cms.site

  const fallbackEnabled = !cms.isLoaded || cms.hasError
  const value = (field: string, fallback = '') => String(site?.[field] ?? (fallbackEnabled ? fallback : ''))
  const name = value(language === 'fa' ? 'name_fa' : 'name_en', language === 'fa' ? profile.nameFa : profile.nameEn)
  const title = value(language === 'fa' ? 'title_fa' : 'title_en', language === 'fa' ? profile.titleFa : profile.titleEn)
  const bioLong = value(language === 'fa' ? 'bio_long_fa' : 'bio_long_en', language === 'fa' ? profile.bioLongFa : profile.bioLongEn)
  const location = value(language === 'fa' ? 'location_fa' : 'location_en', language === 'fa' ? profile.locationFa : profile.location)
  const interests = fallbackEnabled ? (language === 'fa' ? profile.researchInterestsFa : profile.researchInterestsEn) : []
  const bioHtml = bioLong.includes('<') ? bioLong : bioLong.split('\n\n').map((paragraph) => `<p>${paragraph}</p>`).join('')
  const education = cms.isLoaded && !cms.hasError ? (cms.education ?? []).filter((item) => Boolean(language === 'fa' ? item.degree_fa : item.degree_en)) : profile.education
  const experience = cms.isLoaded && !cms.hasError ? (cms.experience ?? []).filter((item) => Boolean(language === 'fa' ? item.title_fa : item.title_en)) : profile.experience
  const skills = cms.isLoaded && !cms.hasError ? (cms.skills ?? []).filter((item) => Boolean(language === 'fa' ? item.title_fa : item.title_en)) : profile.skills
  const awards = cms.isLoaded && !cms.hasError ? (cms.awards ?? []).filter((item) => Boolean(language === 'fa' ? item.title_fa : item.title_en)) : profile.awards
  const hasBio = Boolean(name || title || location || bioLong || site?.avatar)

  return (
    <div className="container mx-auto max-w-5xl px-4 py-12">
      <PageHeader title={t('about.title')} subtitle={t('about.subtitle')}>
        <Button variant="outline" size="sm" className="gap-2" asChild>
          <a href={`http://${window.location.hostname || '127.0.0.1'}:8000/admin/`}>
            <LogIn size={15} />
            {language === 'fa' ? 'ورود به پنل مدیریت' : 'Admin sign in'}
          </a>
        </Button>
      </PageHeader>

      {/* Bio */}
      {hasBio && <div className="glass-panel grid grid-cols-1 md:grid-cols-[auto_1fr] gap-8 mb-16 items-start rounded-2xl p-5 md:p-7">
        {site?.avatar || fallbackEnabled ? (
        <div className="flex justify-center md:justify-start">
          <div className="relative">
            <div aria-hidden className="absolute -inset-3 rounded-3xl bg-accent-glow opacity-70 blur-2xl" />
            <div className="relative w-40 h-40 rounded-2xl overflow-hidden ring-4 ring-background shadow-floating">
            <img src={String(site?.avatar ?? profile.avatarUrl)} alt={name} className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
        ) : null}
        <div className="space-y-4">
          <div>
            {name && <p className="text-2xl font-semibold">{name}</p>}
            {title && <p className="text-muted-foreground">{title}</p>}
            {location && <p className="text-sm text-muted-foreground">{location}</p>}
          </div>
          {bioLong && <div className="prose prose-sm max-w-none text-muted-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: bioHtml }} />}
        </div>
      </div>}

      <StoryVideoPlayer />

      <AnimatedLifeTimeline />

      {/* Research Interests */}
      <SectionBlock title={t('about.researchInterests')} hidden={!interests.length}>
        <TagList tags={interests} className="gap-2" />
      </SectionBlock>

      {/* Education */}
      <SectionBlock title={t('about.education')} hidden={!education.length}>
        <div className="timeline-rail space-y-5">
          {education.map((edu: any, i) => (
            <div key={i} className="story-card rounded-xl p-4 flex gap-4">
              <div className="relative z-10 w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center shrink-0 mt-0.5 shadow-soft">
                {edu.badge_icon ? <img src={String(edu.badge_icon)} alt="" className="h-5 w-5 object-contain" /> : <GraduationCap size={18} className="text-portfolio-accent" />}
              </div>
              <div className="flex-1">
                <p className="font-medium">{language === 'fa' ? edu.degree_fa ?? edu.degreeFa : edu.degree_en ?? edu.degreeEn}</p>
                <p className="text-sm text-muted-foreground">{language === 'fa' ? edu.institution_fa ?? edu.institutionFa : edu.institution_en ?? edu.institutionEn}</p>
                <p className="text-xs text-portfolio-accent mt-1" dir="ltr">{edu.year ?? [edu.start_date, edu.end_date].filter(Boolean).join(' - ')}</p>
                {(edu.description_en || edu.descriptionEn || edu.description_fa || edu.descriptionFa) && (
                  <p className="text-sm text-muted-foreground mt-1 italic">
                    {language === 'fa' ? edu.description_fa ?? edu.descriptionFa : edu.description_en ?? edu.descriptionEn}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </SectionBlock>

      {/* Experience */}
      <SectionBlock title={t('about.experience')} hidden={!experience.length}>
        <div className="timeline-rail space-y-5">
          {experience.map((exp: any, i) => (
            <div key={i} className="story-card rounded-xl p-4 flex gap-4">
              <div className="relative z-10 w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center shrink-0 mt-0.5 shadow-soft">
                <Briefcase size={18} className="text-portfolio-accent" />
              </div>
              <div className="flex-1">
                <p className="font-medium">{language === 'fa' ? exp.title_fa ?? exp.titleFa : exp.title_en ?? exp.titleEn}</p>
                <p className="text-sm text-muted-foreground">{language === 'fa' ? exp.organization_fa ?? exp.organizationFa : exp.organization_en ?? exp.organizationEn}</p>
                <p className="text-xs text-portfolio-accent mt-1" dir="ltr">{exp.period}</p>
                {(exp.description_fa || exp.descriptionFa || exp.description_en || exp.descriptionEn) && <p className="text-sm text-muted-foreground mt-1">{language === 'fa' ? exp.description_fa ?? exp.descriptionFa : exp.description_en ?? exp.descriptionEn}</p>}
              </div>
            </div>
          ))}
        </div>
      </SectionBlock>

      {/* Skills */}
      <SectionBlock title={t('about.skills')} hidden={!skills.length}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {skills.map((group: any, i) => (
            <div key={i} className="story-card rounded-xl p-4">
              <p className="text-sm font-medium mb-2 flex items-center gap-2">
                {group.icon ? <img src={String(group.icon)} alt="" className="h-4 w-4 object-contain" /> : <Code size={15} className="text-portfolio-accent" />}
                {language === 'fa' ? group.title_fa ?? group.categoryFa : group.title_en ?? group.categoryEn}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {(Array.isArray(group.items) ? group.items : String(group.items ?? '').split(/[,\n]/)).filter(Boolean).map((item: string) => (
                  <span key={item} className="soft-chip text-xs px-2 py-1 rounded-md">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </SectionBlock>

      {/* Awards */}
      <SectionBlock title={t('about.awards')} hidden={!awards.length}>
        <div className="grid gap-4 sm:grid-cols-3">
          {awards.map((award: any, i) => (
            <div key={i} className="story-card rounded-xl p-4">
              <div className="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center shrink-0 mb-3">
                {award.icon ? <img src={String(award.icon)} alt="" className="h-5 w-5 object-contain" /> : <Award size={18} className="text-amber-500" />}
              </div>
              <div>
                <p className="font-medium">{language === 'fa' ? award.title_fa ?? award.titleFa : award.title_en ?? award.titleEn}</p>
                <p className="text-sm text-muted-foreground">{language === 'fa' ? award.organization_fa ?? award.organizationFa : award.organization_en ?? award.organizationEn}</p>
                <p className="text-sm text-muted-foreground" dir="ltr">{award.year}</p>
              </div>
            </div>
          ))}
        </div>
      </SectionBlock>
    </div>
  )
}
