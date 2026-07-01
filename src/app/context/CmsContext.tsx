import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export interface CmsItem {
  id: number
  [key: string]: unknown
}

interface CmsContent {
  isLoaded: boolean
  hasError: boolean
  site?: Record<string, unknown>
  sections?: CmsItem[]
  timeline?: CmsItem[]
  education?: CmsItem[]
  experience?: CmsItem[]
  publications?: CmsItem[]
  books?: CmsItem[]
  projects?: CmsItem[]
  downloads?: CmsItem[]
  blog?: CmsItem[]
  social_links?: CmsItem[]
  hero_stats?: CmsItem[]
  skills?: CmsItem[]
  awards?: CmsItem[]
  footer_links?: CmsItem[]
  seo?: CmsItem[]
}

const CmsContext = createContext<CmsContent>({ isLoaded: false, hasError: false })

export function CmsProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<CmsContent>({ isLoaded: false, hasError: false })

  useEffect(() => {
    const apiHost = window.location.hostname || '127.0.0.1'
    const apiUrl = import.meta.env.VITE_API_URL || (
      window.location.hostname.endsWith('github.io')
        ? ''
        : `http://${apiHost}:8000/api/content/`
    )
    if (!apiUrl) {
      setContent({ isLoaded: true, hasError: true })
      return
    }
    fetch(apiUrl)
      .then((response) => response.ok ? response.json() : Promise.reject())
      .then((data) => setContent({ ...data, isLoaded: true, hasError: false }))
      .catch(() => setContent({ isLoaded: true, hasError: true }))
  }, [])

  return <CmsContext.Provider value={content}>{children}</CmsContext.Provider>
}

export function useCms() {
  return useContext(CmsContext)
}
