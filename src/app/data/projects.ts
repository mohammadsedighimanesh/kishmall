export type ProjectCategory = 'research' | 'open-source' | 'teaching' | 'industry'

export interface Project {
  id: string
  category: ProjectCategory
  titleEn: string
  titleFa: string
  descriptionEn: string
  descriptionFa: string
  longDescriptionEn: string
  longDescriptionFa: string
  techStack: string[]
  imageUrl?: string
  links: {
    github?: string
    demo?: string
    paper?: string
    docs?: string
  }
  year: number
  featured: boolean
}

export const projects: Project[] = [
  {
    id: 'persian-bert',
    category: 'research',
    titleEn: 'PersianBERT',
    titleFa: 'PersianBERT',
    descriptionEn: 'A large pre-trained BERT model for Persian, trained on 80GB of web text and achieving SOTA on 6 NLP benchmarks.',
    descriptionFa: 'مدل BERT بزرگ پیش‌آموزش‌دیده برای فارسی که روی ۸۰ گیگابایت متن وب آموزش دیده و در ۶ بنچمارک NLP به وضعیت هنر دست یافته.',
    longDescriptionEn: `PersianBERT is our flagship pre-trained language model for Persian. It is built on the BERT-Large architecture and trained on a diverse 80GB corpus of Persian web text, news, books, and Wikipedia.

The model is available on Hugging Face Hub and has been downloaded over 50,000 times. It has been adopted by researchers at universities across Iran, and serves as the backbone for several downstream task models including NER, sentiment analysis, and question answering.

The training corpus was built using a custom web crawler targeting Persian domains, with extensive deduplication and quality filtering. The pre-training used masked language modeling and next sentence prediction objectives over 4 weeks on 8 A100 GPUs.`,
    longDescriptionFa: `PersianBERT مدل زبانی پیش‌آموزش‌دیده اصلی ما برای فارسی است. بر پایه معماری BERT-Large ساخته شده و روی پیکره‌ای متنوع ۸۰ گیگابایتی از متن وب، اخبار، کتاب‌ها و ویکی‌پدیای فارسی آموزش دیده است.

این مدل در Hugging Face Hub در دسترس است و بیش از ۵۰۰۰۰ بار دانلود شده است. توسط پژوهشگران دانشگاه‌های سراسر ایران پذیرفته شده و پشتوانه چندین مدل وظیفه پایین‌دستی از جمله NER، تحلیل احساس و پرسش و پاسخ است.`,
    techStack: ['Python', 'PyTorch', 'Hugging Face Transformers', 'BERT', 'FastAPI', 'Docker'],
    imageUrl: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&h=450&fit=crop',
    links: {
      github: 'https://github.com/arash-mohammadi/persian-bert',
      demo: 'https://huggingface.co/arash-m/persian-bert',
      paper: '/publications/persian-bert-pretraining-2024',
    },
    year: 2024,
    featured: true,
  },
  {
    id: 'parsivar-nlp',
    category: 'open-source',
    titleEn: 'ParsiVar — Persian NLP Toolkit',
    titleFa: 'ParsiVar — مجموعه ابزار NLP فارسی',
    descriptionEn: 'An open-source Python library for Persian text preprocessing: tokenization, normalization, stemming, and morphological analysis.',
    descriptionFa: 'کتابخانه متن‌باز پایتون برای پیش‌پردازش متن فارسی: توکن‌سازی، نرمال‌سازی، ریشه‌یابی و تحلیل صرفی.',
    longDescriptionEn: `ParsiVar is a comprehensive Python library for Persian text preprocessing and analysis. It provides essential NLP building blocks specifically designed for the complexities of the Persian language, including:

- Unicode normalization and character-level cleaning
- Sentence and word tokenization with handling of Arabic numerals and punctuation
- Stemmer and lemmatizer based on morphological rules
- Part-of-speech tagger trained on the Persian Dependency Treebank
- Sentence boundary detection

The library has 2,400+ GitHub stars and is used in production by several Iranian tech companies.`,
    longDescriptionFa: `ParsiVar یک کتابخانه پایتون جامع برای پیش‌پردازش و تحلیل متن فارسی است. بلوک‌های پایه NLP ضروری را که به طور خاص برای پیچیدگی‌های زبان فارسی طراحی شده‌اند ارائه می‌دهد.

این کتابخانه بیش از ۲۴۰۰ ستاره GitHub دارد و در محصولات چندین شرکت فناوری ایرانی استفاده می‌شود.`,
    techStack: ['Python', 'NLTK', 'Scikit-learn', 'pytest', 'Sphinx'],
    imageUrl: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&h=450&fit=crop',
    links: {
      github: 'https://github.com/arash-mohammadi/parsivar',
      docs: 'https://parsivar.readthedocs.io',
    },
    year: 2023,
    featured: true,
  },
  {
    id: 'persian-qa-dataset',
    category: 'research',
    titleEn: 'PersianQA — A Question Answering Dataset',
    titleFa: 'PersianQA — مجموعه داده پرسش و پاسخ',
    descriptionEn: 'A reading comprehension dataset of 9,000 Persian question-answer pairs on Persian Wikipedia, following the SQuAD format.',
    descriptionFa: 'مجموعه داده درک مطلب شامل ۹۰۰۰ جفت پرسش-پاسخ فارسی از ویکی‌پدیا به فرمت SQuAD.',
    longDescriptionEn: `PersianQA is the first large-scale reading comprehension dataset for Persian, modeled after the Stanford Question Answering Dataset (SQuAD). It contains 9,000 question-answer pairs sourced from Persian Wikipedia articles covering history, science, culture, and current events.

Annotations were created by native Persian speakers using a custom web interface. Each question has a corresponding answer span extracted directly from the context passage. The dataset includes both answerable and unanswerable questions (SQuAD v2 style).`,
    longDescriptionFa: `PersianQA اولین مجموعه داده درک مطلب در مقیاس بزرگ برای فارسی است که بر اساس مجموعه داده پرسش و پاسخ استنفورد (SQuAD) مدل‌سازی شده است. شامل ۹۰۰۰ جفت پرسش-پاسخ از مقالات ویکی‌پدیا فارسی در حوزه‌های تاریخ، علوم، فرهنگ و رویدادهای جاری است.`,
    techStack: ['Python', 'JSON', 'React', 'Hugging Face Datasets'],
    imageUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=450&fit=crop',
    links: {
      github: 'https://github.com/arash-mohammadi/persian-qa',
      demo: 'https://huggingface.co/datasets/arash-m/persian-qa',
    },
    year: 2023,
    featured: false,
  },
  {
    id: 'nlp-course',
    category: 'teaching',
    titleEn: 'NLP with Transformers — Open Course',
    titleFa: 'NLP با ترانسفورمرها — دوره آزاد',
    descriptionEn: 'A 16-week graduate-level course on modern NLP with Transformers, fully taught in Persian with open lecture notes and code.',
    descriptionFa: 'دوره ۱۶ هفته‌ای مقطع تحصیلات تکمیلی در NLP مدرن با ترانسفورمرها، کاملاً به فارسی با یادداشت‌ها و کد باز.',
    longDescriptionEn: `An open-access graduate course on Natural Language Processing with Transformers, taught in Persian at the University of Tehran. All lecture slides, problem sets, and coding assignments are freely available on GitHub.

The course covers: attention mechanisms, BERT and its variants, GPT and autoregressive models, multilingual NLP, information extraction, question answering, dialogue systems, and the ethics of AI.

Over 3,000 students have accessed course materials online beyond the enrolled class.`,
    longDescriptionFa: `یک دوره تحصیلات تکمیلی آزاد در پردازش زبان طبیعی با ترانسفورمرها به فارسی در دانشگاه تهران. تمام اسلایدهای سخنرانی، تمرینات و تکالیف برنامه‌نویسی به صورت رایگان روی GitHub در دسترس هستند.`,
    techStack: ['Jupyter Notebook', 'PyTorch', 'Hugging Face', 'Python', 'LaTeX'],
    imageUrl: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&h=450&fit=crop',
    links: {
      github: 'https://github.com/arash-mohammadi/nlp-course-fa',
    },
    year: 2022,
    featured: false,
  },
  {
    id: 'clinical-nlp-industry',
    category: 'industry',
    titleEn: 'ClinicalNLP — Persian Medical Text Analysis',
    titleFa: 'ClinicalNLP — تحلیل متن پزشکی فارسی',
    descriptionEn: 'An NLP system for extracting structured information from Persian clinical notes and electronic health records.',
    descriptionFa: 'سیستم NLP برای استخراج اطلاعات ساختاریافته از یادداشت‌های بالینی فارسی و پرونده‌های سلامت الکترونیک.',
    longDescriptionEn: `ClinicalNLP is an end-to-end NLP pipeline for processing Persian clinical text, developed in collaboration with a major Iranian hospital network. The system extracts diagnoses, medications, procedures, and patient demographics from unstructured clinical notes.

Key components: a domain-adapted language model fine-tuned on Persian medical literature, a named entity recognition module for 12 clinical entity types, a relation extraction module, and a de-identification module compliant with Iranian health data regulations.`,
    longDescriptionFa: `ClinicalNLP یک خط لوله NLP سرتاسری برای پردازش متن بالینی فارسی است که در همکاری با یک شبکه بزرگ بیمارستانی ایرانی توسعه یافته است. سیستم تشخیص‌ها، داروها، اقدامات و اطلاعات جمعیت‌شناختی بیمار را از یادداشت‌های بالینی بدون ساختار استخراج می‌کند.`,
    techStack: ['Python', 'PyTorch', 'FastAPI', 'PostgreSQL', 'Docker', 'Kubernetes'],
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=450&fit=crop',
    links: {},
    year: 2023,
    featured: true,
  },
]

export const projectCategories: { value: ProjectCategory | 'all'; labelEn: string; labelFa: string }[] = [
  { value: 'all', labelEn: 'All', labelFa: 'همه' },
  { value: 'research', labelEn: 'Research', labelFa: 'پژوهش' },
  { value: 'open-source', labelEn: 'Open Source', labelFa: 'متن‌باز' },
  { value: 'teaching', labelEn: 'Teaching', labelFa: 'آموزش' },
  { value: 'industry', labelEn: 'Industry', labelFa: 'صنعت' },
]
