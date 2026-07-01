# Design System Reference

## Character

Technical, polished, dark-first, bilingual, and content-focused. The interface
uses subtle dimensional depth, restrained animation, compact information
density, and clear visual hierarchy.

## Core Principles

- Default to a near-black background with warm yellow accents.
- Use layered surfaces, fine borders, soft shadows, and gentle highlights for
  depth. Avoid exaggerated 3D effects.
- Keep page headers distinctive but visually related.
- Hide empty sections instead of leaving blank placeholders.
- Support English LTR and Persian RTL layouts.
- Keep animations subtle and respect reduced-motion preferences.
- Use cards for individual records, not for every page section.
- Preserve readable contrast in every palette and light/dark mode.

## Tokens And Styles

Primary tokens and palette behavior live in `src/styles/theme.css`.

- Background and foreground tokens: `--background`, `--foreground`
- Surface tokens: `--card`, `--muted`, `--popover`
- Accent tokens: `--portfolio-accent`, `--portfolio-accent-muted`
- Borders and inputs: `--border`, `--input`, `--ring`
- Depth helpers: `shadow-card`, `shadow-soft`, `card-lift`, `story-card`
- Technical texture: `bg-grid-faint`, `bg-hero-gradient`

## Typography

- Use the site's sans-serif font for interface and long-form text.
- Use monospace for technical signals, numbers, metadata, and compact labels.
- Do not scale text directly with viewport width.
- Maintain comfortable Persian line height.

## Layout Patterns

- `MainNavigation`: compact global navigation with language, theme, and palette
  controls.
- `PageHeader`: page-specific identity with icon, technical signal, and motifs.
- `SectionBlock`: consistent section rhythm and empty-state hiding.
- `story-card`: elevated narrative/content surface.
- List pages: filter or summary first, then responsive card grid.
- Detail pages: clear back navigation, metadata, content, then related actions.

## Reusable Components

- `PaletteSwitcher`: multi-palette color selector
- `ThemeToggle`: dark/light mode
- `LanguageSwitcher`: EN/FA routing and direction
- `AnimatedLifeTimeline`: narrative road/timeline pattern
- `PublicationCard`, `ProjectCard`, `BookCard`, `BlogPostCard`: content cards
- UI primitives in `src/app/components/ui`

## Adaptation Rules

When adapting this template to another domain:

1. Preserve tokens, typography, depth, navigation behavior, and page-header
   identity.
2. Replace portfolio-specific cards and data models with domain-specific ones.
3. Keep only pages and controls that support real workflows.
4. Replace all sample content and media.
5. Verify responsive layout, RTL, all palettes, empty states, and contrast.
