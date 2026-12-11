# AGENTS.md — Hive Skin Starter Template

This repository is a **starter template** for authoring Hive skins with AI agents.

## Quick Start

1. **Copy this template** to your own repo (or use GitHub's "Use this template" button)
2. **Fill in** `brief.md` with your skin design
3. **Run an agent** with the `skin-designer` skill (see `skill/skin-designer/SKILL.md`)
4. **Get** a valid `skin.yaml` with computed digest
5. **Preview** in Hive Skin Studio or publish to the hub

## Repository Structure

```
.
├── brief.md                    # ← Fill this in: your design brief
├── CLAUDE.md                   # Agent instructions (Claude, etc.)
├── copilot-instructions.md     # GitHub Copilot guidance
├── AGENTS.md                   # This file
├── README.md                   # Workflow documentation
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

## The `skin-designer` Skill

Located at `skill/skin-designer/SKILL.md`. Install it in your agent environment:

```bash
# For Claude Code
cp -r skill/skin-designer ~/.claude/skills/skin-designer

# For other agents, reference the SKILL.md directly
```

The skill provides:
- **Palette/type/feel/layout guidance** — how to choose cohesive designs
- **Per-device layout patterns** — responsive layouts for each form factor
- **Validation checklist** — every rule from the hive skin package
- **Digest computation** — canonical JSON + SHA-256
- **Export workflow** — preview → publish to hub

## Penpot Plugin

In `penpot-plugin/`. Exports Penpot design tokens (colors, typography, spacing) to a Hive skin document.

### Install in Penpot
1. Open Penpot → Plugins → Development → Load plugin from manifest
2. Select `penpot-plugin/manifest.json`
3. Open a board with design tokens
4. Run plugin → "Export to Hive Skin" → downloads `skin.yaml`

### MCP Recipe
See `skill/skin-designer/references/penpot.md` for the MCP recipe to use the plugin via the Penpot MCP server.

## Validation

The generated `skin.yaml` must pass `github.com/hivecommons/hive/pkg/dashboard/skin.Validate()`.

Key limits:
- Total size: ≤ 1 MiB canonical JSON
- Custom CSS: ≤ 32 KiB, selectors ≤ 4 deep
- Assets: ≤ 16, each ≤ 256 KiB, data URIs only
- Chart palette: ≤ 8 `--chart-N` tokens
- Widgets per layout: ≤ 16
- Tiles per widget: ≤ 12
- Type scale: 0.85–1.4

## Hub Authoring API

After generating, verify with the hub:
```
GET /api/skins/authoring?skin=<base64-url-safe-skin-yaml>
```
Returns validation problems or `{ valid: true, digest: "sha256:..." }`.

## No-Network Generation

Agents must generate skins **without network calls**. All rules, tokens, and validation logic are in this repo's skill references.

## License

This template is MIT-licensed. Skins you create can use any license from the allowed list (CC-BY-4.0, CC-BY-SA-4.0, CC0-1.0, MIT, Apache-2.0).