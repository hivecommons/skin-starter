# Penpot Plugin & MCP Recipe

**Source:** `penpot-plugin/` in this repo + Penpot plugin API + MCP specification

---

## Penpot Plugin: Export to Hive Skin

The plugin extracts design tokens from a Penpot board and generates a valid Hive skin document.

### Install

1. Open Penpot
2. Go to **Plugins → Development → Load plugin from manifest**
3. Select `penpot-plugin/manifest.json` from this repo
4. The plugin appears as **"Export to Hive Skin"** in the plugin menu

### Usage

1. Open a Penpot file with design tokens (colors, typography, spacing)
2. Run **Plugins → Export to Hive Skin**
3. Configure:
   - **Skin ID**: `owner/name` (e.g., `myorg/neon-dreams`)
   - **Display Name**: Human-readable name
   - **Version**: Semver (e.g., `1.0.0`)
   - **Base Theme**: Optional built-in to extend
   - **License**: Pick from allowed list
4. Click **Export** → downloads `skin.yaml`

### Token Mapping

| Penpot Token Type | Hive Skin Target |
|-------------------|------------------|
| Color tokens | `spec.theme.tokens` (--brand, --surface-*, --text*, --status-*, --chart-*, etc.) |
| Typography tokens | `spec.theme.fonts.ui`, `spec.theme.fonts.mono` |
| Spacing tokens | `spec.feel.density` (maps to compact/cozy/roomy) |
| Border radius tokens | `spec.feel.corners` (maps to sharp/soft/round) |
| Shadow tokens | `spec.feel.shadows` (maps to flat/soft/deep) |
| Motion/easing tokens | `spec.feel.motion` (maps to none/subtle/full) |

### Plugin Output

The plugin produces a `skin.yaml` with:
- All tokens mapped to allow-listed Hive tokens
- Feel settings inferred from token values
- Default layouts (base form factor only)
- Computed `digest` field
- Comments explaining mappings

### Limitations

- Only exports tokens present in the Penpot file
- Layouts default to base; customize in `brief.md` after export
- Assets not exported (add manually if needed)
- Custom CSS not generated

---

## MCP Recipe: Penpot MCP Server

Use the Penpot MCP server to automate skin generation from Penpot files.

### Prerequisites

- Penpot MCP server running (see Penpot docs)
- MCP client configured (Claude Code, etc.)
- Penpat personal access token

### MCP Tools Used

| Tool | Purpose |
|------|---------|
| `penpot_get_file` | Fetch Penpot file by ID |
| `penpot_get_pages` | List pages in file |
| `penpot_get_color_tokens` | Get color tokens from page |
| `penpot_get_typography_tokens` | Get typography tokens |
| `penpot_get_spacing_tokens` | Get spacing tokens |
| `penpot_get_border_radius_tokens` | Get border radius tokens |
| `penpot_get_shadow_tokens` | Get shadow tokens |
| `penpot_export_skin` | **Custom tool** — generates Hive skin from tokens |

### Workflow

```python
# 1. Get file
file = await mcp.call("penpot_get_file", {"file_id": "your-file-id"})

# 2. Get tokens from design system page
colors = await mcp.call("penpot_get_color_tokens", {"page_id": file.pages.design_system})
typography = await mcp.call("penpot_get_typography_tokens", {"page_id": file.pages.design_system})
spacing = await mcp.call("penpot_get_spacing_tokens", {"page_id": file.pages.design_system})
radius = await mcp.call("penpot_get_border_radius_tokens", {"page_id": file.pages.design_system})
shadows = await mcp.call("penpot_get_shadow_tokens", {"page_id": file.pages.design_system})

# 3. Generate skin
skin = await mcp.call("penpot_export_skin", {
    "skin_id": "myorg/neon-dreams",
    "name": "Neon Dreams",
    "version": "1.0.0",
    "base_theme": "hive",
    "license": "MIT",
    "tokens": {
        "colors": colors,
        "typography": typography,
        "spacing": spacing,
        "border_radius": radius,
        "shadows": shadows
    }
})

# 4. Save skin.yaml
await write_file("skin.yaml", skin.yaml)
```

### Custom Tool: `penpot_export_skin`

**Input:**
```json
{
  "skin_id": "owner/name",
  "name": "Display Name",
  "version": "1.0.0",
  "base_theme": "hive",
  "license": "MIT",
  "tokens": {
    "colors": { "brand": "#ff6b6b", "surface-0": "#080b0f", ... },
    "typography": { "ui": "Inter, system-ui", "mono": "Fira Code, monospace" },
    "spacing": { "base": 8, "scale": [0, 4, 8, 12, 16, 20, 24, 32, 40, 48] },
    "border_radius": { "base": 8, "sm": 4, "lg": 12, "pill": 9999 },
    "shadows": { "card": "0 1px 2px...", "raised": "0 4px 16px...", "modal": "0 20px 60px..." }
  }
}
```

