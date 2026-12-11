# Token Allow List Reference

**Source:** `github.com/hivecommons/hive/pkg/dashboard/theme` — `TokenAllowList()` + `legacyTokenAllowList` + `legacyAliases`

All tokens a skin may set in `spec.theme.tokens` and `spec.theme.light_tokens`. Token values must be non-empty and cannot contain `<`, `>`, `{`, `}`, `;`.

---

## Core Surface Tokens

| Token | Purpose | Example |
|-------|---------|---------|
| `--surface-0` | Deepest background | `#080b0f` |
| `--surface-1` | Elevated background (cards) | `#0d1218` |
| `--surface-2` | Interactive background (hover) | `#121922` |
| `--surface-3` | Highest elevation (modals) | `#17212d` |
| `--surface-terminal` | Terminal/code background | `#05070a` |
| `--line-subtle` | Hairline borders, dividers | `#263545` |
| `--line-strong` | Prominent borders, focus | `#ff2bd6` |
| `--text` | Primary text | `#f6f8fb` |
| `--text-muted` | Secondary text | `#a8b3c2` |
| `--text-faint` | Tertiary/disabled text | `color-mix(...)` |

---

## Brand & Accent Tokens

| Token | Purpose | Example |
|-------|---------|---------|
| `--brand` | Primary brand color | `#e0a33a` |
| `--accent` | Accent color (often = brand) | `#e0a33a` |
| `--acmm-level-1` | ACMM level 1 color | `#...` |
| `--acmm-level-2` | ACMM level 2 color | `#7bd8cd` |
| `--acmm-level-3` | ACMM level 3 color | `#...` |
| `--acmm-level-4` | ACMM level 4 color | `#...` |
| `--acmm-level-5` | ACMM level 5 color | `#c0a6f0` |
| `--acmm-level-6` | ACMM level 6 color | `#...` |

---

## Status Tokens

| Token | Purpose | Example |
|-------|---------|---------|
| `--status-ok` | Success | `#9fd27a` |
| `--status-warn` | Warning | `#e0a33a` |
| `--status-error` | Error | `#f26d5b` |
| `--status-info` | Info | `#d7972f` |
| `--status-attention` | Attention | `#d47a2a` |
| `--status-neutral` | Neutral | `#...` |
| `--status-dot-size` | Status dot diameter | `8px` |

---

## Chart Tokens (Categorical Palette)

| Token | Purpose | Example |
|-------|---------|---------|
| `--chart-1` | Chart series 1 | `#ff6b6b` |
| `--chart-2` | Chart series 2 | `#4ecdc4` |
| `--chart-3` | Chart series 3 | `#ffe66d` |
| `--chart-4` | Chart series 4 | `#a8e6cf` |
| `--chart-5` | Chart series 5 | `#ff8b94` |
| `--chart-6` | Chart series 6 | `#c0a6f0` |
| `--chart-7` | Chart series 7 | `#7bd8cd` |
| `--chart-8` | Chart series 8 | `#ff9f1c` |
| `--chart-axis` | Axis/grid color | `#3b2865` |
| `--chart-fill-opacity` | Fill opacity (0-1) | `0.15` |
| `--chart-grid` | Grid line color | `#263545` |
| `--chart-stroke-w` | Stroke width | `2px` |

---

## Font Tokens

| Token | Purpose | Example |
|-------|---------|---------|
| `--font-ui` | UI font stack | `'IBM Plex Sans', Inter, ui-sans-serif, system-ui` |
| `--font-mono` | Monospace font stack | `'IBM Plex Mono', 'SF Mono', monospace` |

---

## Spacing Tokens

| Token | Purpose | Example |
|-------|---------|---------|
| `--sp-0` | 0 | `0` |
| `--sp-1` | 4px | `4px` |
| `--sp-2` | 8px | `8px` |
| `--sp-3` | 12px | `12px` |
| `--sp-4` | 16px | `16px` |
| `--sp-5` | 20px | `20px` |
| `--sp-6` | 24px | `24px` |
| `--sp-7` | 32px | `32px` |
| `--sp-8` | 40px | `40px` |
| `--sp-9` | 48px | `48px` |

---

## Radius Tokens

| Token | Purpose | Example |
|-------|---------|---------|
| `--r` | Base radius | `8px` |
| `--r-sm` | Small radius | `4px` |
| `--r-lg` | Large radius | `12px` |
| `--r-pill` | Pill radius | `9999px` |

---

## Shadow Tokens

| Token | Purpose | Example |
|-------|---------|---------|
| `--shadow-card` | Card elevation | `0 1px 2px rgba(0,0,0,0.18)` |
| `--shadow-raised` | Raised elevation | `0 4px 16px rgba(0,0,0,0.45)` |
| `--shadow-modal` | Modal elevation | `0 20px 60px rgba(0,0,0,0.5)` |
| `--shadow-status-pulse-rest` | Status pulse rest | `...` |
| `--shadow-status-pulse-active` | Status pulse active | `...` |

