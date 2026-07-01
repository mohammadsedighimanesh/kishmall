import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { useCms } from '../../context/CmsContext'
import { useLanguage } from '../../context/LanguageContext'
import { getPageKey } from '../../utils/pageKey'

function setMeta(name: string, content?: string) {
  let element = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement | null
  if (!content) return void element?.remove()
  if (!element) {
    element = document.createElement('meta')
    element.name = name
    document.head.appendChild(element)
  }
  element.content = content
}

export function SeoManager() {
  const { seo } = useCms()
  const { language } = useLanguage()
  const location = useLocation()
  useEffect(() => {
    const item = seo?.find((entry) => entry.page === getPageKey(location.pathname))
    if (!item) return
    const title = String(language === 'fa' ? item.title_fa ?? '' : item.title_en ?? '')
    if (title) document.title = title
    setMeta('description', String(language === 'fa' ? item.description_fa ?? '' : item.description_en ?? ''))
    setMeta('keywords', String(item.keywords ?? ''))
    setMeta('robots', item.no_index ? 'noindex,nofollow' : 'index,follow')
  }, [language, location.pathname, seo])
  return null
}
