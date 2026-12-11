# Hive Skin Starter Template

**Starter template for authoring Hive skins with your own AI agent.**

Create beautiful, valid Hive dashboard skins by filling in a design brief and letting an AI agent generate the complete skin document.

---

## Quick Start

### 1. Use This Template
Click **"Use this template"** on GitHub to create your own skin repository.

### 2. Fill in the Brief
Edit `brief.md` with your skin design:
- Identity (ID, name, version, author, license)
- Color palette (brand, surfaces, status, charts)
- Feel (density, corners, shadows, motion, type scale)
- Layouts (per surface: spoke, hub, contributor; per form factor)
- Charts (defaults, palette, gridlines, curve)
- Assets & background (optional)
- Custom CSS (optional)

### 3. Run the Agent
Use the `skin-designer` skill with your preferred AI agent:

```bash
# Claude Code
claude --skill skin-designer "Generate skin from brief.md"

# GitHub Copilot (with skill installed)
# The skill provides instructions in CLAUDE.md, copilot-instructions.md, AGENTS.md

# Any agent — reference skill/skin-designer/SKILL.md directly
```

### 4. Get Your Skin
The agent outputs a valid `skin.yaml` with:
- All validation rules satisfied
- Computed SHA-256 digest
- Comments explaining choices

### 5. Preview & Publish
- **Preview**: Import in Hive Skin Studio (Settings → Skins → Import)
- **Verify**: `GET /api/skins/authoring?skin=<base64url-yaml>` on the hub
- **Publish**: Submit to the Hive skin marketplace

---

## Repository Structure

```
.
├── brief.md                    # ← YOUR DESIGN BRIEF (fill this in)
├── CLAUDE.md                   # Agent instructions for Claude
├── copilot-instructions.md     # GitHub Copilot guidance
├── AGENTS.md                   # Generic agent instructions
├── README.md                   # This file
├── skin.schema.json            # JSON Schema (from hive skin package)
├── examples/
│   └── honey-amp.yaml          # Worked example (valid, commented)
├── skill/
│   └── skin-designer/
│       ├── SKILL.md            # The skin-designer skill
│       └── references/
│           ├── tokens.md       # Complete token allow list
│           ├── validation.md   # All validation codes & fixes
│           ├── layout.md       # Layout sections, regions, widgets
│           ├── charts.md       # Chart kinds, slots, palettes
│           ├── feel.md         # Feel options
│           ├── penpot.md       # Penpot plugin + MCP recipe
│           └── authoring.md    # Hub authoring API contract
└── penpot-plugin/
    ├── manifest.json           # Penpot plugin manifest
    ├── plugin.ts               # Plugin main code
    ├── ui.html                 # Plugin UI
    └── README.md               # Penpot plugin docs
```

---

## The `skin-designer` Skill

The skill at `skill/skin-designer/SKILL.md` teaches any agent how to:

1. **Parse** a plain-language brief
2. **Choose** a cohesive palette, type, feel, layout
3. **Design** responsive layouts for all form factors
4. **Validate** against every rule from the hive skin package
5. **Compute** the canonical JSON digest
6. **Export** a valid `skin.yaml`

### Install the Skill

```bash
# For Claude Code
cp -r skill/skin-designer ~/.claude/skills/skin-designer

# For other agents, copy the skill directory or reference SKILL.md directly
```

### Skill References

| File | Purpose |
|------|---------|
| `tokens.md` | All 150+ allow-listed tokens with descriptions |
| `validation.md` | 48 validation codes, messages, fixes |
| `layout.md` | Section IDs, regions, spans, widget slots, responsive patterns |
| `charts.md` | 7 chart kinds, 4 slots, palette tokens, gridlines, curves |
| `feel.md` | 6 feel settings with enum values and design guidance |
| `penpot.md` | Penpot plugin install + MCP recipe for automated export |
| `authoring.md` | Hub authoring API for post-generation verification |

---

## Penpot Integration

Design in Penpot, export to Hive skin.

### Penpot Plugin
1. Install `penpot-plugin/manifest.json` in Penpot (Plugins → Development)
2. Open a board with design tokens
3. Run **Export to Hive Skin** → downloads `skin.yaml`

### MCP Recipe
Use the Penpot MCP server to automate token extraction and skin generation. See `skill/skin-designer/references/penpot.md` for the full recipe.

---

## Validation

The generated skin **must** pass `github.com/hivecommons/hive/pkg/dashboard/skin.Validate()`.

Key limits:
- Total size: ≤ 1 MiB canonical JSON
- Custom CSS: ≤ 32 KiB, selectors ≤ 4 deep
- Assets: ≤ 16, each ≤ 256 KiB, data URIs only
- Chart palette: ≤ 8 `--chart-N` tokens
- Widgets per layout: ≤ 16
- Tiles per widget: ≤ 12
- Type scale: 0.85–1.4

### Local Validation (Agent)
The skill performs all validation locally — **no network calls** during generation.

### Hub Verification (Optional)
After generation, verify with the hub authoring API:
```bash
SKIN_B64=$(base64 -w0 skin.yaml | tr '+/' '-_' | tr -d '=')
curl "https://hub.hivecommons.dev/api/skins/authoring?skin=$SKIN_B64"
```

---

## Workflow Summary

```mermaid
flowchart LR
    A[brief.md] --> B[skin-designer skill]
    B --> C[skin.yaml + digest]
    C --> D{Validate locally}
    D -->|pass| E[Preview in Skin Studio]
    D -->|fail| B
    E --> F[Hub authoring API]
    F --> G[Publish to marketplace]
```

---

## Example

See `examples/honey-amp.yaml` — a complete, valid skin extending the `hive` theme with warm amber tones, responsive layouts for all surfaces/form factors, and computed digest.

---

## License

This template is MIT-licensed.

Skins you create can use any license from the allowed list:
`CC-BY-4.0`, `CC-BY-SA-4.0`, `CC0-1.0`, `MIT`, `Apache-2.0`

---

## Links

- **Hive Skin RFC**: https://github.com/hivecommons/hive/issues/22969
- **Skin Package**: `github.com/hivecommons/hive/pkg/dashboard/skin`
- **Hub Authoring API**: `GET /api/skins/authoring`
- **Penpot**: https://penpot.app
- **Skin Studio**: Hive Settings → Skins → Studio