---

## Color Tokens (Semantic)

| Token | Purpose | Example |
|-------|---------|---------|
| `--red` | Red (legacy → status-error) | `#ff3864` |
| `--green` | Green (legacy → status-ok) | `#39ff88` |
| `--blue` | Blue (legacy → status-info) | `#00e5ff` |
| `--yellow` | Yellow (legacy → status-warn) | `#ffe66d` |
| `--orange` | Orange (legacy → status-attention) | `#ff9f1c` |
| `--purple` | Purple (legacy → acmm-level-5) | `#bd66ff` |
| `--cyan` | Cyan (legacy → acmm-level-2) | `#00e5ff` |
| `--amber` | Amber (legacy → brand) | `#e0a33a` |
| `--indigo` | Indigo (legacy → acmm-level-4) | `#...` |

---

## Component Tokens

| Token | Purpose | Example |
|-------|---------|---------|
| `--component-border` | Component border | `--line-subtle` |
| `--component-border-emphasis` | Emphasized border | `--line-strong` |
| `--component-fill-hover` | Hover fill | `--surface-2` |
| `--component-status` | Status indicator | `--status-info` |
| `--component-tint` | Component tint | `--brand` |
| `--component-tint-soft` | Soft tint | `color-mix(...)` |
| `--component-tint-strong` | Strong tint | `color-mix(...)` |

---

## Control Tokens

| Token | Purpose | Example |
|-------|---------|---------|
| `--control-min-h` | Control min height | `36px` |
| `--control-compact-min-h` | Compact control height | `28px` |
| `--btn-pad-x` | Button horizontal padding | `12px` |
| `--btn-pad-y` | Button vertical padding | `8px` |
| `--btn-sm-pad-x` | Small button pad x | `8px` |
| `--btn-sm-pad-y` | Small button pad y | `4px` |

---

## Typography Tokens

| Token | Purpose | Example |
|-------|---------|---------|
| `--fs-xs` | Extra small | `0.75rem` |
| `--fs-sm` | Small | `0.875rem` |
| `--fs-base` | Base | `1rem` |
| `--fs-md` | Medium | `1.125rem` |
| `--fs-lg` | Large | `1.25rem` |
| `--fs-xl` | Extra large | `1.5rem` |
| `--fs-2xl` | 2XL | `2rem` |
| `--fs-3xl` | 3XL | `3rem` |
| `--fs-2xs` | 2XS | `0.625rem` |
| `--fw-medium` | Medium weight | `500` |
| `--fw-semibold` | Semibold | `600` |
| `--fw-bold` | Bold | `700` |
| `--lh-tight` | Tight line height | `1.25` |
| `--lh-control` | Control line height | `1.5` |
| `--tracking-eyebrow` | Eyebrow tracking | `0.1em` |

---

## Layout Tokens

| Token | Purpose | Example |
|-------|---------|---------|
| `--sidebar-w` | Sidebar width | `260px` |
| `--topbar-center-min` | Topbar center min | `0px` |
| `--metric-tile-min` | Metric tile min width | `140px` |
| `--preview-column-min` | Preview column min | `280px` |
| `--infra-logo-max-w` | Infra logo max width | `120px` |
| `--infra-logo-card-max-w` | Infra logo card max | `200px` |

---

## Modal Tokens

| Token | Purpose | Example |
|-------|---------|---------|
| `--modal-scroll-fade` | Scroll fade height | `40px` |
| `--modal-scroll-fade-h` | Scroll fade height | `40px` |
| `--modal-scrollbar-w` | Scrollbar width | `8px` |
| `--modal-sheet-close-glyph` | Close glyph | `✕` |
| `--modal-sheet-close-size` | Close button size | `32px` |

---

## Ham (Hamburger Menu) Tokens

