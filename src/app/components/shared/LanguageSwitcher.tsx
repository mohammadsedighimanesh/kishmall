import { useNavigate, useLocation } from 'react-router'
import { useLanguage, type Language } from '../../context/LanguageContext'
import { Button } from '../ui/button'

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()
  const navigate = useNavigate()
  const location = useLocation()

  const switchTo = (lang: Language) => {
    setLanguage(lang)
    const currentPath = location.pathname
    if (lang === 'en') {
      const path = currentPath.replace(/^\/fa/, '') || '/'
      navigate(path)
    } else {
      const withoutFa = currentPath.replace(/^\/fa/, '') || '/'
      navigate('/fa' + (withoutFa === '/' ? '' : withoutFa))
    }
  }

  return (
    <div className="flex items-center border border-border rounded-md overflow-hidden">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => switchTo('fa')}
        className={`rounded-none h-8 px-3 text-xs font-medium transition-colors ${
          language === 'fa'
            ? 'bg-portfolio-accent text-portfolio-accent-fg hover:bg-portfolio-accent'
            : 'hover:bg-muted'
        }`}
        aria-pressed={language === 'fa'}
      >
        FA
      </Button>
      <div className="w-px h-4 bg-border" />
      <Button
        variant="ghost"
        size="sm"
        onClick={() => switchTo('en')}
        className={`rounded-none h-8 px-3 text-xs font-medium transition-colors ${
          language === 'en'
            ? 'bg-portfolio-accent text-portfolio-accent-fg hover:bg-portfolio-accent'
            : 'hover:bg-muted'
        }`}
        aria-pressed={language === 'en'}
      >
        EN
      </Button>
    </div>
  )
}
