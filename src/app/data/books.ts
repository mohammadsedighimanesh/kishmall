export interface Book {
  id: string
  titleEn: string
  titleFa: string
  subtitleEn: string
  subtitleFa: string
  publisherEn: string
  publisherFa: string
  year: string
  editionEn: string
  editionFa: string
  pages: number
  descriptionEn: string
  descriptionFa: string
  isbn?: string
  downloadUrl?: string
  featured: boolean
  theme: 'gold' | 'blue' | 'emerald' | 'violet' | 'rose' | 'cyan'
}

export const books: Book[] = [
  {
    id: 'persian-nlp-foundations',
    titleEn: 'Foundations of Persian Natural Language Processing',
    titleFa: 'مبانی پردازش زبان طبیعی فارسی',
    subtitleEn: 'Models, datasets, and evaluation methods',
    subtitleFa: 'مدل‌ها، داده‌ها و روش‌های ارزیابی',
    publisherEn: 'University of Tehran Press',
    publisherFa: 'انتشارات دانشگاه تهران',
    year: '2024',
    editionEn: 'First edition',
    editionFa: 'چاپ اول',
    pages: 384,
    descriptionEn: 'A practical and research-oriented introduction to building Persian NLP systems, covering tokenization, language models, benchmarks, and deployment.',
    descriptionFa: 'راهنمایی پژوهشی و کاربردی برای ساخت سامانه‌های NLP فارسی؛ شامل توکن‌سازی، مدل‌های زبانی، بنچمارک‌ها و استقرار.',
    isbn: '978-600-00-0001-2',
    featured: true,
    theme: 'gold',
  },
  {
    id: 'low-resource-language-models',
    titleEn: 'Low-Resource Language Models',
    titleFa: 'مدل‌های زبانی کم‌منبع',
    subtitleEn: 'Transfer learning for underrepresented languages',
    subtitleFa: 'یادگیری انتقالی برای زبان‌های کمترنماینده',
    publisherEn: 'Springer Studies in AI',
    publisherFa: 'Springer Studies in AI',
    year: '2023',
    editionEn: 'Second edition',
    editionFa: 'چاپ دوم',
    pages: 296,
    descriptionEn: 'A concise guide to training, adapting, and evaluating language models when annotated data and compute budgets are limited.',
    descriptionFa: 'راهنمایی فشرده برای آموزش، سازگارکردن و ارزیابی مدل‌های زبانی زمانی که داده‌ی برچسب‌دار و توان محاسباتی محدود است.',
    featured: true,
    theme: 'blue',
  },
  {
    id: 'computational-linguistics-handbook',
    titleEn: 'Handbook of Computational Linguistics',
    titleFa: 'راهنمای زبان‌شناسی محاسباتی',
    subtitleEn: 'From theory to reproducible experiments',
    subtitleFa: 'از نظریه تا آزمایش‌های بازتولیدپذیر',
    publisherEn: 'Sharif Academic Press',
    publisherFa: 'نشر دانشگاهی شریف',
    year: '2022',
    editionEn: 'Third edition',
    editionFa: 'چاپ سوم',
    pages: 420,
    descriptionEn: 'A broad reference for students and researchers working across linguistics, machine learning, and cognitive science.',
    descriptionFa: 'مرجعی جامع برای دانشجویان و پژوهشگران در تقاطع زبان‌شناسی، یادگیری ماشین و علوم شناختی.',
    featured: true,
    theme: 'emerald',
  },
  {
    id: 'neural-information-extraction',
    titleEn: 'Neural Information Extraction',
    titleFa: 'استخراج اطلاعات عصبی',
    subtitleEn: 'Entities, relations, and event structures',
    subtitleFa: 'موجودیت‌ها، روابط و ساختار رویدادها',
    publisherEn: 'MIT Research Notes',
    publisherFa: 'MIT Research Notes',
    year: '2021',
    editionEn: 'First edition',
    editionFa: 'چاپ اول',
    pages: 312,
    descriptionEn: 'A technical volume on neural approaches to named entity recognition, relation extraction, and event extraction.',
    descriptionFa: 'اثری فنی درباره‌ی رویکردهای عصبی برای شناسایی موجودیت نام‌دار، استخراج رابطه و استخراج رویداد.',
    featured: false,
    theme: 'violet',
  },
  {
    id: 'academic-writing-for-ai',
    titleEn: 'Academic Writing for AI Researchers',
    titleFa: 'نگارش دانشگاهی برای پژوهشگران هوش مصنوعی',
    subtitleEn: 'Papers, reviews, and reproducible artifacts',
    subtitleFa: 'مقاله، داوری و آثار بازتولیدپذیر',
    publisherEn: 'Open Science Press',
    publisherFa: 'Open Science Press',
    year: '2020',
    editionEn: 'Second edition',
    editionFa: 'چاپ دوم',
    pages: 278,
    descriptionEn: 'A field guide for writing clearer research papers, preparing reproducibility packages, and responding to peer review.',
    descriptionFa: 'راهنمایی عملی برای نوشتن مقاله‌های شفاف‌تر، آماده‌سازی بسته‌های بازتولیدپذیری و پاسخ به داوری.',
    featured: false,
    theme: 'rose',
  },
  {
    id: 'machine-translation-persian',
    titleEn: 'Machine Translation for Persian',
    titleFa: 'ترجمه ماشینی برای فارسی',
    subtitleEn: 'Corpora, evaluation, and deployment',
    subtitleFa: 'پیکره‌ها، ارزیابی و استقرار',
    publisherEn: 'NLP Lab Monographs',
    publisherFa: 'تک‌نگاشت‌های آزمایشگاه NLP',
    year: '2019',
    editionEn: 'First edition',
    editionFa: 'چاپ اول',
    pages: 352,
    descriptionEn: 'A practical treatment of Persian machine translation pipelines from corpus preparation to model serving.',
    descriptionFa: 'بررسی کاربردی خط لوله‌های ترجمه ماشینی فارسی، از آماده‌سازی پیکره تا سرویس‌دهی مدل.',
    featured: false,
    theme: 'cyan',
  },
]
