import { useEffect, useState } from 'react'
import { Check, ChevronLeft, Palette } from 'lucide-react'

const PALETTES = ['softGray', 'royalBlue', 'olive', 'warmGold', 'burgundy', 'violet', 'binance'] as const
type PaletteName = (typeof PALETTES)[number]

const swatchClass: Record<PaletteName, string> = {
  softGray: 'bg-[#F5F5F5]',
  royalBlue: 'bg-[#1A1953]',
  olive: 'bg-[#5B7E3C]',
  warmGold: 'bg-[#F7C85C]',
  burgundy: 'bg-[#5A0E24]',
  violet: 'bg-[#500073]',
  binance: 'bg-[#F0B90B]',
}

const paletteTitle: Record<PaletteName, string> = {
  softGray: '#F5F5F5',
  royalBlue: '#1A1953',
  olive: '#5B7E3C',
  warmGold: '#F7C85C',
  burgundy: '#5A0E24',
  violet: '#500073',
  binance: 'Black & Gold',
}

function getInitialPalette(): PaletteName {
  try {
    const stored = localStorage.getItem('portfolio-palette-v3')
    if (stored && (PALETTES as readonly string[]).includes(stored)) {
      return stored as PaletteName
    }
  } catch {
    // ignore
  }
  return 'binance'
}

export function PaletteSwitcher() {
  const [palette, setPalette] = useState<PaletteName>(getInitialPalette)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.palette = palette
    try {
      localStorage.setItem('portfolio-palette-v3', palette)
    } catch {
      // ignore
    }
  }, [palette])

  return (
    <div
      className={`flex h-9 shrink-0 items-center gap-1 rounded-full border border-border/70 bg-background/70 px-1.5 shadow-xs backdrop-blur transition-all duration-300 ${
        open ? 'max-w-80' : 'max-w-[4.75rem]'
      }`}
      role="radiogroup"
      aria-label="Color palette"
    >
      <button
        type="button"
        aria-label={open ? 'Collapse color palette' : 'Expand color palette'}
        title={open ? 'Collapse palettes' : 'Palettes'}
        onClick={() => setOpen((value) => !value)}
        className="flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-portfolio-accent-muted hover:text-portfolio-accent focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Palette size={15} />
      </button>

      <button
        type="button"
        role="radio"
        aria-checked
        aria-label={`${paletteTitle[palette]} palette`}
        title={paletteTitle[palette]}
        onClick={() => setOpen((value) => !value)}
        className={`relative flex h-7 w-7 items-center justify-center rounded-full transition-all ${
          open ? 'hidden' : 'opacity-100'
        }`}
      >
        <span
          aria-hidden
          className={`h-5 w-5 rounded-full border border-white/40 shadow-sm ${swatchClass[palette]}`}
        />
      </button>

      <div className={`flex items-center gap-1 overflow-hidden transition-all duration-300 ${open ? 'w-[13.75rem] opacity-100' : 'w-0 opacity-0'}`}>
        {PALETTES.map((item) => {
        const active = palette === item
        return (
          <button
            key={item}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={`${paletteTitle[item]} palette`}
            title={paletteTitle[item]}
            onClick={() => {
              setPalette(item)
              setOpen(false)
            }}
            className={`relative flex h-7 w-7 items-center justify-center rounded-full transition-all hover:scale-105 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
              active ? 'ring-2 ring-portfolio-accent ring-offset-2 ring-offset-background' : 'opacity-80 hover:opacity-100'
            }`}
          >
            <span
              aria-hidden
              className={`h-5 w-5 rounded-full border border-white/40 shadow-sm ${swatchClass[item]}`}
            />
            {active && (
              <Check
                size={12}
                className={`absolute drop-shadow-[0_1px_1px_rgb(0_0_0_/_0.45)] ${
                  item === 'softGray' ? 'text-slate-900' : 'text-white'
                }`}
              />
            )}
          </button>
        )
        })}
      </div>

      <ChevronLeft
        size={13}
        aria-hidden
        className={`text-muted-foreground transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
      />
    </div>
  )
}
