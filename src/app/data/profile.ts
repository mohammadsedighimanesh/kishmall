export interface EducationEntry {
  degreeEn: string
  degreeFa: string
  institutionEn: string
  institutionFa: string
  year: string
  descriptionEn?: string
  descriptionFa?: string
}

export interface ExperienceEntry {
  titleEn: string
  titleFa: string
  organizationEn: string
  organizationFa: string
  period: string
  descriptionEn: string
  descriptionFa: string
}

export interface SkillGroup {
  categoryEn: string
  categoryFa: string
  items: string[]
}

export interface AwardEntry {
  titleEn: string
  titleFa: string
  organizationEn: string
  organizationFa: string
  year: string
}

export interface Profile {
  nameEn: string
  nameFa: string
  titleEn: string
  titleFa: string
  bioShortEn: string
  bioShortFa: string
  bioLongEn: string
  bioLongFa: string
  email: string
  location: string
  locationFa: string
  avatarUrl: string
  social: {
    github?: string
    googleScholar?: string
    linkedin?: string
    twitter?: string
    orcid?: string
    researchGate?: string
  }
  education: EducationEntry[]
  experience: ExperienceEntry[]
  skills: SkillGroup[]
  awards: AwardEntry[]
  researchInterestsEn: string[]
  researchInterestsFa: string[]
}