| Token | Purpose | Example |
|-------|---------|---------|
| `--ham-move-ms` | Animation duration | `200ms` |
| `--ham-move-ease` | Easing | `cubic-bezier(0.2,0,0,1)` |
| `--ham-move-enter-ms` | Enter duration | `150ms` |
| `--ham-move-exit-ms` | Exit duration | `200ms` |
| `--ham-move-flash-ms` | Flash duration | `100ms` |
| `--ham-move-flash-gap-ms` | Flash gap | `150ms` |
| `--ham-move-flash-count` | Flash count | `2` |
| `--ham-move-tint` | Move tint | `--accent` |
| `--ham-move-tint-soft` | Soft tint | `color-mix(...)` |
| `--ham-gutter` | Gutter | `12px` |
| `--ham-tool-fade-ms` | Tool fade | `100ms` |
| `--ham-tool-rest-opacity` | Rest opacity | `0.4` |
| `--ham-tool-size` | Tool size | `40px` |
| `--ham-phone-action-gap` | Phone action gap | `8px` |
| `--ham-phone-action-h` | Phone action height | `44px` |
| `--ham-phone-action-h-comfortable` | Comfortable height | `52px` |
| `--ham-phone-act-fs` | Phone action font size | `1rem` |
| `--ham-phone-age-ink` | Phone age ink | `--text-muted` |
| `--ham-phone-body-fs` | Phone body font size | `0.875rem` |
| `--ham-phone-body-fs-comfortable` | Comfortable body fs | `1rem` |
| `--ham-phone-chip-fs` | Phone chip font size | `0.75rem` |
| `--ham-phone-text-floor` | Phone text floor | `--text-faint` |
| `--ham-phone-chip-pad-x` | Chip pad x | `8px` |
| `--ham-phone-chip-pad-y` | Chip pad y | `4px` |
| `--ham-phone-meta-ink` | Meta ink | `--text-muted` |
| `--ham-phone-pill-scale` | Pill scale | `1` |
| `--ham-phone-row-gap` | Row gap | `8px` |
| `--ham-phone-row-pad-y` | Row pad y | `6px` |
| `--ham-phone-row-pad-y-comfortable` | Comfortable row pad | `10px` |
| `--ham-phone-state-action-gap` | State action gap | `12px` |
| `--ham-phone-tap-target` | Tap target | `44px` |
| `--ham-phone-soft-bg` | Soft background | `--surface-1` |
| `--ham-phone-soft-ink` | Soft ink | `--text-muted` |
| `--ham-phone-soft-line` | Soft line | `--line-subtle` |
| `--ham-phone-title-clamp` | Title clamp | `2` |
| `--ham-phone-title-fs` | Title font size | `1.125rem` |
| `--ham-phone-title-fs-comfortable` | Comfortable title fs | `1.25rem` |
| `--ham-phone-title-lh` | Title line height | `1.3` |
| `--ham-phone-warn-bg` | Warn background | `--status-warn` |
| `--ham-phone-warn-ink` | Warn ink | `--surface-0` |
| `--ham-phone-warn-line` | Warn line | `--line-strong` |

---

## Repo Card Tokens

| Token | Purpose | Example |
|-------|---------|---------|
| `--ham-repo-tint-0` | Tint 0 | `--surface-1` |
| `--ham-repo-tint-1` | Tint 1 | `--acmm-level-1` |
| `--ham-repo-tint-2` | Tint 2 | `--acmm-level-2` |
| `--ham-repo-tint-3` | Tint 3 | `--acmm-level-3` |
| `--ham-repo-tint-4` | Tint 4 | `--acmm-level-4` |
| `--ham-repo-tint-5` | Tint 5 | `--acmm-level-5` |

---

## Other Tokens

