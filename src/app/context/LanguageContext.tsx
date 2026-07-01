import React, { createContext, useContext, useState, useLayoutEffect, useCallback } from 'react'

export type Language = 'fa' | 'en'
export type Direction = 'rtl' | 'ltr'

interface LanguageContextValue {
  language: Language
  dir: Direction
  pathPrefix: '' | '/fa'
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations: Record<Language, Record<string, string>> = {
  fa: {
    // Navigation
    'nav.home': 'خانه',
    'nav.about': 'درباره من',
    'nav.publications': 'مقالات',
    'nav.projects': 'پروژه‌ها',
    'nav.books': 'کتاب‌ها',
    'nav.blog': 'وبلاگ',
    'nav.cv': 'رزومه',
    'nav.contact': 'تماس',
    'nav.downloads': 'دانلودها',

    // Language switcher
    'lang.switch': 'English',
    'lang.current': 'فارسی',

    // Theme
    'theme.light': 'روشن',
    'theme.dark': 'تیره',
    'theme.system': 'سیستم',

    // Home page
    'home.hero.greeting': 'سلام، من',
    'home.hero.cta.publications': 'مشاهده مقالات',
    'home.hero.cta.contact': 'تماس با من',
    'home.featured.publications': 'مقالات',
    'home.featured.projects': 'پروژه‌ها',
    'home.featured.books': 'کتاب‌های منتشرشده',
    'home.featured.blog': 'آخرین نوشته‌ها',
    'home.viewAll': 'مشاهده همه',

    // About page
    'about.title': 'درباره من',
    'about.subtitle': 'پژوهشگر · استاد · نویسنده',
    'about.researchInterests': 'حوزه‌های پژوهشی',
    'about.education': 'تحصیلات',
    'about.experience': 'سوابق کاری',
    'about.skills': 'مهارت‌ها',
    'about.awards': 'جوایز و افتخارات',

    // Publications page
    'publications.title': 'مقالات',
    'publications.subtitle': 'مقالات علمی، فصل‌های کتاب و پیش‌چاپ‌ها',
    'publications.filter.type': 'نوع',
    'publications.filter.year': 'سال',
    'publications.filter.tag': 'برچسب',
    'publications.filter.all': 'همه',
    'publications.abstract': 'چکیده',
    'publications.doi': 'DOI',
    'publications.pdf': 'دانلود PDF',
    'publications.cite': 'استناد',
    'publications.empty': 'انتشاری با این فیلترها یافت نشد.',
    'publications.type.journal': 'مجله',
    'publications.type.conference': 'کنفرانس',
    'publications.type.book-chapter': 'فصل کتاب',
    'publications.type.preprint': 'پیش‌چاپ',
    'publications.viewAll': 'مشاهده همه مقالات',

    // Projects page
    'projects.title': 'پروژه‌ها',
    'projects.subtitle': 'پروژه‌های پژوهشی، متن‌باز و صنعتی',
    'projects.filter.all': 'همه',
    'projects.filter.research': 'پژوهش',
    'projects.filter.open-source': 'متن‌باز',
    'projects.filter.teaching': 'آموزش',
    'projects.filter.industry': 'صنعت',
    'projects.empty': 'پروژه‌ای با این فیلتر یافت نشد.',
    'projects.links.github': 'کد',
    'projects.links.demo': 'نمایش',
    'projects.links.paper': 'مقاله',
    'projects.links.docs': 'مستندات',
    'projects.readMore': 'بیشتر بخوانید',

    // Books page
    'books.title': 'کتاب‌های منتشرشده',
    'books.subtitle': 'آثار تألیفی، مرجع و آموزشی در حوزه زبان، هوش مصنوعی و پژوهش محاسباتی',
    'books.stats.total': 'کتاب',
    'books.stats.featured': 'منتشرشده',

    // Blog page
    'blog.title': 'وبلاگ',
    'blog.subtitle': 'آموزش‌ها، ایده‌ها و بررسی‌های فنی',
    'blog.search': 'جستجو در مطالب...',
    'blog.empty': 'مطلبی با این جستجو یافت نشد.',
    'blog.readMore': 'ادامه مطلب',
    'blog.readingTime': 'دقیقه مطالعه',
    'blog.tags': 'برچسب‌ها',

    // CV page
    'cv.title': 'رزومه',
    'cv.subtitle': 'سوابق تحصیلی و حرفه‌ای',
    'cv.download': 'دانلود رزومه (PDF)',
    'cv.education': 'تحصیلات',
    'cv.experience': 'تجربیات',
    'cv.publications': 'مقالات',
    'cv.awards': 'جوایز',
    'cv.skills': 'مهارت‌ها',

    // Contact page
    'contact.title': 'تماس',
    'contact.subtitle': 'مشتاق شنیدن از شما هستم',
    'contact.form.name': 'نام',
    'contact.form.email': 'ایمیل',
    'contact.form.subject': 'موضوع',
    'contact.form.message': 'پیام',
    'contact.form.submit': 'ارسال پیام',
    'contact.form.submitting': 'در حال ارسال...',
    'contact.form.success': 'پیام شما با موفقیت ارسال شد!',
    'contact.form.error': 'خطا در ارسال پیام. لطفاً دوباره تلاش کنید.',
    'contact.form.required': 'این فیلد الزامی است',
    'contact.form.emailInvalid': 'آدرس ایمیل نامعتبر است',
    'contact.form.minLength': 'حداقل {min} کاراکتر لازم است',
    'contact.info.email': 'ایمیل',
    'contact.info.location': 'موقعیت',
    'contact.office': 'آدرس دفتر',
    'contact.officeAddress': 'دانشکده مهندسی برق و کامپیوتر، دانشگاه تهران، تهران، ایران',

    // Shared
    'shared.backTo': 'بازگشت به',
    'shared.loading': 'در حال بارگذاری...',
    'shared.empty': 'محتوایی یافت نشد',
    'shared.externalLink': 'باز کردن در پنجره جدید',
    'shared.copyCode': 'کپی کد',
    'shared.copied': 'کپی شد!',
    'shared.tags': 'برچسب‌ها',
    'shared.year': 'سال',
    'shared.authors': 'نویسندگان',
    'shared.venue': 'محل انتشار',
    'shared.present': 'کنون',
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.publications': 'Articles',
    'nav.projects': 'Projects',
    'nav.books': 'Books',
    'nav.downloads': 'Downloads',
    'nav.blog': 'Blog',
    'nav.cv': 'CV',
    'nav.contact': 'Contact',

    // Language switcher
    'lang.switch': 'فارسی',
    'lang.current': 'English',

    // Theme
    'theme.light': 'Light',
    'theme.dark': 'Dark',
    'theme.system': 'System',

    // Home page
    'home.hero.greeting': 'Hi, I\'m',
    'home.hero.cta.publications': 'View Articles',
    'home.hero.cta.contact': 'Get in Touch',
    'home.featured.publications': 'Articles',
    'home.featured.projects': 'Projects',
    'home.featured.books': 'Published Books',
    'home.featured.blog': 'Latest Posts',
    'home.viewAll': 'View All',

    // About page
    'about.title': 'About',
    'about.subtitle': 'Researcher · Educator · Author',
    'about.researchInterests': 'Research Interests',
    'about.education': 'Education',
    'about.experience': 'Experience',
    'about.skills': 'Skills',
    'about.awards': 'Awards & Honors',

    // Publications page
    'publications.title': 'Articles',
    'publications.subtitle': 'Research papers, book chapters, and preprints',
    'publications.filter.type': 'Type',
    'publications.filter.year': 'Year',
    'publications.filter.tag': 'Tag',
    'publications.filter.all': 'All',
    'publications.abstract': 'Abstract',
    'publications.doi': 'DOI',
    'publications.pdf': 'Download PDF',
    'publications.cite': 'Cite',
    'publications.empty': 'No publications found with these filters.',
    'publications.type.journal': 'Journal',
    'publications.type.conference': 'Conference',
    'publications.type.book-chapter': 'Book Chapter',
    'publications.type.preprint': 'Preprint',
    'publications.viewAll': 'View All Articles',

    // Projects page
    'projects.title': 'Projects',
    'projects.subtitle': 'Research, open-source, and industry projects',
    'projects.filter.all': 'All',
    'projects.filter.research': 'Research',
    'projects.filter.open-source': 'Open Source',
    'projects.filter.teaching': 'Teaching',
    'projects.filter.industry': 'Industry',
    'projects.empty': 'No projects found with this filter.',
    'projects.links.github': 'Code',
    'projects.links.demo': 'Demo',
    'projects.links.paper': 'Paper',
    'projects.links.docs': 'Docs',
    'projects.readMore': 'Read More',

    // Books page
    'books.title': 'Published Books',
    'books.subtitle': 'Authored, reference, and teaching books across language, AI, and computational research',
    'books.stats.total': 'Books',
    'books.stats.featured': 'Published',

    // Blog page
    'blog.title': 'Blog',
    'blog.subtitle': 'Tutorials, ideas, and technical commentary',
    'blog.search': 'Search posts...',
    'blog.empty': 'No posts found for this search.',
    'blog.readMore': 'Read More',
    'blog.readingTime': 'min read',
    'blog.tags': 'Tags',

    // CV page
    'cv.title': 'Curriculum Vitae',
    'cv.subtitle': 'Academic and professional background',
    'cv.download': 'Download CV (PDF)',
    'cv.education': 'Education',
    'cv.experience': 'Experience',
    'cv.publications': 'Articles',
    'cv.awards': 'Awards',
    'cv.skills': 'Skills',

    // Contact page
    'contact.title': 'Contact',
    'contact.subtitle': 'I\'d love to hear from you',
    'contact.form.name': 'Name',
    'contact.form.email': 'Email',
    'contact.form.subject': 'Subject',
    'contact.form.message': 'Message',
    'contact.form.submit': 'Send Message',
    'contact.form.submitting': 'Sending...',
    'contact.form.success': 'Your message was sent successfully!',
    'contact.form.error': 'Failed to send message. Please try again.',
    'contact.form.required': 'This field is required',
    'contact.form.emailInvalid': 'Invalid email address',
    'contact.form.minLength': 'Minimum {min} characters required',
    'contact.info.email': 'Email',
    'contact.info.location': 'Location',
    'contact.office': 'Office Address',
    'contact.officeAddress': 'Dept. of Electrical & Computer Engineering, University of Tehran, Tehran, Iran',

    // Shared
    'shared.backTo': 'Back to',
    'shared.loading': 'Loading...',
    'shared.empty': 'No content found',
    'shared.externalLink': 'Open in new tab',
    'shared.copyCode': 'Copy code',
    'shared.copied': 'Copied!',
    'shared.tags': 'Tags',
    'shared.year': 'Year',
    'shared.authors': 'Authors',
    'shared.venue': 'Venue',
    'shared.present': 'Present',
  },
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

function getInitialLanguage(): Language {
  return window.location.pathname.startsWith('/fa') ? 'fa' : 'en'
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage)

  useLayoutEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = language === 'fa' ? 'rtl' : 'ltr'
    try {
      localStorage.setItem('portfolio-lang-v2', language)
    } catch {
      // ignore
    }
  }, [language])

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang)
  }, [])

  const t = useCallback(
    (key: string) => translations[language][key] ?? translations['en'][key] ?? key,
    [language]
  )

  const value: LanguageContextValue = {
    language,
    dir: language === 'fa' ? 'rtl' : 'ltr',
    pathPrefix: language === 'fa' ? '/fa' : '',
    setLanguage,
    t,
  }

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider')
  return ctx
}
