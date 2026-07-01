import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { Button } from '../ui/button'

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()

  const toggleTheme = () => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      aria-label={resolvedTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
      title={resolvedTheme === 'dark' ? 'Light' : 'Dark'}
      className="w-9 h-9 shrink-0 rounded-xl border border-border/70 bg-background/70 text-foreground shadow-xs backdrop-blur hover:text-portfolio-accent"
    >
      {resolvedTheme === 'dark' ? (
        <Sun size={17} />
      ) : (
        <Moon size={17} />
      )}
    </Button>
  )
}
