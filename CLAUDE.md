# Agent Instructions for Hive Skin Authoring

These instructions apply to any AI agent (Claude, Copilot, Codex, etc.) working in this repository to create or modify Hive skins.

## Skin Document Format

A Hive skin is a YAML/JSON document with this structure:

```yaml
apiVersion: "skins.hivecommons.dev/v1"
kind: "Skin"                    # or "SkinLayer"
metadata:
  id: "owner/name"              # required, 1-39 / 2-48 lowercase, digits, dashes
  name: "Display Name"          # required
  version: "1.0.0"              # required, semver
  description: "..."            # optional
  author: "github-handle"       # optional
  license: "MIT"                # optional, one of: CC-BY-4.0, CC-BY-SA-4.0, CC0-1.0, MIT, Apache-2.0
  tags: ["tag1", "tag2"]        # optional
  surfaces: ["spoke", "hub"]    # optional, from: spoke, hub, contributor, widget
  layer: "experience"           # optional, only for SkinLayer; one of: gate, experience
  requires:                     # optional
    hive: ">=v5.0.0"            # optional, hive version constraint
    skin_api: 1                 # optional, skin API version
  remix_of: "owner/name@1.0.0"  # optional, if derived from another skin
spec:
  theme:
    base: "hive"                # optional, built-in theme to extend
    tokens: {}                  # map of token -> value (from allow list)
    light_tokens: {}            # optional, light mode overrides
    fonts:
      ui: "font stack"
      mono: "font stack"
    background:                 # optional
      image: "https://...|data:...|asset:filename"
      scope: "page|cards|both"
      position: "center"
      size: "cover"
      opacity: 0.1
      attachment: "fixed"
    custom_css: "..."           # optional, ≤32 KiB, selectors ≤4 deep, https/data only
  feel:                         # optional
    density: "cozy"             # compact|cozy|roomy
    corners: "soft"             # sharp|soft|round
    shadows: "soft"             # flat|soft|deep
    motion: "subtle"            # none|subtle|full
    sound: "default"            # off|default
    type_scale: 1.0             # 0.85–1.4
  layouts:                      # optional, map surface -> form factor -> layout
    spoke:
      base:
        order: ["overview-section", "repos-section"]
        hide: []
        collapse: []
        only: false
        spans: {"overview-section": "full"}
        regions: {"main": ["overview-section"]}
        widgets:
          "overview.kpis":
            tiles: ["prs-open", "issues-open"]
            chart: "sparkline"
            range: "7d"
    hub:
      base: { ... }
    contributor:
      base: { ... }
  charts:                       # optional
    defaults:
      series: "bars"
      share: "donut"
      gauge: "arc"
      distribution: "heat-strip"
    palette: ["--chart-1", "--chart-2", "--chart-3"]
    gridlines: "subtle"
    curve: "monotone"
  assets:                       # optional, up to 16, each ≤256 KiB
    "logo.svg": "data:image/svg+xml,..."
```

## Validation Rules (from `github.com/hivecommons/hive/pkg/dashboard/skin`)

**You must ensure the generated skin passes all these checks:**

