import { useLocation } from 'react-router'
import { useCms } from '../../context/CmsContext'
import { useLanguage } from '../../context/LanguageContext'
import { getPageKey } from '../../utils/pageKey'

export function CmsPageExtras() {
  const { sections } = useCms()
  const { language } = useLanguage()
  const location = useLocation()
  const pageKey = getPageKey(location.pathname)
  const extras = sections?.filter((section) => section.page === pageKey && String(section.region ?? '').startsWith('custom-')) ?? []
  if (!extras.length) return null

  return (
    <div className="container mx-auto max-w-6xl px-4 pb-12">
      <div className="grid gap-6">
        {extras.map((section) => {
          const title = String(language === 'fa' ? section.title_fa ?? '' : section.title_en ?? '')
          const body = String(language === 'fa' ? section.body_fa ?? '' : section.body_en ?? '')
          const label = String(language === 'fa' ? section.link_label_fa ?? '' : section.link_label_en ?? '')
          return (
            <section key={String(section.id)} className="story-card rounded-2xl p-6 md:p-8">
              {section.image && <img src={String(section.image)} alt="" className="mb-5 max-h-80 w-full rounded-xl object-cover" />}
              {title && <h2>{title}</h2>}
              {body && <div className="prose mt-3 max-w-none text-muted-foreground" dangerouslySetInnerHTML={{ __html: body }} />}
              {section.link_url && label && <a href={String(section.link_url)} className="mt-5 inline-flex text-portfolio-accent hover:underline">{label}</a>}
            </section>
          )
        })}
      </div>
    </div>
  )
}
