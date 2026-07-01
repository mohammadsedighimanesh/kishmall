import { BookOpen, Briefcase, GraduationCap, Lightbulb, Sparkles } from 'lucide-react'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import { useRef } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import { lifeTimeline, type LifeTimelineEntry } from '../../data/lifeTimeline'
import { useCms } from '../../context/CmsContext'

const iconMap = {
  spark: Sparkles,
  book: BookOpen,
  school: GraduationCap,
  work: Briefcase,
  today: Lightbulb,
}

function TimelineStep({ item, index }: { item: LifeTimelineEntry; index: number }) {
  const { language } = useLanguage()
  const Icon = iconMap[item.icon]
  const isEven = index % 2 === 0

  return (
    <motion.article
      className={`animated-timeline-step relative grid items-center gap-4 ${isEven ? 'road-step-left' : 'road-step-right'}`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.42 }}
      transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1], delay: Math.min(index * 0.06, 0.24) }}
    >
      <div className="timeline-card story-card card-lift rounded-2xl p-5 md:p-6">
        <div className="flex items-start gap-4">
          <div className="relative shrink-0">
            <div aria-hidden className="absolute -inset-2 rounded-2xl bg-accent-glow opacity-70 blur-xl" />
            <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-gradient text-portfolio-accent-fg shadow-accent-glow">
              {item.iconUrl ? <img src={item.iconUrl} alt="" className="h-6 w-6 object-contain" /> : <Icon size={21} />}
            </div>
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-portfolio-accent" dir={language === 'fa' ? 'rtl' : 'ltr'}>
              {language === 'fa' ? item.yearFa : item.yearEn}
            </p>
            <h3 className="mt-1 text-lg text-foreground">{language === 'fa' ? item.titleFa : item.titleEn}</h3>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              {language === 'fa' ? item.textFa : item.textEn}
            </p>
          </div>
        </div>
      </div>

      <div className="timeline-node relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-[5px] border-background bg-portfolio-accent text-portfolio-accent-fg shadow-accent-glow">
        <span className="font-mono text-[10px] font-semibold">{String(index + 1).padStart(2, '0')}</span>
      </div>
      <div aria-hidden className="timeline-spacer hidden md:block" />
    </motion.article>
  )
}

export function AnimatedLifeTimeline() {
  const { language } = useLanguage()
  const cms = useCms()
  const entries: LifeTimelineEntry[] = cms.isLoaded && !cms.hasError
    ? (cms.timeline ?? []).filter((item) => Boolean(language === 'fa' ? item.title_fa : item.title_en)).map((item) => ({
        id: String(item.id),
        icon: 'today',
        yearEn: String(item.year_en ?? ''),
        yearFa: String(item.year_fa ?? ''),
        titleEn: String(item.title_en ?? ''),
        titleFa: String(item.title_fa ?? ''),
        textEn: String(item.text_en ?? ''),
        textFa: String(item.text_fa ?? ''),
        iconUrl: String(item.icon ?? ''),
      }))
    : lifeTimeline
  const sectionRef = useRef<HTMLElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 76%', 'end 38%'],
  })
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.35 })
  const progressHeight = useTransform(progress, [0, 1], ['0%', '100%'])

  if (!entries.length) return null

  return (
    <section ref={sectionRef} className="relative mb-16">
      <div className="glass-panel overflow-hidden rounded-3xl p-5 md:p-8">
        <div className="mb-8 max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/65 px-3 py-1 text-xs text-muted-foreground">
            <Sparkles size={14} className="text-portfolio-accent" />
            <span>{language === 'fa' ? 'روایت مسیر زندگی' : 'Life Story'}</span>
          </div>
          <h2>{language === 'fa' ? 'داستان من، قدم به قدم' : 'My Story, Step by Step'}</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            {language === 'fa'
              ? 'با اسکرول کردن، مسیر از کودکی تا امروز آرام‌آرام جلو می‌رود؛ هر نقطه یک فصل کوتاه از شکل‌گیری نگاه، کار و مسیر حرفه‌ای من است.'
              : 'As you scroll, the path moves from childhood to today, with each point opening a short chapter in how my work, questions, and practice took shape.'}
          </p>
        </div>

        <div className="animated-timeline relative">
          <div aria-hidden className="timeline-road absolute bottom-0 top-0">
            <div className="timeline-road-center" />
          </div>
          <motion.div
            aria-hidden
            className="timeline-progress absolute top-0 rounded-full bg-accent-gradient"
            style={{ height: progressHeight }}
          />

          <div className="space-y-7 md:space-y-10">
            {entries.map((item, index) => (
              <TimelineStep key={item.id} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
