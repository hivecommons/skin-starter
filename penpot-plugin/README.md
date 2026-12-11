# Penpot Plugin: Export to Hive Skin

Exports Penpot design tokens (colors, typography, spacing, border radius, shadows) to a valid Hive skin document (`skin.yaml`).

---

## Installation

1. Open Penpot
2. Go to **Plugins → Development → Load plugin from manifest**
3. Select `manifest.json` from this directory
4. The plugin appears as **"Export to Hive Skin"** in the Plugins menu

---

## Usage

1. **Prepare your Penpot file**:
   - Create a page named "Design System", "Tokens", or "System" (auto-detected)
   - Add color tokens, typography tokens, spacing tokens, border radius tokens, shadow tokens
   - Use standard naming (see Token Mapping below)

2. **Run the plugin**:
   - Open the file in Penpot
   - Plugins → Export to Hive Skin
   - Fill in:
     - **Skin ID**: `owner/name` (e.g., `myorg/neon-dreams`)
     - **Display Name**: Human-readable name
     - **Version**: Semver (e.g., `1.0.0`)
     - **Base Theme**: Built-in theme to extend
     - **License**: Pick from allowed list
   - Click **Generate Skin** → downloads `skin.yaml`

3. **Refine** (optional):
   - Open `skin.yaml` in the skin-starter repo
   - Fill `brief.md` with layout customizations
   - Run the `skin-designer` skill to add responsive layouts, charts, etc.

---

## Token Mapping

| Penpot Token Type | Naming Pattern | Hive Skin Target |
|-------------------|----------------|------------------|
| **Colors** | `brand`, `primary`, `accent` | `--brand`, `--accent` |
| | `surface-0`..`surface-3`, `background`, `bg` | `--surface-0`..`--surface-3` |
| | `surface-terminal` | `--surface-terminal` |
| | `line-subtle`, `border-subtle` | `--line-subtle` |
| | `line-strong`, `border-strong` | `--line-strong` |
| | `text`, `text-primary` | `--text` |
| | `text-muted`, `text-secondary` | `--text-muted` |
| | `text-faint`, `text-tertiary` | `--text-faint` |
| | `success`, `status-ok`, `green` | `--status-ok` |
| | `warning`, `status-warn`, `amber`, `yellow` | `--status-warn` |
| | `error`, `status-error`, `danger`, `red` | `--status-error` |
| | `info`, `status-info`, `blue` | `--status-info` |
| | `attention`, `status-attention`, `orange` | `--status-attention` |
| | `chart-1`..`chart-8` | `--chart-1`..`--chart-8` |
| **Typography** | Contains "ui", "heading" | `--font-ui` |
| | Contains "mono", "code" | `--font-mono` |
| **Spacing** | `base`, `spacing-base` | Infers `feel.density` (compact/cozy/roomy) |
| **Border Radius** | `base`, `radius-base` | Infers `feel.corners` (sharp/soft/round) |
| **Shadows** | Any | Infers `feel.shadows` (flat/soft/deep) |

**Only tokens matching the Hive allow list are exported** (see `../skill/skin-designer/references/tokens.md`).

---

## Output

The plugin generates a `skin.yaml` with:

```yaml
apiVersion: "skins.hivecommons.dev/v1"
kind: "Skin"
metadata:
  id: "myorg/neon-dreams"
  name: "Neon Dreams"
  version: "1.0.0"
  license: "MIT"
  surfaces: ["spoke", "hub", "contributor"]
spec:
  theme:
    base: "hive"
    tokens:
      --brand: "#ff6b6b"
      --surface-0: "#080b0f"
      # ... all mapped tokens
    fonts:
      ui: "Inter, system-ui"
      mono: "Fira Code, monospace"
    background: { ... }  # Honeycomb pattern using brand color
    custom_css: "..."    # Subtle hover glow using brand color
  feel:
    density: "cozy"
    corners: "soft"
    shadows: "soft"
    motion: "subtle"
    type_scale: 1.0
  layouts:
    spoke: { base: {...}, phone: {...}, tablet: {...}, desktop: {...}, wide: {...}, tv: {...} }
    hub: { ... }
    contributor: { ... }
  charts:
    defaults: { series: "bars", share: "donut", gauge: "arc", distribution: "heat-strip" }
    palette: ["--chart-1", "--chart-2", ...]
    gridlines: "subtle"
    curve: "monotone"
  assets: {}
digest: "sha256:..."  # Computed canonical JSON digest
```

---

## Limitations

- **Layouts**: Only default responsive layouts generated. Customize in `brief.md` + `skin-designer` skill.
- **Assets**: Not exported (add manually if needed).
- **Light tokens**: Not inferred (add manually for light mode).
- **Custom CSS**: Minimal hover glow only.

---

## Development

### Files
- `manifest.json` — Plugin manifest
- `plugin.ts` — Main logic (token extraction → skin generation)
- `ui.html` — Configuration UI

### Testing
1. Load plugin in Penpot (Development mode)
2. Open a file with design tokens
3. Run plugin, check console for errors
4. Verify downloaded `skin.yaml` validates against `skin.schema.json`

### Building
No build step required — Penpot loads TypeScript directly via esbuild-wasm.

---

## MCP Integration

For automated workflows, use the Penpot MCP server with the `penpot_export_skin` custom tool. See `../skill/skin-designer/references/penpot.md` for the full recipe.

---

## License

MIT — see `../../LICENSE` (template repo).