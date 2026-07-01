import { useState, useEffect } from 'react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import { useLanguage } from '../../context/LanguageContext'
import { publications as defaultPublications, publicationTypes, type Publication, type PublicationType } from '../../data/publications'

interface PublicationFilterProps {
  onFilter: (filtered: Publication[]) => void
  publications?: Publication[]
}

export function PublicationFilter({ onFilter, publications = defaultPublications }: PublicationFilterProps) {
  const { language, t } = useLanguage()
  const [selectedType, setSelectedType] = useState<PublicationType | 'all'>('all')
  const [selectedYear, setSelectedYear] = useState<string>('all')
  const [selectedTag, setSelectedTag] = useState<string>('all')

  const years = ['all', ...Array.from(new Set(publications.map((p) => p.year.toString()))).sort((a, b) => parseInt(b) - parseInt(a))]
  const allTags = Array.from(new Set(publications.flatMap((p) => p.tags))).sort()

  useEffect(() => {
    let filtered = publications
    if (selectedType !== 'all') {
      filtered = filtered.filter((p) => p.type === selectedType)
    }
    if (selectedYear !== 'all') {
      filtered = filtered.filter((p) => p.year.toString() === selectedYear)
    }
    if (selectedTag !== 'all') {
      filtered = filtered.filter((p) => p.tags.includes(selectedTag))
    }
    onFilter(filtered)
  }, [selectedType, selectedYear, selectedTag, onFilter, publications])

  return (
    <div className="glass-panel flex flex-wrap gap-3 mb-8 rounded-2xl p-4">
      <div className="flex items-center gap-2 rounded-xl bg-background/60 border border-border/70 px-3 py-2">
        <span className="text-sm text-muted-foreground whitespace-nowrap">{t('publications.filter.type')}:</span>
        <Select value={selectedType} onValueChange={(v) => setSelectedType(v as PublicationType | 'all')}>
          <SelectTrigger className="h-9 w-[160px] text-sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {publicationTypes.map((pt) => (
              <SelectItem key={pt.value} value={pt.value}>
                {language === 'fa' ? pt.labelFa : pt.labelEn}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-2 rounded-xl bg-background/60 border border-border/70 px-3 py-2">
        <span className="text-sm text-muted-foreground whitespace-nowrap">{t('publications.filter.year')}:</span>
        <Select value={selectedYear} onValueChange={setSelectedYear}>
          <SelectTrigger className="h-9 w-[110px] text-sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {years.map((y) => (
              <SelectItem key={y} value={y}>
                {y === 'all' ? t('publications.filter.all') : y}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-2 rounded-xl bg-background/60 border border-border/70 px-3 py-2">
        <span className="text-sm text-muted-foreground whitespace-nowrap">{t('publications.filter.tag')}:</span>
        <Select value={selectedTag} onValueChange={setSelectedTag}>
          <SelectTrigger className="h-9 w-[180px] text-sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t('publications.filter.all')}</SelectItem>
            {allTags.map((tag) => (
              <SelectItem key={tag} value={tag}>{tag}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}