| Token | Purpose | Example |
|-------|---------|---------|
| `--badge-count-min-w` | Badge min width | `1.5rem` |
| `--badge-min-h` | Badge min height | `1.25rem` |
| `--badge-pad-x` | Badge pad x | `0.375rem` |
| `--badge-pad-y` | Badge pad y | `0.125rem` |
| `--border` | Legacy border | `--line-subtle` |
| `--card-bg` | Legacy card bg | `--surface-2` |
| `--cc-amber` | Contributor amber | `--brand` |
| `--cc-bg` | Contributor bg | `--surface-0` |
| `--cc-bg-deep` | Contributor deep bg | `--surface-1` |
| `--cc-surface` | Contributor surface | `--surface-2` |
| `--cc-border` | Contributor border | `--line-subtle` |
| `--cc-border-2` | Contributor border 2 | `--line-strong` |
| `--cc-text` | Contributor text | `--text` |
| `--cc-text-2` | Contributor text 2 | `--text` |
| `--cc-muted` | Contributor muted | `--text-muted` |
| `--cc-muted-2` | Contributor muted 2 | `--text-muted` |
| `--cc-code-bg` | Contributor code bg | `--surface-1` |
| `--cc-accent` | Contributor accent | `--accent` |
| `--cc-accent-2` | Contributor accent 2 | `--status-info` |
| `--cc-accent-fg` | Contributor accent fg | `--accent` |
| `--cc-green` | Contributor green | `--status-ok` |
| `--cc-red` | Contributor red | `--status-error` |
| `--cc-pink` | Contributor pink | `--acmm-level-5` |
| `--cc-purple` | Contributor purple | `--acmm-level-5` |
| `--duration-fast` | Fast duration | `100ms` |
| `--duration-status-pulse` | Status pulse duration | `2s` |
| `--empty-state-pad-y` | Empty state pad y | `3rem` |
| `--focus-ring-width` | Focus ring | `2px` |
| `--full-size` | Full size | `100%` |
| `--infra-copy-max` | Infra copy max | `40ch` |
| `--infra-logo-chip-bg` | Chip bg | `--surface-1` |
| `--infra-logo-chip-border` | Chip border | `--line-subtle` |
| `--infra-logo-chip-fg` | Chip fg | `--text` |
| `--infra-logo-chip-note-fg` | Chip note fg | `--text-muted` |
| `--line-width` | Line width | `1px` |
| `--muted` | Legacy muted | `--text-muted` |
| `--nav-chip-border` | Nav chip border | `--line-subtle` |
| `--nav-chip-font-size` | Nav chip font size | `0.875rem` |
| `--nav-chip-font-weight` | Nav chip weight | `500` |
| `--nav-chip-gap` | Nav chip gap | `6px` |
| `--nav-chip-h` | Nav chip height | `32px` |
| `--nav-chip-icon` | Nav chip icon | `16px` |
| `--nav-chip-max` | Nav chip max width | `180px` |
| `--nav-chip-px` | Nav chip pad x | `10px` |
| `--nav-chip-radius` | Nav chip radius | `--r-pill` |
| `--oc-accent` | Legacy oc accent | `--status-error` |
| `--opacity-disabled` | Disabled opacity | `0.4` |
| `--overlay-scrim` | Overlay scrim | `rgba(0,0,0,0.55)` |
| `--panel` | Legacy panel | `--surface-2` |
| `--panel-strong` | Legacy panel strong | `--surface-3` |
| `--radius` | Legacy radius | `--r` |
| `--radius-lg` | Legacy radius lg | `--r-lg` |
| `--radius-sm` | Legacy radius sm | `--r-sm` |
| `--r` | Base radius | `8px` |
| `--r-lg` | Large radius | `12px` |
| `--r-pill` | Pill radius | `9999px` |
| `--r-sm` | Small radius | `4px` |
| `--safe-area-bottom` | Safe area bottom | `env(safe-area-inset-bottom)` |
| `--safe-area-left` | Safe area left | `env(safe-area-inset-left)` |
| `--safe-area-right` | Safe area right | `env(safe-area-inset-right)` |
| `--safe-area-top` | Safe area top | `env(safe-area-inset-top)` |
| `--table-cell-pad-x` | Table cell pad x | `12px` |
| `--table-cell-pad-y` | Table cell pad y | `8px` |
| `--terminal-bg` | Legacy terminal bg | `--surface-terminal` |
| `--terminal-cyan` | Legacy terminal cyan | `--acmm-level-2` |
| `--terminal-fg` | Legacy terminal fg | `--text` |
| `--terminal-line` | Legacy terminal line | `--line-subtle` |
| `--terminal-muted` | Legacy terminal muted | `--text-muted` |
| `--vendor-anthropic` | Anthropic brand | `#d4aa00` |
| `--vendor-google` | Google brand | `#4285f4` |
| `--vendor-openai` | OpenAI brand | `#00a37c` |
| `--z-sticky` | Sticky z-index | `100` |

---

## Legacy Aliases (Auto-mapped)

These are accepted but mapped to canonical tokens:
- `--amber` → `--brand`
- `--bg` → `--surface-0`
- `--bg-soft` → `--surface-1`
- `--blue` → `--status-info`
- `--border` → `--line-subtle`
- `--card-bg` → `--surface-2`
- `--cyan` → `--acmm-level-2`
- `--fg` → `--text`
- `--green` → `--status-ok`
- `--indigo` → `--acmm-level-4`
- `--line` → `--line-subtle`
- `--muted` → `--text-muted`
- `--oc-accent` → `--status-error`
- `--orange` → `--status-attention`
- `--panel` → `--surface-2`
- `--panel-strong` → `--surface-3`
- `--purple` → `--acmm-level-5`
- `--radius` → `--r`
- `--radius-lg` → `--r-lg`
- `--radius-sm` → `--r-sm`
- `--red` → `--status-error`
- `--surface` → `--surface-2`
- `--terminal-bg` → `--surface-terminal`
- `--terminal-cyan` → `--acmm-level-2`
- `--yellow` → `--status-warn`

---

## Usage Notes

1. **Only set tokens from this list** — others will fail validation (SKIN-THEME-001)
2. **Values must be valid CSS** — colors, lengths, numbers, `var()` references
3. **No `<`, `>`, `{`, `}`, `;`** in values (SKIN-THEME-002)
4. **Light mode overrides** go in `spec.theme.light_tokens` with same token names
5. **Chart palette** in `spec.charts.palette` must use `--chart-1` through `--chart-8` (max 8)