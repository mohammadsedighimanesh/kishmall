import { useRef, useState } from 'react'
import { Clock3, Film, Play } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { profile } from '../../data/profile'
import { useCms } from '../../context/CmsContext'

export function StoryVideoPlayer() {
  const { language } = useLanguage()
  const cms = useCms()
  const { site } = cms
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [started, setStarted] = useState(false)
  const isFa = language === 'fa'
  const videoUrl = String(site?.intro_video ?? ((!cms.isLoaded || cms.hasError) ? `${import.meta.env.BASE_URL}media/life-story.mp4` : ''))
  const posterUrl = String(site?.intro_video_poster ?? site?.avatar ?? ((!cms.isLoaded || cms.hasError) ? profile.avatarUrl : ''))

  const playVideo = async () => {
    await videoRef.current?.play().catch(() => undefined)
  }

  if (!videoUrl) return null

  return (
    <section className="mb-16">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-medium text-portfolio-accent">
            <Film size={15} />
            <span>{isFa ? 'روایت تصویری' : 'A Visual Introduction'}</span>
          </div>
          <h2>{isFa ? 'داستان را از زبان خودم بشنوید' : 'Hear the Story in My Own Words'}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-muted-foreground">
            {isFa
              ? 'نگاهی کوتاه به مسیر من، کارهایی که انجام می‌دهم و پرسش‌هایی که همچنان دنبال می‌کنم.'
              : 'A short introduction to my path, the work I do, and the questions I am still exploring.'}
          </p>
        </div>
        <div className="soft-chip flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-xs">
          <Clock3 size={13} />
          <span dir="ltr">03:24</span>
        </div>
      </div>

      <div className="story-video-shell group relative aspect-video overflow-hidden rounded-2xl border border-border/70 bg-muted shadow-floating">
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          controls={started}
          playsInline
          preload="metadata"
          poster={posterUrl || undefined}
          onPlay={() => setStarted(true)}
          onEnded={() => setStarted(false)}
        >
          <source src={videoUrl} type="video/mp4" />
          {isFa ? 'مرورگر شما از پخش ویدیو پشتیبانی نمی‌کند.' : 'Your browser does not support video playback.'}
        </video>

        {!started && (
          <button
            type="button"
            onClick={playVideo}
            className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-background/45 text-foreground backdrop-blur-[2px] transition-colors hover:bg-background/35"
            aria-label={isFa ? 'پخش ویدیو' : 'Play video'}
          >
            <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-portfolio-accent text-portfolio-accent-fg shadow-accent-glow transition-transform duration-300 group-hover:scale-105">
              <span aria-hidden className="absolute inset-0 animate-ping rounded-full border border-portfolio-accent opacity-20" />
              <Play size={25} className="ms-1 fill-current" />
            </span>
            <span className="rounded-full border border-border/70 bg-background/75 px-4 py-2 text-sm font-medium shadow-soft backdrop-blur-md">
              {isFa ? 'پخش معرفی کوتاه' : 'Play short introduction'}
            </span>
          </button>
        )}

        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-portfolio-accent to-transparent" />
      </div>
    </section>
  )
}
