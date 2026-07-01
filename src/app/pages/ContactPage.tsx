import { MapPin, Mail, Github, Linkedin, BookOpen } from 'lucide-react'
import { PageHeader } from '../components/shared/PageHeader'
import { ContactForm } from '../components/contact/ContactForm'
import { useLanguage } from '../context/LanguageContext'
import { profile } from '../data/profile'
import { useCms } from '../context/CmsContext'

export default function ContactPage() {
  const { language, t } = useLanguage()
  const cms = useCms()
  const fallbackEnabled = !cms.isLoaded || cms.hasError
  const location = String(language === 'fa' ? cms.site?.location_fa ?? (fallbackEnabled ? profile.locationFa : '') : cms.site?.location_en ?? (fallbackEnabled ? profile.location : ''))
  const email = String(cms.site?.email ?? (fallbackEnabled ? profile.email : ''))
  const socialLinks = cms.isLoaded && !cms.hasError ? (cms.social_links ?? []) : []
  const hasContactInfo = Boolean(location || email || socialLinks.length || fallbackEnabled)

  return (
    <div className="container mx-auto max-w-5xl px-4 py-12">
      <PageHeader title={t('contact.title')} subtitle={t('contact.subtitle')} />

      <div className={`grid grid-cols-1 gap-8 mt-10 ${hasContactInfo ? 'md:grid-cols-[1fr_320px]' : ''}`}>
        {/* Form */}
        <div className="glass-panel rounded-2xl p-5 md:p-6">
          <ContactForm />
        </div>

        {/* Info panel */}
        {hasContactInfo && <aside className="space-y-6">
          <div className="story-card rounded-2xl p-6 space-y-5">
            <p className="text-sm font-medium">{language === 'fa' ? 'اطلاعات تماس' : 'Contact Info'}</p>

            <div className="space-y-4">
              {/* Location */}
              {location && <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-background border border-border flex items-center justify-center shrink-0 shadow-soft">
                  <MapPin size={14} className="text-portfolio-accent" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">{t('contact.info.location')}</p>
                  <p className="text-sm">{location}</p>
                </div>
              </div>}

              {/* Email */}
              {email && <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-background border border-border flex items-center justify-center shrink-0 shadow-soft">
                  <Mail size={14} className="text-portfolio-accent" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">{t('contact.info.email')}</p>
                  <a
                    href={`mailto:${email}`}
                    className="text-sm text-portfolio-accent hover:underline"
                    dir="ltr"
                  >
                    {email}
                  </a>
                </div>
              </div>}
            </div>

            {(socialLinks.length > 0 || fallbackEnabled) && <div className="border-t border-border pt-5">
              <p className="text-xs text-muted-foreground mb-3">{language === 'fa' ? 'شبکه‌های اجتماعی' : 'Social Profiles'}</p>
              <div className="flex items-center gap-3" dir="ltr">
                {socialLinks.map((item) => (
                  <a key={String(item.id)} href={String(item.url ?? '#')} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg border border-border bg-background/70 flex items-center justify-center text-muted-foreground hover:text-portfolio-accent hover:border-portfolio-accent/50 transition-colors" aria-label={String(item.platform ?? '')}>
                    {item.icon ? <img src={String(item.icon)} alt="" className="h-4 w-4 object-contain" /> : <Github size={16} />}
                  </a>
                ))}
                {fallbackEnabled && <>
                {profile.social.github && (
                  <a
                    href={profile.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-lg border border-border bg-background/70 flex items-center justify-center text-muted-foreground hover:text-portfolio-accent hover:border-portfolio-accent/50 transition-colors"
                    aria-label="GitHub"
                  >
                    <Github size={16} />
                  </a>
                )}
                {profile.social.linkedin && (
                  <a
                    href={profile.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-lg border border-border bg-background/70 flex items-center justify-center text-muted-foreground hover:text-portfolio-accent hover:border-portfolio-accent/50 transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={16} />
                  </a>
                )}
                {profile.social.googleScholar && (
                  <a
                    href={profile.social.googleScholar}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-lg border border-border bg-background/70 flex items-center justify-center text-muted-foreground hover:text-portfolio-accent hover:border-portfolio-accent/50 transition-colors"
                    aria-label="Google Scholar"
                  >
                    <BookOpen size={16} />
                  </a>
                )}
                </>}
              </div>
            </div>}
          </div>

          {/* Response time note */}
          <p className="story-card rounded-xl p-4 text-xs text-muted-foreground leading-relaxed">
            {language === 'fa'
              ? 'معمولاً ظرف ۲–۳ روز کاری پاسخ می‌دهم. برای همکاری‌های پژوهشی، لطفاً خلاصه‌ای از موضوع را در پیام بنویسید.'
              : 'I typically respond within 2–3 business days. For research collaborations, please include a brief description of the topic in your message.'}
          </p>
        </aside>}
      </div>
    </div>
  )
}