1. **apiVersion** must be exactly `"skins.hivecommons.dev/v1"` (SKIN-API-001)
2. **kind** must be `Skin` or `SkinLayer` (SKIN-KIND-001/002)
3. **metadata.id** format: `owner/name` (1-39 chars / 2-48 chars, lowercase, digits, dashes) (SKIN-ID-001/002)
4. **metadata.name** required (SKIN-META-001)
5. **metadata.version** must be semver (SKIN-META-002)
6. **metadata.license** must be from allowed list (SKIN-META-003)
7. **metadata.surfaces** each from: `spoke`, `hub`, `contributor`, `widget` (SKIN-META-004)
8. **metadata.layer** only on SkinLayer; must be `gate` or `experience` (SKIN-KIND-003, SKIN-META-005)
9. **metadata.remix_of** format: `owner/name@semver` (SKIN-META-005)
10. **spec.theme.base** if set, must be a built-in theme name (SKIN-THEME-004)
11. **spec.theme.tokens** keys must be from the token allow list (SKIN-THEME-001)
12. **spec.theme.tokens** values non-empty, no `<`, `>`, `{`, `}`, `;` (SKIN-THEME-002)
13. **spec.theme.background** follows theme background rules (SKIN-THEME-003)
14. **spec.theme.custom_css** ≤ 32 KiB, selectors ≤ 4 deep, only https/data URLs (SKIN-CSS-001/002/003)
15. **spec.layouts** keys: `spoke`, `hub`, `contributor` only (SKIN-LAYOUT-001)
16. **spec.layouts[*].keys** form factors: `base`, `phone`, `tablet`, `desktop`, `wide`, `tv` (SKIN-LAYOUT-002)
17. **spec.layouts[*].hide** cannot include `overview-section` (denylist) (SKIN-LAYOUT-003)
18. **spec.layouts[*].hide** cannot include always-visible items (notices, banners, help, upgrade) (SKIN-LAYOUT-004)
19. **spec.layouts[*].spans** values: `full`, `half`, `third` (SKIN-LAYOUT-005)
20. **spec.layouts[*].order** no duplicates (SKIN-LAYOUT-006)
21. **spec.layouts[*].regions** keys: `main`, `aside`, `ticker` (SKIN-LAYOUT-007)
22. **spec.layouts[*].widgets** keys: section or `section.slot`; max 16 widgets (SKIN-WIDGET-001)
23. **Widget.tiles** max 12, each matches `^[a-z0-9][a-z0-9-]{0,39}$` (SKIN-WIDGET-001)
24. **Widget.chart** from: `sparkline`, `bars`, `line`, `donut`, `table`, `heat-strip`, `arc` (SKIN-WIDGET-002)
25. **Widget.range** from: `24h`, `7d`, `14d`, `30d` (SKIN-WIDGET-002)
26. **spec.charts.defaults** keys: `series`, `share`, `gauge`, `distribution` (SKIN-CHART-001)
27. **spec.charts.defaults** values: chart kinds (SKIN-CHART-001)
28. **spec.charts.palette** entries: `--chart-N` tokens, max 8 (SKIN-CHART-002)
29. **spec.charts.gridlines**: `none`, `subtle`, `strong` (SKIN-CHART-001)
30. **spec.charts.curve**: `linear`, `monotone`, `step` (SKIN-CHART-001)
31. **spec.feel** each choice from allowed enums (SKIN-FEEL-001)
32. **spec.feel.type_scale** between 0.85 and 1.4 (SKIN-FEEL-002)
33. **spec.assets** max 16 entries (SKIN-ASSET-001)
34. **spec.assets** each value: data URI (`data:image/...` or `data:font/...`) (SKIN-ASSET-004)
35. **spec.assets** each ≤ 256 KiB (SKIN-ASSET-002)
36. **spec.assets** names: `^[a-z0-9][a-z0-9._-]{0,63}$` (SKIN-ASSET-003)
37. **spec.theme.background.image** if `asset:...`, must exist in assets (SKIN-ASSET-005)
38. **Whole skin** canonical JSON ≤ 1 MiB (SKIN-BUNDLE-001)
39. **digest** if present, must match SHA-256 of canonical JSON without digest field (SKIN-DIGEST-001)

## Digest Algorithm

The digest is `sha256:<hex>` over **canonical JSON**:

1. Remove the `digest` field
2. Marshal to JSON
3. Parse back to generic `any` (to drop nulls, normalize numbers)
4. Re-encode with: keys sorted, no whitespace, no HTML escaping, nulls dropped
5. SHA-256 the bytes, prefix with `sha256:`

This matches `skin.Canonical()` and `skin.Digest()` in the hive package.

## Token Allow List

The complete token allow list is in `skill/skin-designer/references/tokens.md`. Key tokens:

- Core: `--brand`, `--accent`, `--surface-0..3`, `--text`, `--text-muted`, `--line-subtle`, `--line-strong`
- Status: `--status-ok`, `--status-warn`, `--status-error`, `--status-info`, `--status-attention`
- ACMM: `--acmm-level-1..6`
- Chart: `--chart-1..8`
- Fonts: `--font-ui`, `--font-mono`
- Spacing: `--sp-0..9`, `--r`, `--r-sm`, `--r-lg`, `--r-pill`
- Shadows: `--shadow-card`, `--shadow-raised`, `--shadow-modal`
- Many more — see the reference file

## Workflow

1. **Read** `brief.md` (filled by human)
2. **Generate** `skin.yaml` from the brief
3. **Validate** against all rules above (simulate `skin.Validate()`)
4. **Compute digest** and add to `skin.yaml`
5. **Write** `skin.yaml` to the output location
6. **Optionally** run the skin through the hub's authoring API (`GET /api/skins/authoring`) for server-side validation

## No-Network Rule

**Do not make any network calls** during skin generation. All validation is local. The only allowed external reference is reading the token allow list from the local `skill/skin-designer/references/tokens.md` file.

## Output

Produce a single `skin.yaml` file that:
- Is valid YAML
- Passes all validation rules
- Includes the correct `digest` field
- Has comments explaining non-obvious choices

## Example

See `examples/honey-amp.yaml` for a complete, valid, commented example.