export const profile: Profile = {
  nameEn: 'Dr. Mohammad Sedighi Manesh',
  nameFa: 'دکتر محمد صدیقی منش',
  titleEn: 'Assistant Professor · Computational Linguistics & AI',
  titleFa: 'استادیار · زبان‌شناسی محاسباتی و هوش مصنوعی',
  bioShortEn:
    'Researcher in natural language processing, machine learning, and computational linguistics. I build tools and models that understand and generate human language — with a focus on Persian and low-resource languages.',
  bioShortFa:
    'پژوهشگر در زمینه پردازش زبان طبیعی، یادگیری ماشین و زبان‌شناسی محاسباتی. ابزارها و مدل‌هایی می‌سازم که زبان انسانی را درک و تولید می‌کنند — با تمرکز بر زبان فارسی و زبان‌های کم‌منبع.',
  bioLongEn: `I am an Assistant Professor of Computational Linguistics and Artificial Intelligence at the University of Tehran. My research lies at the intersection of natural language processing, machine learning, and cognitive science.

My primary focus is on developing robust NLP systems for Persian and other morphologically rich, low-resource languages. I am particularly interested in pre-trained language models, information extraction, question answering, and machine translation.

Before joining the University of Tehran, I completed my postdoctoral fellowship at the Max Planck Institute for Intelligent Systems in Tübingen, Germany, where I worked with the Natural Language Processing group. I received my Ph.D. in Computer Science from Sharif University of Technology in 2018.

I have published over 40 papers in top-tier venues including ACL, EMNLP, NAACL, NeurIPS, and IEEE TNNLS. My work has been supported by grants from the Iran National Science Foundation and the European Research Council.`,
  bioLongFa: `من استادیار زبان‌شناسی محاسباتی و هوش مصنوعی در دانشگاه تهران هستم. پژوهش‌هایم در تقاطع پردازش زبان طبیعی، یادگیری ماشین و علوم شناختی قرار دارد.

تمرکز اصلی من بر توسعه سیستم‌های NLP پایدار برای زبان فارسی و سایر زبان‌های کم‌منبع با ساختار صرفی غنی است. به ویژه به مدل‌های زبانی پیش‌آموزش‌دیده، استخراج اطلاعات، پرسش و پاسخ و ترجمه ماشینی علاقه دارم.

پیش از پیوستن به دانشگاه تهران، فلوشیپ پست‌دکترای خود را در مؤسسه ماکس پلانک برای سیستم‌های هوشمند در توبینگن آلمان، در گروه پردازش زبان طبیعی گذراندم. دکترای خود را در رشته علوم کامپیوتر از دانشگاه صنعتی شریف در سال ۱۳۹۷ دریافت کردم.

بیش از ۴۰ مقاله در مجلات و کنفرانس‌های معتبر از جمله ACL، EMNLP، NAACL، NeurIPS و IEEE TNNLS منتشر کرده‌ام. پژوهش‌هایم با حمایت صندوق ملی علم ایران و شورای اروپایی تحقیقات انجام شده است.`,
  email: 'a.mohammadi@ut.ac.ir',
  location: 'Tehran, Iran',
  locationFa: 'تهران، ایران',
  avatarUrl: `${import.meta.env.BASE_URL}media/mohammad.png`,
  social: {
    github: 'https://github.com/arash-mohammadi',
    googleScholar: 'https://scholar.google.com/citations?user=example',
    linkedin: 'https://linkedin.com/in/arash-mohammadi',
    orcid: 'https://orcid.org/0000-0001-2345-6789',
    researchGate: 'https://researchgate.net/profile/Arash_Mohammadi',
  },
  education: [
    {
      degreeEn: 'Ph.D. in Computer Science',
      degreeFa: 'دکترا در علوم کامپیوتر',
      institutionEn: 'Sharif University of Technology',
      institutionFa: 'دانشگاه صنعتی شریف',
      year: '2014 – 2018',
      descriptionEn: 'Dissertation: Transfer Learning for Low-Resource Persian NLP',
      descriptionFa: 'رساله: یادگیری انتقالی برای NLP فارسی با منابع کم',
    },
    {
      degreeEn: 'M.Sc. in Artificial Intelligence',
      degreeFa: 'کارشناسی ارشد هوش مصنوعی',
      institutionEn: 'University of Tehran',
      institutionFa: 'دانشگاه تهران',
      year: '2011 – 2014',
    },
    {
      degreeEn: 'B.Sc. in Software Engineering',
      degreeFa: 'کارشناسی مهندسی نرم‌افزار',
      institutionEn: 'Isfahan University of Technology',
      institutionFa: 'دانشگاه صنعتی اصفهان',
      year: '2007 – 2011',
    },
  ],
  experience: [
    {
      titleEn: 'Assistant Professor',
      titleFa: 'استادیار',
      organizationEn: 'University of Tehran, Dept. of Electrical and Computer Engineering',
      organizationFa: 'دانشگاه تهران، دانشکده مهندسی برق و کامپیوتر',
      period: '2021 – Present',
      descriptionEn: 'Teaching graduate courses in NLP and Machine Learning. Supervising 6 Ph.D. and 12 M.Sc. students.',
      descriptionFa: 'تدریس دروس تحصیلات تکمیلی در NLP و یادگیری ماشین. نظارت بر ۶ دانشجوی دکترا و ۱۲ دانشجوی ارشد.',
    },
    {
      titleEn: 'Postdoctoral Researcher',
      titleFa: 'پژوهشگر پست‌دکترا',
      organizationEn: 'Max Planck Institute for Intelligent Systems, Tübingen',
      organizationFa: 'موسسه ماکس پلانک برای سیستم‌های هوشمند، توبینگن',
      period: '2018 – 2021',
      descriptionEn: 'Research on multilingual representation learning and cross-lingual transfer.',
      descriptionFa: 'پژوهش روی یادگیری بازنمایی چندزبانه و انتقال بین‌زبانی.',
    },
  ],
  skills: [
    {
      categoryEn: 'Research',
      categoryFa: 'پژوهش',
      items: ['Natural Language Processing', 'Machine Learning', 'Deep Learning', 'Computational Linguistics'],
    },
    {
      categoryEn: 'Programming',
      categoryFa: 'برنامه‌نویسی',
      items: ['Python', 'PyTorch', 'TensorFlow', 'Hugging Face Transformers', 'NLTK', 'spaCy'],
    },
    {
      categoryEn: 'Tools & Platforms',
      categoryFa: 'ابزارها و پلتفرم‌ها',
      items: ['Linux', 'Git', 'Docker', 'SLURM', 'Weights & Biases', 'LaTeX'],
    },
    {
      categoryEn: 'Languages',
      categoryFa: 'زبان‌ها',
      items: ['Persian (Native)', 'English (Fluent)', 'German (Intermediate)', 'Arabic (Reading)'],
    },
  ],
  awards: [
    {
      titleEn: 'Best Paper Award',
      titleFa: 'جایزه بهترین مقاله',
      organizationEn: 'ACL 2023',
      organizationFa: 'ACL 2023',
      year: '2023',
    },
    {
      titleEn: 'Young Researcher Award',
      titleFa: 'جایزه پژوهشگر جوان',
      organizationEn: 'Iran National Science Foundation',
      organizationFa: 'صندوق ملی علم ایران',
      year: '2022',
    },
    {
      titleEn: 'Outstanding Dissertation Award',
      titleFa: 'جایزه رساله برجسته',
      organizationEn: 'Sharif University of Technology',
      organizationFa: 'دانشگاه صنعتی شریف',
      year: '2018',
    },
  ],
  researchInterestsEn: [
    'Natural Language Processing',
    'Pre-trained Language Models',
    'Low-Resource Languages',
    'Persian NLP',
    'Information Extraction',
    'Question Answering',
    'Machine Translation',
    'Cross-lingual Transfer',
  ],
  researchInterestsFa: [
    'پردازش زبان طبیعی',
    'مدل‌های زبانی پیش‌آموزش‌دیده',
    'زبان‌های کم‌منبع',
    'NLP فارسی',
    'استخراج اطلاعات',
    'پرسش و پاسخ',
    'ترجمه ماشینی',
    'انتقال بین‌زبانی',
  ],
}
