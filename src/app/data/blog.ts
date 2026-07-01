export interface BlogPost {
  slug: string
  titleEn: string
  titleFa: string
  excerptEn: string
  excerptFa: string
  contentEn: string
  contentFa: string
  date: string
  tags: string[]
  coverImageUrl?: string
  readingTimeMinutes: number
  featured: boolean
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'intro-to-transformers-persian',
    titleEn: 'Understanding Transformers: A Persian NLP Perspective',
    titleFa: 'درک ترانسفورمرها: دیدگاهی از NLP فارسی',
    excerptEn: 'A deep dive into transformer architectures and why they matter for Persian language processing — covering attention mechanisms, positional encoding, and practical fine-tuning tips.',
    excerptFa: 'بررسی عمیق معماری‌های ترانسفورمر و اهمیت آنها برای پردازش زبان فارسی — شامل مکانیزم‌های توجه، رمزگذاری موضعی و نکات عملی تنظیم دقیق.',
    date: '2024-09-15',
    tags: ['Transformers', 'NLP', 'Persian', 'Tutorial'],
    coverImageUrl: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1200&h=600&fit=crop',
    readingTimeMinutes: 12,
    featured: true,
    contentEn: `<h2>Introduction</h2>
<p>Transformer models have revolutionized natural language processing. Since their introduction in the landmark paper "Attention Is All You Need" (Vaswani et al., 2017), they have become the dominant architecture for virtually every NLP task. But how do they handle the specific challenges of Persian?</p>

<h2>The Attention Mechanism</h2>
<p>At the core of the transformer is the self-attention mechanism. For an input sequence of tokens <code>x₁, x₂, ..., xₙ</code>, self-attention computes a weighted representation of all tokens for each position.</p>

<p>The core formula is:</p>

<div class="math-display">Attention(Q, K, V) = softmax(QK<sup>T</sup> / √d<sub>k</sub>) · V</div>

<p>Where <strong>Q</strong> (queries), <strong>K</strong> (keys), and <strong>V</strong> (values) are learned projections of the input embeddings.</p>

<h2>Persian-Specific Challenges</h2>
<p>Persian presents unique challenges for transformers:</p>
<ul>
  <li><strong>Right-to-left script</strong>: Tokenization must handle RTL text correctly</li>
  <li><strong>Rich morphology</strong>: A single word can encode information that English expresses with multiple words</li>
  <li><strong>Cliticization</strong>: Pronouns and prepositions attach to other words (e.g., <em>کتابم</em> = "my book")</li>
  <li><strong>Script mixing</strong>: Persian text often contains Arabic, Latin numerals, and loanwords</li>
</ul>

<h2>Fine-tuning PersianBERT</h2>
<p>Here's a minimal example of fine-tuning PersianBERT for text classification using Hugging Face:</p>

<pre dir="ltr"><code class="language-python">from transformers import AutoTokenizer, AutoModelForSequenceClassification
import torch

model_name = "arash-m/persian-bert-base"
tokenizer = AutoTokenizer.from_pretrained(model_name)
model = AutoModelForSequenceClassification.from_pretrained(
    model_name,
    num_labels=2
)

text = "این فیلم فوق‌العاده بود!"
inputs = tokenizer(text, return_tensors="pt", padding=True)

with torch.no_grad():
    outputs = model(**inputs)
    logits = outputs.logits
    predicted_class = logits.argmax(-1).item()

print(f"Predicted class: {predicted_class}")
</code></pre>

<h2>Conclusion</h2>
<p>Transformers are powerful tools for Persian NLP, but realizing their full potential requires careful attention to Persian-specific preprocessing, tokenization, and fine-tuning strategies. In future posts, we'll explore each of these in more depth.</p>`,
    contentFa: `<h2>مقدمه</h2>
<p>مدل‌های ترانسفورمر پردازش زبان طبیعی را متحول کرده‌اند. از زمان معرفی آنها در مقاله نقطه عطف «توجه تنها چیزی است که نیاز دارید» (Vaswani و همکاران، ۲۰۱۷)، به معماری غالب برای تقریباً هر وظیفه NLP تبدیل شده‌اند. اما چگونه با چالش‌های خاص فارسی کنار می‌آیند؟</p>

<h2>مکانیزم توجه</h2>
<p>در هسته ترانسفورمر، مکانیزم خودتوجه قرار دارد. برای یک دنباله ورودی از توکن‌های <code>x₁, x₂, ..., xₙ</code>، خودتوجه یک بازنمایی وزن‌دار از تمام توکن‌ها را برای هر موضع محاسبه می‌کند.</p>

<div class="math-display">Attention(Q, K, V) = softmax(QK<sup>T</sup> / √d<sub>k</sub>) · V</div>

<h2>چالش‌های خاص فارسی</h2>
<p>فارسی چالش‌های منحصربه‌فردی برای ترانسفورمرها ایجاد می‌کند:</p>
<ul>
  <li><strong>خط راست‌به‌چپ</strong>: توکن‌سازی باید متن RTL را به درستی مدیریت کند</li>
  <li><strong>صرف غنی</strong>: یک کلمه می‌تواند اطلاعاتی را رمزگذاری کند که انگلیسی با چندین کلمه بیان می‌کند</li>
  <li><strong>ادغام واژکی</strong>: ضمایر و حروف اضافه به کلمات دیگر می‌چسبند (مثلاً <em>کتابم</em> = "کتاب من")</li>
</ul>

<h2>تنظیم دقیق PersianBERT</h2>
<p>این یک مثال حداقلی از تنظیم دقیق PersianBERT برای طبقه‌بندی متن با استفاده از Hugging Face است:</p>

<pre dir="ltr"><code class="language-python">from transformers import AutoTokenizer, AutoModelForSequenceClassification
import torch

model_name = "arash-m/persian-bert-base"
tokenizer = AutoTokenizer.from_pretrained(model_name)
model = AutoModelForSequenceClassification.from_pretrained(
    model_name, num_labels=2
)

text = "این فیلم فوق‌العاده بود!"
inputs = tokenizer(text, return_tensors="pt", padding=True)
outputs = model(**inputs)
predicted_class = outputs.logits.argmax(-1).item()
</code></pre>

<h2>نتیجه‌گیری</h2>
<p>ترانسفورمرها ابزارهای قدرتمندی برای NLP فارسی هستند، اما برای تحقق پتانسیل کامل آنها نیاز به توجه دقیق به پیش‌پردازش، توکن‌سازی و استراتژی‌های تنظیم دقیق خاص فارسی است.</p>`,
  },
  {
    slug: 'low-resource-nlp-guide',
    titleEn: 'Practical Guide to Low-Resource NLP',
    titleFa: 'راهنمای عملی NLP کم‌منبع',
    excerptEn: 'Strategies for building NLP systems when annotated data is scarce — including data augmentation, transfer learning, and few-shot prompting.',
    excerptFa: 'استراتژی‌هایی برای ساختن سیستم‌های NLP زمانی که داده‌های حاشیه‌نویسی‌شده کمیاب است — شامل افزایش داده، یادگیری انتقالی و پرامپتینگ تعداد کم نمونه.',
    date: '2024-06-20',
    tags: ['Low-resource', 'Transfer Learning', 'Data Augmentation'],
    coverImageUrl: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=1200&h=600&fit=crop',
    readingTimeMinutes: 10,
    featured: true,
    contentEn: `<h2>The Low-Resource Challenge</h2>
<p>Most NLP research assumes access to large annotated datasets. For Persian and many other languages, this assumption breaks down. How do we build effective systems with limited data?</p>

<h2>Strategy 1: Transfer Learning</h2>
<p>The most effective approach is to start with a pre-trained model and fine-tune it on your limited labeled data. With as few as 100–500 labeled examples, fine-tuning a large language model can significantly outperform training from scratch.</p>

<pre dir="ltr"><code class="language-python"># Efficient fine-tuning with LoRA (Parameter-Efficient Fine-Tuning)
from peft import get_peft_model, LoraConfig, TaskType

config = LoraConfig(
    task_type=TaskType.SEQ_CLS,
    r=16,
    lora_alpha=32,
    target_modules=["query", "value"],
    lora_dropout=0.1,
    bias="none",
)
model = get_peft_model(base_model, config)
model.print_trainable_parameters()
# trainable params: 294,912 || all params: 109,778,688 (0.27%)
</code></pre>

<h2>Strategy 2: Data Augmentation</h2>
<p>When you have limited labeled data, augmentation can help:</p>
<ul>
  <li><strong>Back-translation</strong>: Translate to English and back to Persian to create paraphrases</li>
  <li><strong>Synonym replacement</strong>: Replace words with synonyms from a Persian thesaurus</li>
  <li><strong>Random deletion/swap</strong>: EDA-style augmentation (use sparingly)</li>
</ul>

<h2>Conclusion</h2>
<p>Low-resource NLP is a solvable problem with the right combination of pre-training, smart augmentation, and efficient fine-tuning. The Persian NLP community has made remarkable progress — and the tools are more accessible than ever.</p>`,
    contentFa: `<h2>چالش کم‌منبع</h2>
<p>اکثر پژوهش‌های NLP دسترسی به مجموعه داده‌های بزرگ حاشیه‌نویسی‌شده را فرض می‌کنند. برای فارسی و بسیاری از زبان‌های دیگر، این فرض نقض می‌شود. چگونه سیستم‌های مؤثری با داده محدود بسازیم؟</p>

<h2>استراتژی ۱: یادگیری انتقالی</h2>
<p>مؤثرترین رویکرد شروع با یک مدل پیش‌آموزش‌دیده و تنظیم دقیق آن روی داده‌های برچسب‌دار محدود است. با کمتر از ۱۰۰ تا ۵۰۰ مثال برچسب‌دار، تنظیم دقیق یک مدل زبانی بزرگ می‌تواند به طور قابل توجهی از آموزش از ابتدا پیشی بگیرد.</p>

<h2>استراتژی ۲: افزایش داده</h2>
<p>وقتی داده برچسب‌دار محدود دارید، افزایش داده می‌تواند کمک کند:</p>
<ul>
  <li><strong>ترجمه معکوس</strong>: به انگلیسی و سپس به فارسی ترجمه کنید تا عبارات مترادف ایجاد شود</li>
  <li><strong>جایگزینی مترادف</strong>: کلمات را با مترادف‌هایی از تزاروس فارسی جایگزین کنید</li>
</ul>`,
  },
  {
    slug: 'persian-tokenization-deep-dive',
    titleEn: 'Persian Tokenization: Beyond Whitespace Splitting',
    titleFa: 'توکن‌سازی فارسی: فراتر از تقسیم فاصله',
    excerptEn: 'Why standard tokenizers fail on Persian text, and how to build a robust preprocessing pipeline that handles clitics, half-spaces, and mixed scripts.',
    excerptFa: 'چرا توکن‌سازهای استاندارد در متن فارسی شکست می‌خورند، و چگونه یک خط لوله پیش‌پردازش پایدار بسازیم که ادغام واژکی، نیم‌فاصله و خطوط مختلط را مدیریت کند.',
    date: '2024-03-10',
    tags: ['Tokenization', 'Persian', 'Preprocessing'],
    coverImageUrl: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=1200&h=600&fit=crop',
    readingTimeMinutes: 8,
    featured: true,
    contentEn: `<h2>The Problem with Whitespace Tokenization</h2>
<p>A naïve approach to tokenization — splitting on whitespace — works reasonably well for English. For Persian, it fails immediately due to <em>half-spaces</em> (ZWNJ, U+200C), cliticization, and Arabic-script punctuation.</p>

<h2>Half-Spaces in Persian</h2>
<p>Consider the word <strong>می‌روم</strong> ("I go"). This is written with a zero-width non-joiner (ZWNJ) between می and روم. A whitespace tokenizer will keep this as one token (correct), but a character-level tokenizer may split at the ZWNJ (incorrect).</p>

<pre dir="ltr"><code class="language-python">import unicodedata

def normalize_persian(text: str) -> str:
    # Normalize Arabic Kaf/Ya to Persian equivalents
    text = text.replace('ك', 'ک').replace('ي', 'ی')
    # Normalize Arabic numerals to Persian
    arabic_to_persian = str.maketrans('0123456789', '۰۱۲۳۴۵۶۷۸۹')
    text = text.translate(arabic_to_persian)
    # Remove zero-width characters except ZWNJ
    text = ''.join(
        c for c in text
        if unicodedata.category(c) != 'Cf' or c == '\\u200c'
    )
    return text.strip()
</code></pre>

<h2>Subword Tokenization</h2>
<p>For modern transformer models, use BPE or WordPiece tokenization trained on a large Persian corpus. The PersianBERT tokenizer handles Persian morphology much better than generic multilingual tokenizers like mBERT.</p>`,
    contentFa: `<h2>مشکل توکن‌سازی با فاصله</h2>
<p>یک رویکرد ساده به توکن‌سازی — تقسیم بر اساس فاصله — برای انگلیسی به نسبت خوب عمل می‌کند. برای فارسی، به دلیل <em>نیم‌فاصله‌ها</em> (ZWNJ)، ادغام واژکی و علائم نگارشی خط عربی، بلافاصله شکست می‌خورد.</p>

<h2>نیم‌فاصله در فارسی</h2>
<p>کلمه <strong>می‌روم</strong> را در نظر بگیرید. این کلمه با یک پیونده‌گر عرض صفر (ZWNJ) بین «می» و «روم» نوشته می‌شود. یک توکن‌ساز فاصله‌محور این را به عنوان یک توکن نگه می‌دارد (درست)، اما ممکن است یک توکن‌ساز در سطح کاراکتر در ZWNJ تقسیم شود (نادرست).</p>`,
  },
  {
    slug: 'academic-writing-latex-tips',
    titleEn: 'Academic Writing with LaTeX: Tips for Persian Researchers',
    titleFa: 'نوشتار دانشگاهی با LaTeX: نکاتی برای پژوهشگران فارسی‌زبان',
    excerptEn: 'A practical guide to writing bilingual academic papers and theses with LaTeX — covering xepersian, bidi, bibliography management, and equation formatting.',
    excerptFa: 'راهنمای عملی نوشتن مقالات دانشگاهی و پایان‌نامه‌های دوزبانه با LaTeX — شامل xepersian، bidi، مدیریت کتاب‌شناسی و قالب‌بندی معادلات.',
    date: '2023-12-05',
    tags: ['LaTeX', 'Academic Writing', 'Persian', 'Tips'],
    coverImageUrl: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=1200&h=600&fit=crop',
    readingTimeMinutes: 15,
    featured: false,
    contentEn: `<h2>Setting Up XeLaTeX for Persian</h2>
<p>The recommended toolchain for Persian academic writing is XeLaTeX with the <code>xepersian</code> package. This provides full RTL support, Persian numerals, and proper typographic rules.</p>

<pre dir="ltr"><code class="language-latex">\\documentclass[12pt, a4paper]{article}
\\usepackage{fontspec}
\\usepackage{xepersian}

% Set Persian and Latin fonts
\\settextfont[Scale=1.1]{Vazirmatn}
\\setlatinfont{Times New Roman}

\\title{عنوان مقاله}
\\author{نام نویسنده}
\\date{\\امروز}

\\begin{document}
\\maketitle

\\begin{abstract}
چکیده مقاله در اینجا قرار می‌گیرد.
\\end{abstract}

\\section{مقدمه}
متن مقدمه...

\\end{document}
</code></pre>

<h2>Math and Equations</h2>
<p>LaTeX math works normally inside Persian documents. Use standard math environments:</p>

<div class="math-display">∇L(θ) = -∑ᵢ yᵢ log(σ(θᵀxᵢ)) + λ||θ||²</div>

<p>For inline math: <span class="math-inline">p(y|x) = softmax(Wx + b)</span></p>`,
    contentFa: `<h2>راه‌اندازی XeLaTeX برای فارسی</h2>
<p>مجموعه ابزار پیشنهادی برای نوشتار دانشگاهی فارسی XeLaTeX با بسته <code>xepersian</code> است. این بسته پشتیبانی کامل RTL، اعداد فارسی و قواعد تایپوگرافی مناسب را فراهم می‌کند.</p>

<h2>فرمول‌های ریاضی</h2>
<p>ریاضی LaTeX به صورت عادی در اسناد فارسی کار می‌کند:</p>
<div class="math-display">∇L(θ) = -∑ᵢ yᵢ log(σ(θᵀxᵢ)) + λ||θ||²</div>`,
  },
  {
    slug: 'research-reading-workflow',
    titleEn: 'My Research Reading Workflow: From arXiv to Notes',
    titleFa: 'روند مطالعه پژوهشی من: از arXiv تا یادداشت',
    excerptEn: 'How I manage reading 20+ papers per week — my system for tracking, annotating, and synthesizing research papers using a combination of Zotero, Obsidian, and custom scripts.',
    excerptFa: 'چگونه مطالعه بیش از ۲۰ مقاله در هفته را مدیریت می‌کنم — سیستم من برای ردیابی، حاشیه‌نویسی و ترکیب مقالات پژوهشی با ترکیبی از Zotero، Obsidian و اسکریپت‌های سفارشی.',
    date: '2023-08-22',
    tags: ['Research', 'Productivity', 'Tools', 'Workflow'],
    coverImageUrl: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1200&h=600&fit=crop',
    readingTimeMinutes: 7,
    featured: false,
    contentEn: `<h2>The Problem: Too Many Papers</h2>
<p>The volume of NLP papers on arXiv has grown exponentially. ACL Anthology adds hundreds of papers each year. How do you stay on top of the field without burning out?</p>

<h2>Step 1: Triage with arXiv Sanity</h2>
<p>I use arXiv Sanity Preserver (or similar tools) to filter papers by topic relevance. Each morning I spend 15 minutes skimming titles and abstracts.</p>

<h2>Step 2: Zotero for Reference Management</h2>
<p>Papers that survive triage go into Zotero. I use a structured tagging system:</p>
<ul>
  <li><code>status/reading</code> — currently reading</li>
  <li><code>status/done</code> — finished with notes</li>
  <li><code>relevance/high</code> — directly relevant to my work</li>
  <li><code>year/2024</code> — year tag for quick filtering</li>
</ul>

<h2>Step 3: Obsidian for Synthesis</h2>
<p>After reading a paper, I write a one-page note in Obsidian with a standard template: <em>Problem, Method, Key Result, Limitations, Connections to my work</em>. Over time, these notes form a personal knowledge graph that surfaces unexpected connections.</p>`,
    contentFa: `<h2>مشکل: مقالات خیلی زیاد</h2>
<p>حجم مقالات NLP در arXiv به صورت نمایی رشد کرده است. چگونه بدون فرسودگی در جریان حوزه بمانید؟</p>

<h2>مرحله ۱: غربالگری با arXiv Sanity</h2>
<p>من از ابزارهایی مانند arXiv Sanity Preserver برای فیلتر کردن مقالات بر اساس ارتباط موضوعی استفاده می‌کنم. هر صبح ۱۵ دقیقه صرف مرور عناوین و چکیده‌ها می‌کنم.</p>

<h2>مرحله ۲: Zotero برای مدیریت مراجع</h2>
<p>مقالاتی که از غربالگری عبور می‌کنند وارد Zotero می‌شوند. من از یک سیستم برچسب‌گذاری ساختاریافته استفاده می‌کنم.</p>`,
  },
]
