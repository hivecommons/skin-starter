# Copilot Instructions for Hive Skin Authoring

This file guides GitHub Copilot (and other AI assistants) when working on Hive skin documents in this repository.

## Skin Document Schema

Hive skins follow the schema at `skin.schema.json` (JSON Schema draft 2020-12) and the Go validation in `github.com/hivecommons/hive/pkg/dashboard/skin`.

### Required Fields
- `apiVersion`: `"skins.hivecommons.dev/v1"` (exact)
- `kind`: `"Skin"` or `"SkinLayer"`
- `metadata.id`: `owner/name` (lowercase, digits, dashes; owner 1-39, name 2-48)
- `metadata.name`: display name
- `metadata.version`: semver (e.g., `1.0.0`)

### Optional Metadata
- `description`, `author`, `license` (CC-BY-4.0|CC-BY-SA-4.0|CC0-1.0|MIT|Apache-2.0)
- `tags`: string[]
- `surfaces`: subset of `["spoke","hub","contributor","widget"]`
- `layer`: `"gate"` or `"experience"` (only for SkinLayer)
- `requires.hive`: version constraint string
- `requires.skin_api`: integer
- `remix_of`: `"owner/name@semver"`

### Spec Sections
- `theme`: extends a base theme, overrides tokens, fonts, background, custom CSS
- `feel`: density, corners, shadows, motion, sound, type_scale
- `layouts`: per surface (spoke/hub/contributor) per form factor (base/phone/tablet/desktop/wide/tv)
- `charts`: defaults, palette, gridlines, curve
- `assets`: inline data URIs (images/fonts), max 16, each ≤256 KiB

## Validation Codes to Avoid

| Code | Rule |
|------|------|
| SKIN-API-001 | apiVersion must be exact |
| SKIN-KIND-001/002 | kind must be Skin/SkinLayer |
| SKIN-ID-001/002 | id format owner/name |
| SKIN-META-001..005 | name, version, license, surfaces, remix_of |
| SKIN-THEME-001..004 | tokens, token values, background, base theme |
| SKIN-CSS-001..003 | CSS size, selector depth, unsafe URLs |
| SKIN-LAYOUT-001..007 | surface, form factor, hide denylist, always-visible, spans, order, regions |
| SKIN-WIDGET-001/002 | widget count, tiles, chart, range |
| SKIN-CHART-001/002 | chart defaults, palette |
| SKIN-FEEL-001/002 | feel choices, type_scale range |
| SKIN-ASSET-001..005 | asset count, size, name, kind, missing reference |
| SKIN-BUNDLE-001 | total size ≤1 MiB |
| SKIN-DIGEST-001 | digest matches canonical JSON |

## Token Allow List

Only tokens from the allow list (see `skill/skin-designer/references/tokens.md`) may be set. Common ones:
`--brand`, `--accent`, `--surface-0..3`, `--text`, `--text-muted`, `--line-subtle`, `--line-strong`,
`--status-ok`, `--status-warn`, `--status-error`, `--status-info`, `--status-attention`,
`--acmm-level-1..6`, `--chart-1..8`, `--font-ui`, `--font-mono`, `--sp-0..9`, `--r`, `--r-sm`, `--r-lg`, `--r-pill`,
`--shadow-card`, `--shadow-raised`, `--shadow-modal`, and many more.

Token values: non-empty, no `<`, `>`, `{`, `}`, `;`.

## Digest

The `digest` field (optional but recommended) is `sha256:<64 hex chars>` over canonical JSON:
- Remove `digest` field
- Sort keys, no whitespace, no HTML escaping, drop nulls
- SHA-256 hash

## Workflow for Copilot

1. Human fills `brief.md`
2. Copilot reads `brief.md` and generates `skin.yaml`
3. Copilot validates against all rules above
4. Copilot computes and adds `digest`
5. Copilot writes `skin.yaml`

## No Network

All validation is local. Do not call external APIs during generation. The hub's authoring endpoint (`GET /api/skins/authoring`) is for post-generation verification only.