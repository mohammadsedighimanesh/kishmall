import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { Send } from 'lucide-react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Textarea } from '../ui/textarea'
import { Label } from '../ui/label'
import { useLanguage } from '../../context/LanguageContext'

interface FormValues {
  name: string
  email: string
  subject: string
  message: string
}

export function ContactForm() {
  const { t } = useLanguage()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>()

  const onSubmit = async (data: FormValues) => {
    // Simulate network request
    await new Promise((resolve) => setTimeout(resolve, 1200))
    console.log('Form submitted:', data)
    toast.success(t('contact.form.success'))
    reset()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <Label htmlFor="name">{t('contact.form.name')}</Label>
          <Input
            id="name"
            placeholder={t('contact.form.name')}
            {...register('name', { required: t('contact.form.required'), minLength: { value: 2, message: t('contact.form.minLength').replace('{min}', '2') } })}
            aria-invalid={!!errors.name}
            className={errors.name ? 'border-destructive' : ''}
          />
          {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="email">{t('contact.form.email')}</Label>
          <Input
            id="email"
            type="email"
            placeholder="name@example.com"
            dir="ltr"
            {...register('email', {
              required: t('contact.form.required'),
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: t('contact.form.emailInvalid') },
            })}
            aria-invalid={!!errors.email}
            className={errors.email ? 'border-destructive' : ''}
          />
          {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="subject">{t('contact.form.subject')}</Label>
        <Input
          id="subject"
          placeholder={t('contact.form.subject')}
          {...register('subject', { required: t('contact.form.required'), minLength: { value: 3, message: t('contact.form.minLength').replace('{min}', '3') } })}
          aria-invalid={!!errors.subject}
          className={errors.subject ? 'border-destructive' : ''}
        />
        {errors.subject && <p className="text-xs text-destructive">{errors.subject.message}</p>}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="message">{t('contact.form.message')}</Label>
        <Textarea
          id="message"
          placeholder={t('contact.form.message')}
          rows={6}
          {...register('message', { required: t('contact.form.required'), minLength: { value: 20, message: t('contact.form.minLength').replace('{min}', '20') } })}
          aria-invalid={!!errors.message}
          className={`resize-none ${errors.message ? 'border-destructive' : ''}`}
        />
        {errors.message && <p className="text-xs text-destructive">{errors.message.message}</p>}
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="gap-2 bg-portfolio-accent text-portfolio-accent-fg hover:opacity-90 w-full sm:w-auto"
      >
        <Send size={15} />
        {isSubmitting ? t('contact.form.submitting') : t('contact.form.submit')}
      </Button>
    </form>
  )
}
