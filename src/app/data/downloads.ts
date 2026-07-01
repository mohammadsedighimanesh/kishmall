export interface DownloadItem {
  id: string
  titleEn: string
  titleFa: string
  descriptionEn: string
  descriptionFa: string
  type: string
  size: string
  updated: string
  url: string
}

export const downloads: DownloadItem[] = [
  {
    id: 'academic-cv',
    titleEn: 'Academic CV',
    titleFa: 'رزومه دانشگاهی',
    descriptionEn: 'A concise overview of education, research, articles, and professional experience.',
    descriptionFa: 'مروری کوتاه بر تحصیلات، پژوهش‌ها، مقالات و تجربه‌های حرفه‌ای.',
    type: 'PDF',
    size: '1.2 MB',
    updated: '2026-05-20',
    url: `${import.meta.env.BASE_URL}downloads/academic-cv.pdf`,
  },
  {
    id: 'research-statement',
    titleEn: 'Research Statement',
    titleFa: 'بیانیه پژوهشی',
    descriptionEn: 'Current research direction, selected questions, and plans for future work.',
    descriptionFa: 'مسیر پژوهشی فعلی، پرسش‌های منتخب و برنامه‌های آینده.',
    type: 'PDF',
    size: '860 KB',
    updated: '2026-04-12',
    url: `${import.meta.env.BASE_URL}downloads/research-statement.pdf`,
  },
  {
    id: 'python-workshop',
    titleEn: 'Python Workshop Materials',
    titleFa: 'فایل‌های کارگاه پایتون',
    descriptionEn: 'Slides, exercises, and sample notebooks prepared for an applied Python workshop.',
    descriptionFa: 'اسلایدها، تمرین‌ها و نوت‌بوک‌های نمونه کارگاه کاربردی پایتون.',
    type: 'ZIP',
    size: '18.4 MB',
    updated: '2026-03-08',
    url: `${import.meta.env.BASE_URL}downloads/python-workshop.zip`,
  },
]
