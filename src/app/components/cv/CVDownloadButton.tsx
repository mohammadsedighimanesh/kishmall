import { Download } from 'lucide-react'
import { Button } from '../ui/button'
import { useLanguage } from '../../context/LanguageContext'
import { useCms } from '../../context/CmsContext'

export function CVDownloadButton() {
  const { t } = useLanguage()
  const cms = useCms()
  const cvFile = cms.downloads?.find((item) => /(^|\s)cv(\s|$)|رزومه/i.test(String(item.title_en ?? item.title_fa ?? '')))
  const url = String(cvFile?.file ?? cvFile?.external_url ?? '')

  const handleDownload = () => {
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', 'cv-mohammadi.pdf')
    link.click()
  }

  if (cms.isLoaded && !cms.hasError && !url) return null

  return (
    <Button
      onClick={handleDownload}
      className="gap-2 bg-portfolio-accent text-portfolio-accent-fg hover:opacity-90"
    >
      <Download size={16} />
      {t('cv.download')}
    </Button>
  )
}
