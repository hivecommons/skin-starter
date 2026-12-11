# Skin Design Brief

Fill in this brief to describe the skin you want to create. An AI agent (using the `skin-designer` skill) will turn this into a valid Hive skin document (`skin.yaml`).

---

## 1. Identity
- **Skin ID** (owner/name, e.g. `myorg/neon-dreams`): 
- **Display Name** (e.g. `Neon Dreams`): 
- **Version** (semver, e.g. `1.0.0`): 
- **Author** (your GitHub handle or org): 
- **License** (one of: `CC-BY-4.0`, `CC-BY-SA-4.0`, `CC0-1.0`, `MIT`, `Apache-2.0`): 
- **Description** (one sentence shown in the skin picker): 
- **Tags** (optional, for discovery): 
- **Surfaces** (where this skin applies: `spoke`, `hub`, `contributor`, `widget`): 
- **Base Theme** (optional built-in to extend: `hive`, `hive-light`, `hive-dark`, `cyberpunk`, `nord`, `terminal`, `sandstone`, `solarized-dark`, `star-trek`, `star-wars`, `dungeons-and-dragons`): 
- **Remix Of** (optional, if this skin derives from another: `owner/name@1.0.0`): 

---

## 2. Color Palette (Tokens)
Choose a base theme above, then override tokens. All tokens are CSS custom properties prefixed with `--`.

### Core tokens (pick 5–8 to define the personality)
- `--brand` — primary brand color (used for accents, links, primary buttons)
- `--accent` — accent color (often same as brand)
- `--surface-0` — deepest background
- `--surface-1` — elevated background (cards, panels)
- `--surface-2` — interactive background (hover states)
- `--surface-3` — highest elevation (modals, tooltips)
- `--text` — primary text color
- `--text-muted` — secondary text
- `--line-subtle` — hairline borders, dividers
- `--line-strong` — prominent borders, focus rings
- `--status-ok` — success green
- `--status-warn` — warning amber
- `--status-error` — error red
- `--status-info` — info blue
- `--status-attention` — attention orange

### Chart tokens (up to 8, for data viz)
- `--chart-1` through `--chart-8` — categorical chart colors

### Light mode overrides (optional)
If your base theme is dark, you can provide `light_tokens` for light mode. Same token names, light values.

---

## 3. Feel (Spacing, Radius, Shadow, Motion, Type Scale)
Pick one value for each, or leave blank for base theme default.

- **Density**: `compact` | `cozy` | `roomy` — controls spacing scale
- **Corners**: `sharp` | `soft` | `round` — border radius style
- **Shadows**: `flat` | `soft` | `deep` — elevation depth
- **Motion**: `none` | `subtle` | `full` — animation intensity
- **Sound**: `off` | `default` — UI sounds
- **Type Scale**: number between `0.85` and `1.4` (1.0 = base size)

---

## 4. Layouts (Per Surface & Form Factor)
For each surface (`spoke`, `hub`, `contributor`), describe the layout for each form factor (`base`, `phone`, `tablet`, `desktop`, `wide`, `tv`).

### Sections (dashboard IDs you can order, hide, collapse, span, or assign to regions)
Common sections: `overview-section`, `repos-section`, `prs-section`, `issues-section`, `agents-section`, `workflows-section`, `security-section`, `insights-section`, `settings-section`

### Regions
- `main` — primary content column
- `aside` — sidebar column
- `ticker` — narrow ticker column

### Spans
- `full` — full width
- `half` — half width
- `third` — one-third width

### Widgets (per section or section.slot)
Each widget can specify:
- `tiles` — list of tile IDs (max 12)
- `chart` — one of: `sparkline`, `bars`, `line`, `donut`, `table`, `heat-strip`, `arc`
- `range` — one of: `24h`, `7d`, `14d`, `30d`

---

## 5. Charts Styling
- **Defaults** — map chart slots (`series`, `share`, `gauge`, `distribution`) to chart kinds
- **Palette** — list of `--chart-N` tokens (max 8)
- **Gridlines**: `none` | `subtle` | `strong`
- **Curve**: `linear` | `monotone` | `step`

---

## 6. Assets (Optional)
Up to 16 inline data URIs (images or fonts), each ≤ 256 KiB. Reference them in `background.image` via `asset:filename`.

---

## 7. Background (Optional)
- **Image**: `https://...` or `data:...` or `asset:filename`
- **Scope**: `page` | `cards` | `both`
- **Position**: CSS background-position (e.g. `top right`)
- **Size**: CSS background-size (e.g. `cover`, `56px 97px`)
- **Opacity**: 0–1
- **Attachment**: `fixed` | `scroll` | `local`

---

## 8. Custom CSS (Optional)
Raw CSS (≤ 32 KiB). Selectors ≤ 4 levels deep. Only `https:` and `data:` URLs allowed.

---

## Notes for the Agent
- The agent MUST validate the generated skin against the Hive skin schema and validation rules.
- The agent MUST compute the SHA-256 digest over canonical JSON (keys sorted, no whitespace, no nulls, no digest field) and include it in the `digest` field.
- The agent MUST NOT make network calls — all validation is local.
- The agent MUST use only tokens from the allow list (see `skill/skin-designer/references/tokens.md`).
- The agent MUST ensure the skin document passes `Validate()` from `github.com/hivecommons/hive/pkg/dashboard/skin`.