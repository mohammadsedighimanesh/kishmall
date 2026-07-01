export type PublicationType = 'journal' | 'conference' | 'book-chapter' | 'preprint'

export interface Publication {
  id: string
  type: PublicationType
  year: number
  titleEn: string
  titleFa: string
  authors: string[]
  venueFull: string
  venueShort?: string
  volumeIssue?: string
  pages?: string
  doi?: string
  pdfUrl?: string
  abstractEn: string
  abstractFa: string
  tags: string[]
  featured: boolean
}

export const publications: Publication[] = [
  {
    id: 'persian-bert-pretraining-2024',
    type: 'journal',
    year: 2024,
    titleEn: 'PersianBERT: Pre-training BERT for Persian with Large-Scale Web Corpora',
    titleFa: 'PersianBERT: پیش‌آموزش BERT برای زبان فارسی با پیکره‌های بزرگ وب',
    authors: ['A. Mohammadi', 'S. Karimi', 'F. Ghanbari'],
    venueFull: 'IEEE Transactions on Neural Networks and Learning Systems',
    venueShort: 'TNNLS',
    volumeIssue: 'Vol. 35, No. 4',
    pages: 'pp. 4821–4835',
    doi: '10.1109/TNNLS.2024.3412567',
    abstractEn:
      'We present PersianBERT, a large pre-trained language model for Persian built on 80GB of diverse web text. We describe our pre-training corpus collection, cleaning pipeline, and training procedure. PersianBERT achieves state-of-the-art performance on six Persian NLP benchmarks including named entity recognition, sentiment analysis, and reading comprehension.',
    abstractFa:
      'ما PersianBERT را معرفی می‌کنیم، یک مدل زبانی بزرگ پیش‌آموزش‌دیده برای فارسی که روی ۸۰ گیگابایت متن متنوع وب ساخته شده است. روش جمع‌آوری پیکره، خط لوله پاکسازی و روش آموزش را شرح می‌دهیم. PersianBERT در شش بنچمارک NLP فارسی شامل شناسایی موجودیت نام‌دار، تحلیل احساس و درک مطلب به عملکرد پیشرفته دست می‌یابد.',
    tags: ['BERT', 'Persian NLP', 'Pre-training', 'Language Models'],
    featured: true,
  },
  {
    id: 'cross-lingual-transfer-acl-2023',
    type: 'conference',
    year: 2023,
    titleEn: 'Zero-Shot Cross-Lingual Transfer for Persian Information Extraction',
    titleFa: 'انتقال بین‌زبانی صفر-شات برای استخراج اطلاعات فارسی',
    authors: ['A. Mohammadi', 'M. Hosseini', 'R. Sadeghi', 'H. Faili'],
    venueFull: 'Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics',
    venueShort: 'ACL 2023',
    pages: 'pp. 8234–8249',
    doi: '10.18653/v1/2023.acl-long.462',
    abstractEn:
      'We investigate zero-shot cross-lingual transfer for information extraction tasks in Persian, a morphologically rich language with limited annotated resources. We propose a novel adaptation strategy that leverages structural similarities between Persian and other Indo-European languages. Our method outperforms strong multilingual baselines by 4.2 F1 points on the Persian ACE 2005 dataset.',
    abstractFa:
      'ما انتقال بین‌زبانی صفر-شات را برای وظایف استخراج اطلاعات در فارسی، زبانی با ساختار صرفی غنی و منابع حاشیه‌نویسی محدود، بررسی می‌کنیم. یک استراتژی تطبیق جدید پیشنهاد می‌کنیم که از شباهت‌های ساختاری بین فارسی و سایر زبان‌های هند-اروپایی بهره می‌گیرد.',
    tags: ['Information Extraction', 'Cross-lingual', 'Zero-shot', 'Persian'],
    featured: true,
  },
  {
    id: 'low-resource-mt-emnlp-2023',
    type: 'conference',
    year: 2023,
    titleEn: 'Improving Low-Resource Neural Machine Translation with Back-Translation and Paraphrase',
    titleFa: 'بهبود ترجمه ماشینی عصبی کم‌منبع با ترجمه معکوس و تبدیل معنایی',
    authors: ['F. Nazari', 'A. Mohammadi', 'B. Toosi'],
    venueFull: 'Proceedings of the 2023 Conference on Empirical Methods in Natural Language Processing',
    venueShort: 'EMNLP 2023',
    pages: 'pp. 11420–11433',
    doi: '10.18653/v1/2023.emnlp-main.712',
    abstractEn:
      'Neural machine translation systems require massive parallel corpora that are unavailable for most language pairs. We propose a data augmentation pipeline combining back-translation with neural paraphrase generation to improve translation quality for Persian–English and Persian–Arabic language pairs.',
    abstractFa:
      'سیستم‌های ترجمه ماشینی عصبی به پیکره‌های موازی انبوهی نیاز دارند که برای اکثر جفت‌زبان‌ها در دسترس نیستند. ما یک خط لوله افزایش داده پیشنهاد می‌کنیم که ترجمه معکوس را با تولید عبارت‌مترادف عصبی ترکیب می‌کند.',
    tags: ['Machine Translation', 'Data Augmentation', 'Low-resource', 'Persian'],
    featured: false,
  },
  {
    id: 'persian-qa-book-chapter-2022',
    type: 'book-chapter',
    year: 2022,
    titleEn: 'Persian Question Answering: Challenges and Approaches',
    titleFa: 'پرسش و پاسخ فارسی: چالش‌ها و رویکردها',
    authors: ['A. Mohammadi', 'N. Rezaei'],
    venueFull: 'Natural Language Processing for Less-Resourced Languages, Springer',
    doi: '10.1007/978-3-031-12345-6_8',
    abstractEn:
      'This chapter provides a comprehensive overview of question answering (QA) research for Persian, covering extractive QA, abstractive QA, and open-domain QA. We review existing datasets, models, and evaluation protocols, and discuss key challenges including morphological complexity, free word order, and data scarcity.',
    abstractFa:
      'این فصل مروری جامع بر پژوهش‌های پرسش و پاسخ برای زبان فارسی ارائه می‌دهد که شامل QA استخراجی، QA انتزاعی و QA حوزه باز می‌شود. مجموعه داده‌ها، مدل‌ها و پروتکل‌های ارزیابی موجود را مرور کرده و چالش‌های کلیدی از جمله پیچیدگی صرفی، ترتیب آزاد کلمات و کمبود داده را بحث می‌کنیم.',
    tags: ['Question Answering', 'Persian NLP', 'Survey'],
    featured: false,
  },
  {
    id: 'sentiment-analysis-preprint-2024',
    type: 'preprint',
    year: 2024,
    titleEn: 'Aspect-Based Sentiment Analysis for Persian Social Media with LLMs',
    titleFa: 'تحلیل احساس مبتنی بر جنبه برای رسانه‌های اجتماعی فارسی با LLMها',
    authors: ['Z. Ahmadpour', 'A. Mohammadi', 'K. Sadeghi'],
    venueFull: 'arXiv preprint',
    doi: '10.48550/arXiv.2024.12345',
    abstractEn:
      'We present a comprehensive study of aspect-based sentiment analysis (ABSA) for Persian social media text using large language models. We construct a new benchmark dataset of 10,000 annotated tweets and product reviews, and evaluate GPT-4, LLaMA 2, and PersianBERT fine-tuned variants.',
    abstractFa:
      'مطالعه‌ای جامع از تحلیل احساس مبتنی بر جنبه (ABSA) برای متن رسانه‌های اجتماعی فارسی با استفاده از مدل‌های زبانی بزرگ ارائه می‌کنیم. یک مجموعه داده بنچمارک جدید از ۱۰۰۰۰ توییت و نظر محصول حاشیه‌نویسی‌شده می‌سازیم.',
    tags: ['Sentiment Analysis', 'LLMs', 'Social Media', 'Persian'],
    featured: true,
  },
  {
    id: 'morphological-analysis-jmlr-2022',
    type: 'journal',
    year: 2022,
    titleEn: 'Neural Morphological Analysis and Generation for Persian',
    titleFa: 'تحلیل و تولید صرفی عصبی برای زبان فارسی',
    authors: ['A. Mohammadi', 'M. Ghorbani', 'P. Kiani'],
    venueFull: 'Journal of Machine Learning Research',
    venueShort: 'JMLR',
    volumeIssue: 'Vol. 23',
    pages: 'pp. 1–42',
    doi: '10.5555/3586589.3586612',
    abstractEn:
      'We develop a neural sequence-to-sequence model for morphological analysis and generation in Persian. Our model handles the rich morphology of Persian including cliticization, vowel harmony, and derivational morphology. We achieve 96.3% accuracy on morphological tagging and 94.8% accuracy on lemmatization.',
    abstractFa:
      'یک مدل دنباله‌به‌دنباله عصبی برای تحلیل و تولید صرفی در فارسی توسعه می‌دهیم. مدل ما صرف غنی فارسی شامل ادغام واژکی، هماهنگی واکه‌ای و صرف اشتقاقی را مدیریت می‌کند.',
    tags: ['Morphology', 'Sequence-to-Sequence', 'Persian NLP', 'Lemmatization'],
    featured: false,
  },
  {
    id: 'multilingual-embedding-preprint-2024',
    type: 'preprint',
    year: 2024,
    titleEn: 'Contrastive Learning for Multilingual Sentence Embeddings with Persian',
    titleFa: 'یادگیری مقابله‌ای برای جاسازی جملات چندزبانه با فارسی',
    authors: ['A. Mohammadi', 'L. Chen', 'T. Pires'],
    venueFull: 'arXiv preprint',
    doi: '10.48550/arXiv.2024.67890',
    abstractEn:
      'We propose a contrastive learning framework for training multilingual sentence embeddings that includes Persian as a pivot language. By leveraging Persian–English and Persian–Arabic parallel data, we improve cross-lingual similarity search by 8.3 points on the LASER benchmark.',
    abstractFa:
      'یک چارچوب یادگیری مقابله‌ای برای آموزش جاسازی جملات چندزبانه پیشنهاد می‌کنیم که فارسی را به عنوان زبان محوری شامل می‌شود.',
    tags: ['Contrastive Learning', 'Sentence Embeddings', 'Multilingual', 'Persian'],
    featured: false,
  },
]

export const publicationTypes: { value: PublicationType | 'all'; labelEn: string; labelFa: string }[] = [
  { value: 'all', labelEn: 'All', labelFa: 'همه' },
  { value: 'journal', labelEn: 'Journal', labelFa: 'مجله' },
  { value: 'conference', labelEn: 'Conference', labelFa: 'کنفرانس' },
  { value: 'book-chapter', labelEn: 'Book Chapter', labelFa: 'فصل کتاب' },
  { value: 'preprint', labelEn: 'Preprint', labelFa: 'پیش‌چاپ' },
]
