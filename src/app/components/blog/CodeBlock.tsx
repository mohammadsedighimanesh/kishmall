import { useState } from 'react'
import { Copy, Check } from 'lucide-react'
import { Button } from '../ui/button'
import { useLanguage } from '../../context/LanguageContext'

interface CodeBlockProps {
  code: string
  language?: string
  filename?: string
}

export function CodeBlock({ code, language, filename }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)
  const { t } = useLanguage()

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // ignore
    }
  }

  return (
    <div className="rounded-lg border border-border overflow-hidden my-4" dir="ltr">
      <div className="flex items-center justify-between px-4 py-2 bg-muted border-b border-border">
        <div className="flex items-center gap-2">
          {filename && <span className="text-xs text-muted-foreground font-mono">{filename}</span>}
          {language && (
            <span className="text-xs text-muted-foreground/70 uppercase tracking-wide font-mono">
              {language}
            </span>
          )}
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleCopy}
          className="h-7 px-2 gap-1 text-xs"
          aria-label={t('shared.copyCode')}
        >
          {copied ? (
            <>
              <Check size={12} />
              {t('shared.copied')}
            </>
          ) : (
            <>
              <Copy size={12} />
              {t('shared.copyCode')}
            </>
          )}
        </Button>
      </div>
      <pre className="overflow-x-auto p-4 text-sm bg-[#0d1117] dark:bg-[#0d1117]">
        <code className="text-[#e6edf3] font-mono leading-relaxed">{code}</code>
      </pre>
    </div>
  )
}
