# skin-designer — Hive Skin Authoring Skill

**Version:** 1.0.0  
**Scope:** Design and generate valid Hive skin documents (`skin.yaml`) from a plain-language brief.  
**Dependencies:** None (all references local).  
**No network calls allowed during generation.**

---

## Purpose

Transform a human-filled `brief.md` into a valid, digest-signed Hive skin document that passes `github.com/hivecommons/hive/pkg/dashboard/skin.Validate()`.

---

## Input

- `brief.md` — filled design brief (see template in repo root)
- Local reference files in `references/`

## Output

- `skin.yaml` — valid skin document with `digest` field

---

## Workflow

### 1. Read the Brief
Parse `brief.md` for all sections. Note any missing required fields (id, name, version).

### 2. Choose Base Theme
If `brief.md` specifies a `base` theme, use it. Otherwise default to `hive`.

### 3. Build Token Palette
- Start from base theme's tokens
- Apply overrides from brief's "Color Palette" section
- **Validate every token** against `references/tokens.md` allow list
- **Validate every value**: non-empty, no `<>{};`
- For light mode, apply `light_tokens` overrides similarly

### 4. Configure Feel
Map brief choices to feel enum values:
- Density: `compact` | `cozy` | `roomy`
- Corners: `sharp` | `soft` | `round`
- Shadows: `flat` | `soft` | `deep`
- Motion: `none` | `subtle` | `full`
- Sound: `off` | `default`
- Type Scale: clamp to [0.85, 1.4]

### 5. Design Layouts
For each surface (`spoke`, `hub`, `contributor`) and form factor (`base`, `phone`, `tablet`, `desktop`, `wide`, `tv`):

**Order/Hide/Collapse:**
- `order`: array of section IDs (see `references/layout.md`)
- `hide`: sections to hide — **never** `overview-section` (denylist) or always-visible items (notices, banners, auth, upgrade, help, spoke-upgrade, oc-navbar-upgrade, oc-help-menu)
- `collapse`: sections to start collapsed
- `only`: if true, show ONLY sections in `order`

**Spans:**
- Map section → `full` | `half` | `third`

**Regions:**
- Map region (`main`, `aside`, `ticker`) → array of section IDs

**Widgets:**
- Key: section ID or `section.slot` (e.g., `overview.kpis`)
- Value: `{ tiles: [...], chart: <kind>, range: <range> }`
- Max 16 widgets per layout, max 12 tiles per widget
- Tile IDs: `^[a-z0-9][a-z0-9-]{0,39}$`
- Chart kinds: `sparkline`, `bars`, `line`, `donut`, `table`, `heat-strip`, `arc`
- Ranges: `24h`, `7d`, `14d`, `30d`

### 6. Configure Charts
- `defaults`: map slot (`series`, `share`, `gauge`, `distribution`) → chart kind
- `palette`: array of `--chart-N` tokens (max 8, from allow list)
- `gridlines`: `none` | `subtle` | `strong`
- `curve`: `linear` | `monotone` | `step`

### 7. Add Assets (Optional)
- Up to 16 entries
- Names: `^[a-z0-9][a-z0-9._-]{0,63}$`
- Values: data URIs (`data:image/...` or `data:font/...`)
- Each ≤ 256 KiB
- If `background.image` uses `asset:filename`, that file must exist in assets

### 8. Add Background (Optional)
- `image`: `https://...` | `data:...` | `asset:filename`
- `scope`: `page` | `cards` | `both`
- `position`, `size`: CSS values
- `opacity`: 0–1
- `attachment`: `fixed` | `scroll` | `local`

### 9. Add Custom CSS (Optional)
- ≤ 32 KiB
- Selector depth ≤ 4
- Only `https:` and `data:` URLs

### 10. Compute Digest
**Critical step — do not skip.**

1. Assemble complete skin struct (without `digest` field)
2. Convert to canonical JSON:
   - Marshal to JSON
   - Parse to generic `any` (drops nulls, normalizes numbers)
   - Re-encode: keys sorted, no whitespace, no HTML escaping, nulls dropped
3. SHA-256 the bytes
4. Prefix with `sha256:`
5. Add as `digest` field in YAML output

### 11. Validate Locally
Check every rule from `references/validation.md`. If any fail, fix and re-validate.

### 12. Write Output
Write `skin.yaml` with comments for non-obvious choices.

---

## Reference Files

| File | Purpose |
|------|---------|
| `references/tokens.md` | Complete token allow list with descriptions |
| `references/validation.md` | All validation codes, messages, fixes |
| `references/layout.md` | Section IDs, regions, spans, widget slots |
| `references/charts.md` | Chart kinds, slots, palette tokens |
| `references/feel.md` | Feel enum values and effects |
| `references/penpot.md` | Penpot plugin usage + MCP recipe |
| `references/authoring.md` | Hub authoring API contract |

---

## Penpot Integration

See `references/penpot.md` for:
- Penpot plugin install & usage
- MCP recipe for Penpot MCP server
- Token mapping from Penpot → Hive skin

---

## Hub Authoring API

After generation, optionally verify with hub:
```
GET /api/skins/authoring?skin=<base64url(yaml)>
```
Response: `{ valid: boolean, problems: Problem[], digest: string }`

See `references/authoring.md` for full contract.

---

## No-Network Guarantee

This skill **never makes network calls** during skin generation. All validation data is in the local reference files. The hub authoring API is strictly post-generation verification.

---

## Example Invocation

```bash
# With Claude Code
claude --skill skin-designer "Generate skin from brief.md"

# Output: skin.yaml in current directory
```

---

## Testing Your Output

1. Copy `skin.yaml` to a hive checkout
2. Run: `go run ./cmd/skin-tool validate -f skin.yaml` (if tool exists)
3. Or import in Skin Studio (Settings → Skins → Import)
4. Check for validation errors in UI

---

## Common Pitfalls

| Pitfall | Fix |
|---------|-----|
| Forgetting `digest` | Always compute in step 10 |
| Using non-allow-listed token | Check `references/tokens.md` |
| Hiding `overview-section` | Use `collapse` instead |
| Hiding always-visible items | Remove from `hide` list |
| Selector depth > 4 | Flatten CSS selectors |
| Asset not data URI | Embed as `data:image/...` |
| `remix_of` wrong format | Use `owner/name@semver` |
| Type scale out of range | Clamp to 0.85–1.4 |
| Too many chart palette entries | Max 8 `--chart-N` tokens |