**Output:**
```json
{
  "yaml": "apiVersion: skins.hivecommons.dev/v1\nkind: Skin\nmetadata:\n  id: myorg/neon-dreams\n  name: Neon Dreams\n  version: 1.0.0\n  license: MIT\nspec:\n  theme:\n    base: hive\n    tokens:\n      --brand: \"#ff6b6b\"\n      --surface-0: \"#080b0f\"\n      ...\n    fonts:\n      ui: \"Inter, system-ui\"\n      mono: \"Fira Code, monospace\"\n  feel:\n    density: \"cozy\"\n    corners: \"soft\"\n    shadows: \"soft\"\n    motion: \"subtle\"\n    type_scale: 1.0\n  layouts:\n    spoke:\n      base: {...}\n    hub:\n      base: {...}\n    contributor:\n      base: {...}\n  charts:\n    defaults: {...}\n    palette: [\"--chart-1\", \"--chart-2\", ...]\n    gridlines: \"subtle\"\n    curve: \"monotone\"\ndigest: \"sha256:...\""
}
```

### Mapping Logic (in `penpot_export_skin`)

1. **Colors** → map to nearest Hive token:
   - Primary brand → `--brand`, `--accent`
   - Backgrounds → `--surface-0` through `--surface-3`
   - Text → `--text`, `--text-muted`, `--text-faint`
   - Borders → `--line-subtle`, `--line-strong`
   - Status → `--status-ok`, `--status-warn`, `--status-error`, `--status-info`, `--status-attention`
   - Charts → `--chart-1` through `--chart-8` (first 8 categorical colors)

2. **Typography** → `spec.theme.fonts.ui`, `spec.theme.fonts.mono`

3. **Spacing** → infer `spec.feel.density`:
   - Base ≤ 6 → `compact`
   - Base 7–10 → `cozy`
   - Base ≥ 11 → `roomy`

4. **Border Radius** → infer `spec.feel.corners`:
   - Base ≤ 4 → `sharp`
   - Base 5–10 → `soft`
   - Base ≥ 11 → `round`

5. **Shadows** → infer `spec.feel.shadows`:
   - No shadows → `flat`
   - Subtle (≤ 4px blur) → `soft`
   - Deep (> 4px blur) → `deep`

6. **Motion** → default `subtle` (Penpot doesn't export motion tokens)

7. **Layouts** → generate sensible defaults for each surface/form factor

8. **Charts** → use mapped chart tokens, defaults from reference

9. **Digest** → compute canonical JSON SHA-256

---

## Penpot Plugin Code Reference

The plugin is in `penpot-plugin/`:
- `manifest.json` — Plugin manifest
- `plugin.ts` — Main plugin logic (token extraction + skin generation)
- `ui.html` — Plugin UI (configuration form)
- `README.md` — Installation & usage

### Plugin Architecture

```typescript
// plugin.ts (simplified)
interface PenpotToken {
  name: string;
  value: string;
  type: "color" | "typography" | "spacing" | "borderRadius" | "shadow";
}

function mapToHiveTokens(tokens: PenpotToken[]): SkinSpec {
  const themeTokens: Record<string, string> = {};
  const feel: Feel = {};
  
  for (const token of tokens) {
    switch (token.type) {
      case "color":
        mapColorToken(token, themeTokens);
        break;
      case "typography":
        mapTypographyToken(token, themeTokens);
        break;
      case "spacing":
        inferDensity(token, feel);
        break;
      case "borderRadius":
        inferCorners(token, feel);
        break;
      case "shadow":
        inferShadows(token, feel);
        break;
    }
  }
  
  return {
    theme: { base: "hive", tokens: themeTokens, fonts: {...} },
    feel,
    layouts: generateDefaultLayouts(),
    charts: generateDefaultCharts(themeTokens),
    assets: {}
  };
}

function computeDigest(skin: Skin): string {
  // Canonical JSON + SHA-256 (matches hive skin package)
  const canonical = canonicalize(skin);
  return "sha256:" + sha256(canonical).toString("hex");
}
```

---

## Integration with skin-designer Skill

After exporting from Penpot:

1. **Review** the generated `skin.yaml`
2. **Fill** `brief.md` with any customizations (layouts, specific widget choices, etc.)
3. **Run** the `skin-designer` skill to refine and validate
4. **Preview** in Hive Skin Studio
5. **Publish** to hub

The skill's `references/penpot.md` documents this workflow.