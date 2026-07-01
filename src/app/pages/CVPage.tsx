import { GraduationCap, Briefcase, Award, Code, BookOpen } from 'lucide-react'
import { PageHeader } from '../components/shared/PageHeader'
import { SectionBlock } from '../components/shared/SectionBlock'
import { CVDownloadButton } from '../components/cv/CVDownloadButton'
import { useLanguage } from '../context/LanguageContext'
import { profile } from '../data/profile'
import { publications } from '../data/publications'
import { useCms } from '../context/CmsContext'

export default function CVPage() {
  const { language, t } = useLanguage()
  const cms = useCms()
  const fallbackEnabled = !cms.isLoaded || cms.hasError
  const name = String(language === 'fa' ? cms.site?.name_fa ?? (fallbackEnabled ? profile.nameFa : '') : cms.site?.name_en ?? (fallbackEnabled ? profile.nameEn : ''))
  const title = String(language === 'fa' ? cms.site?.title_fa ?? (fallbackEnabled ? profile.titleFa : '') : cms.site?.title_en ?? (fallbackEnabled ? profile.titleEn : ''))
  const location = String(language === 'fa' ? cms.site?.location_fa ?? (fallbackEnabled ? profile.locationFa : '') : cms.site?.location_en ?? (fallbackEnabled ? profile.location : ''))
  const email = String(cms.site?.email ?? (fallbackEnabled ? profile.email : ''))
  const education: any[] = fallbackEnabled ? profile.education : (cms.education ?? []).filter((item) => Boolean(language === 'fa' ? item.degree_fa : item.degree_en))
  const experience: any[] = fallbackEnabled ? profile.experience : (cms.experience ?? []).filter((item) => Boolean(language === 'fa' ? item.title_fa : item.title_en))
  const cvPublications: any[] = fallbackEnabled ? publications : (cms.publications ?? []).filter((item) => Boolean(language === 'fa' ? item.title_fa : item.title_en))
  const skills: any[] = fallbackEnabled ? profile.skills : (cms.skills ?? []).filter((item) => Boolean(language === 'fa' ? item.title_fa : item.title_en))
  const awards: any[] = fallbackEnabled ? profile.awards : (cms.awards ?? []).filter((item) => Boolean(language === 'fa' ? item.title_fa : item.title_en))

  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <div className="flex items-start justify-between gap-4 flex-wrap mb-2">
        <PageHeader title={t('cv.title')} subtitle={t('cv.subtitle')} />
        <div className="mt-1">
          <CVDownloadButton />
        </div>
      </div>

      {/* Identity summary */}
      {(name || title || email || location) && <div className="glass-panel rounded-2xl p-6 mb-10 space-y-1">
        {name && <p className="text-lg font-medium">{name}</p>}
        {title && <p className="text-sm text-muted-foreground">{title}</p>}
        {email && <p className="text-sm text-muted-foreground">{email}</p>}
        {location && <p className="text-sm text-muted-foreground">{location}</p>}
      </div>}

      {/* Education */}
      <SectionBlock title={t('about.education')} hidden={!education.length}>
        <div className="timeline-rail space-y-4">
          {education.map((edu, i) => (
            <div key={i} className="story-card rounded-xl p-4 flex gap-4">
              <div className="relative z-10 w-9 h-9 rounded-full bg-background border border-border flex items-center justify-center shrink-0 mt-0.5">
                <GraduationCap size={16} className="text-portfolio-accent" />
              </div>
              <div className="flex-1">
                <p className="font-medium">{language === 'fa' ? edu.degree_fa ?? edu.degreeFa : edu.degree_en ?? edu.degreeEn}</p>
                {(edu.institution_fa || edu.institutionFa || edu.institution_en || edu.institutionEn) && <p className="text-sm text-muted-foreground">{language === 'fa' ? edu.institution_fa ?? edu.institutionFa : edu.institution_en ?? edu.institutionEn}</p>}
                {(edu.year || edu.start_date || edu.end_date) && <p className="text-sm text-muted-foreground" dir="ltr">{edu.year ?? [edu.start_date, edu.end_date].filter(Boolean).join(' - ')}</p>}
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
        <div className="timeline-rail space-y-4">
          {experience.map((exp, i) => (
            <div key={i} className="story-card rounded-xl p-4 flex gap-4">
              <div className="relative z-10 w-9 h-9 rounded-full bg-background border border-border flex items-center justify-center shrink-0 mt-0.5">
                <Briefcase size={16} className="text-portfolio-accent" />
              </div>
              <div className="flex-1">
                <p className="font-medium">{language === 'fa' ? exp.title_fa ?? exp.titleFa : exp.title_en ?? exp.titleEn}</p>
                {(exp.organization_fa || exp.organizationFa || exp.organization_en || exp.organizationEn) && <p className="text-sm text-muted-foreground">{language === 'fa' ? exp.organization_fa ?? exp.organizationFa : exp.organization_en ?? exp.organizationEn}</p>}
                {exp.period && <p className="text-sm text-muted-foreground" dir="ltr">{exp.period}</p>}
                {(exp.description_fa || exp.descriptionFa || exp.description_en || exp.descriptionEn) && <p className="text-sm text-muted-foreground mt-1">{language === 'fa' ? exp.description_fa ?? exp.descriptionFa : exp.description_en ?? exp.descriptionEn}</p>}
              </div>
            </div>
          ))}
        </div>
      </SectionBlock>

      {/* Publications */}
      <SectionBlock title={t('nav.publications')} hidden={!cvPublications.length}>
        <ol className="story-card rounded-xl p-5 space-y-3 list-decimal list-inside">
          {cvPublications.map((pub, i) => (
            <li key={pub.id} className="text-sm text-muted-foreground leading-relaxed" dir="ltr">
              <span className="text-foreground font-medium">{language === 'fa' ? pub.title_fa ?? pub.titleFa : pub.title_en ?? pub.titleEn}.</span>{' '}
              {Array.isArray(pub.authors) ? pub.authors.join(', ') : pub.authors}. <em>{pub.venue ?? pub.venueShort}</em>{pub.year ? `, ${pub.year}` : ''}.
              {pub.doi && (
                <a
                  href={`https://doi.org/${pub.doi}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ms-1 text-portfolio-accent hover:underline"
                >
                  DOI
                </a>
              )}
            </li>
          ))}
        </ol>
      </SectionBlock>

      {/* Skills */}
      <SectionBlock title={t('about.skills')} hidden={!skills.length}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {skills.map((group, i) => (
            <div key={i} className="story-card rounded-xl p-4">
              <p className="text-sm font-medium mb-2 flex items-center gap-2">
                <Code size={14} className="text-portfolio-accent" />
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
          {awards.map((award, i) => (
            <div key={i} className="story-card rounded-xl p-4">
              <div className="w-9 h-9 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center shrink-0 mb-3">
                <Award size={16} className="text-amber-500" />
              </div>
              <div>
                <p className="font-medium">{language === 'fa' ? award.title_fa ?? award.titleFa : award.title_en ?? award.titleEn}</p>
                {(award.organization_fa || award.organizationFa || award.organization_en || award.organizationEn) && <p className="text-sm text-muted-foreground">{language === 'fa' ? award.organization_fa ?? award.organizationFa : award.organization_en ?? award.organizationEn}</p>}
                {award.year && <p className="text-sm text-muted-foreground" dir="ltr">{award.year}</p>}
              </div>
            </div>
          ))}
        </div>
      </SectionBlock>

      {/* Research Interests */}
      <SectionBlock title={t('about.researchInterests')} hidden={!fallbackEnabled}>
        <div className="flex flex-wrap gap-2">
          {(language === 'fa' ? profile.researchInterestsFa : profile.researchInterestsEn).map((interest) => (
            <span key={interest} className="soft-chip text-sm px-3 py-1.5 rounded-full">
              {interest}
            </span>
          ))}
        </div>
      </SectionBlock>
    </div>
  )
}
