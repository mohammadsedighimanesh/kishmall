export interface LifeTimelineEntry {
  id: string
  icon: 'spark' | 'book' | 'school' | 'work' | 'today'
  yearEn: string
  yearFa: string
  titleEn: string
  titleFa: string
  textEn: string
  textFa: string
  iconUrl?: string
}

export const lifeTimeline: LifeTimelineEntry[] = [
  {
    id: 'childhood',
    icon: 'spark',
    yearEn: 'Childhood',
    yearFa: 'کودکی',
    titleEn: 'The First Questions',
    titleFa: 'اولین پرسش‌ها',
    textEn:
      'A quiet curiosity started early: taking things apart, listening closely to words, and wondering how ideas become tools.',
    textFa:
      'کنجکاوی از همان سال‌های اول شروع شد؛ باز کردن چیزها، دقیق گوش دادن به واژه‌ها و فکر کردن به اینکه ایده‌ها چطور به ابزار تبدیل می‌شوند.',
  },
  {
    id: 'teenage',
    icon: 'book',
    yearEn: 'Teenage Years',
    yearFa: 'نوجوانی',
    titleEn: 'A Habit of Learning',
    titleFa: 'عادت به یادگیری',
    textEn:
      'Books, computers, and small experiments became a daily rhythm, shaping a love for language, logic, and patient problem solving.',
    textFa:
      'کتاب‌ها، کامپیوتر و آزمایش‌های کوچک تبدیل به ریتم روزمره شدند و علاقه به زبان، منطق و حل مسئله را شکل دادند.',
  },
  {
    id: 'university',
    icon: 'school',
    yearEn: 'University',
    yearFa: 'دانشگاه',
    titleEn: 'Finding the Field',
    titleFa: 'پیدا کردن مسیر',
    textEn:
      'Formal study connected scattered interests into one path: computational thinking, artificial intelligence, and the structure of human language.',
    textFa:
      'تحصیل دانشگاهی علاقه‌های پراکنده را به یک مسیر وصل کرد: تفکر محاسباتی، هوش مصنوعی و ساختار زبان انسان.',
  },
  {
    id: 'first-work',
    icon: 'work',
    yearEn: 'First Work',
    yearFa: 'شروع کار',
    titleEn: 'From Ideas to Impact',
    titleFa: 'از ایده تا اثر',
    textEn:
      'Research and teaching moved from private study into shared work: building systems, writing papers, and collaborating with students and teams.',
    textFa:
      'پژوهش و آموزش از مطالعه فردی به کار مشترک رسید؛ ساختن سامانه‌ها، نوشتن مقاله‌ها و همکاری با دانشجویان و تیم‌ها.',
  },
  {
    id: 'today',
    icon: 'today',
    yearEn: 'Today',
    yearFa: 'امروز',
    titleEn: 'A Living Practice',
    titleFa: 'مسیر زنده امروز',
    textEn:
      'The story is still moving: teaching, publishing, building, and searching for clearer ways to make technology understand people better.',
    textFa:
      'این داستان هنوز در حرکت است؛ تدریس، انتشار، ساختن و جست‌وجوی راه‌های روشن‌تر برای اینکه فناوری انسان را بهتر بفهمد.',
  },
]
