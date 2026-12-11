# Validation Codes Reference

**Source:** `github.com/hivecommons/hive/pkg/dashboard/skin` — `codes.go`, `validate.go`, `catalogue`

Every validation rule has a stable code, field path, human message, and suggested fix. The skin-designer skill must ensure generated skins pass all checks.

---

## Document Structure

| Code | Field | Summary | Fix |
|------|-------|---------|-----|
| SKIN-API-001 | apiVersion | apiVersion must be `skins.hivecommons.dev/v1`. | Set apiVersion to `skins.hivecommons.dev/v1`. |
| SKIN-KIND-001 | kind | kind must be Skin or SkinLayer. | Set kind to Skin. |
| SKIN-KIND-002 | metadata.layer | A SkinLayer must name its layer: gate or experience. | Set metadata.layer to gate or experience. |
| SKIN-KIND-003 | metadata.layer | Only a SkinLayer may set metadata.layer. | Remove metadata.layer, or set kind to SkinLayer if this is a layer. |

---

## Metadata

| Code | Field | Summary | Fix |
|------|-------|---------|-----|
| SKIN-ID-001 | metadata.id | Every skin needs an id in metadata.id. | Add an id in the form owner/name, e.g. clubanderson/honey-amp. |
| SKIN-ID-002 | metadata.id | The id is owner/name: 1-39 then 2-48 lowercase letters, digits or dashes. | Use your GitHub login, a slash, and a short lowercase name, e.g. clubanderson/honey-amp. |
| SKIN-META-001 | metadata.name | Every skin needs a display name. | Add a short name people will see in the skin list, e.g. Honey Amp. |
| SKIN-META-002 | metadata.version | The version is a semantic version such as 1.2.0. | Set metadata.version to three numbers separated by dots, e.g. 1.0.0. |
| SKIN-META-003 | metadata.license | The license is one of CC-BY-4.0, CC-BY-SA-4.0, CC0-1.0, MIT, Apache-2.0. | Use one of CC-BY-4.0, CC-BY-SA-4.0, CC0-1.0, MIT, Apache-2.0. |
| SKIN-META-004 | metadata.surfaces | Each surface is one of spoke, hub, contributor, widget. | Use spoke, hub, contributor, or widget. |
| SKIN-META-005 | metadata.remix_of | remix_of names a skin and version, such as hive/cyberpunk@1.0.0. | Write the original skin's id, an @, and its version, e.g. hive/cyberpunk@1.0.0. |

---

## Theme

| Code | Field | Summary | Fix |
|------|-------|---------|-----|
| SKIN-THEME-001 | spec.theme.tokens | Only tokens on the dashboard token list may be set. | Use a token from the dashboard token list, such as --brand or --surface-0, or remove it. |
| SKIN-THEME-002 | spec.theme.tokens | Token values are non-empty and cannot contain <, >, braces or semicolons. | Give it a plain CSS value, e.g. #f4c75f. |
| SKIN-THEME-003 | spec.theme.background | The background follows the theme background rules. | Use scope page, cards or both, an opacity between 0 and 1, attachment fixed, scroll or local, and an https, data or asset: image. |
| SKIN-THEME-004 | spec.theme.base | base names a built-in theme. | Pick a built-in theme such as hive, nord or cyberpunk, or remove spec.theme.base. |
| SKIN-CSS-001 | spec.theme.custom_css | Custom CSS is at most 32 KiB. | Remove unused rules, or move colours into spec.theme.tokens, until it is under 32 KiB. |
| SKIN-CSS-002 | spec.theme.custom_css | Selectors are at most 4 levels deep. | Shorten it to at most 4 parts, e.g. by targeting a class directly instead of its parents. |
| SKIN-CSS-003 | spec.theme.custom_css | Custom CSS loads only https and data addresses. | Load images and fonts only from https addresses or data URIs. |

---

## Feel

| Code | Field | Summary | Fix |
|------|-------|---------|-----|
| SKIN-FEEL-001 | spec.feel | Each feel setting uses one of its listed choices. | Set the field to one of the allowed choices, or remove it to keep the default. |
| SKIN-FEEL-002 | spec.feel.type_scale | type_scale is between 0.85 and 1.4. | Pick a value between 0.85 and 1.4; 1.0 is the normal size. |

**Feel choices:**
- density: compact, cozy, roomy
- corners: sharp, soft, round
- shadows: flat, soft, deep
- motion: none, subtle, full
- sound: off, default

---

## Layouts

| Code | Field | Summary | Fix |
|------|-------|---------|-----|
| SKIN-LAYOUT-001 | spec.layouts | Layouts exist for spoke, hub, contributor only. | Use spoke, hub, or contributor. |
| SKIN-LAYOUT-002 | spec.layouts | Layouts are for base, phone, tablet, desktop, wide, tv. | Use base, phone, tablet, desktop, wide, or tv. |
| SKIN-LAYOUT-003 | spec.layouts | The overview section cannot be hidden. | Remove overview-section from the hide list; collapse it instead if it takes too much room. |
| SKIN-LAYOUT-004 | spec.layouts | Always-visible items cannot be hidden. | Remove the item from the hide list. |
| SKIN-LAYOUT-005 | spec.layouts | A span is full, half, or third. | Use full, half, or third. |
| SKIN-LAYOUT-006 | spec.layouts | A section appears in order at most once. | Keep only the first mention of each section. |
| SKIN-LAYOUT-007 | spec.layouts | Regions are main, aside, or ticker. | Use main, aside, or ticker. |

**Always-visible items (cannot hide):**
- dash-notices
- system-alerts-banner
- gh-auth-banner
- gh-app-install-banner
- writeback-banners
- repos-needs-human
- spoke-upgrade-btn
- oc-navbar-upgrade
- oc-help-menu

**Hide denylist:**
- overview-section

---

## Widgets

| Code | Field | Summary | Fix |
|------|-------|---------|-----|
| SKIN-WIDGET-001 | spec.layouts | Widget choices name a widget key and at most 16 widgets. | Remove widget choices you do not use. |
| SKIN-WIDGET-001 | spec.layouts.*.tiles | At most 12 tiles per widget. | Keep the tiles people see first and remove the rest. |
| SKIN-WIDGET-002 | spec.layouts.*.chart | Widget charts use the listed choices. | Set chart to sparkline, bars, line, donut, table, heat-strip, or arc, or remove it. |
| SKIN-WIDGET-002 | spec.layouts.*.range | Widget ranges use the listed choices. | Set range to 24h, 7d, 14d, or 30d, or remove it. |

**Widget key format:** section ID or `section.slot` (e.g. `overview.kpis`)
**Tile ID format:** `^[a-z0-9][a-z0-9-]{0,39}$`

---

## Charts

| Code | Field | Summary | Fix |
|------|-------|---------|-----|
| SKIN-CHART-001 | spec.charts | Chart defaults, gridlines and curve use the listed choices. | Use the listed choices for each field. |
| SKIN-CHART-002 | spec.charts.palette | The chart palette names --chart-N tokens, at most 8. | Keep at most eight --chart-N tokens. |

**Chart slots:** series, share, gauge, distribution
**Chart kinds:** sparkline, bars, line, donut, table, heat-strip, arc
**Gridlines:** none, subtle, strong
**Curve:** linear, monotone, step
**Palette tokens:** --chart-1 through --chart-8 (max 8)

---

## Assets

| Code | Field | Summary | Fix |
|------|-------|---------|-----|
| SKIN-ASSET-001 | spec.assets | A skin carries at most 16 assets. | Remove files you do not use, or combine small icons into one SVG. |
| SKIN-ASSET-002 | spec.assets | Each asset is at most 256 KiB. | Compress or resize the file until it is under 256 KiB. |
| SKIN-ASSET-003 | spec.assets | Asset names are simple lowercase file names. | Use lowercase letters, digits, dots, dashes or underscores, e.g. logo.svg. |
| SKIN-ASSET-004 | spec.assets | Assets are inline image or font data URIs. | Embed the file as a data URI that starts with data:image/ or data:font/. |
| SKIN-ASSET-005 | spec.theme.background.image | An asset: reference names a file in spec.assets. | Add the file to spec.assets under that name, or point the image at an asset that exists. |

---

## Bundle & Digest

| Code | Field | Summary | Fix |
|------|-------|---------|-----|
| SKIN-BUNDLE-001 | (whole skin) | The whole skin is at most 1 MiB. | Make the assets smaller or remove some, since they are usually most of the size. |
| SKIN-DIGEST-001 | digest | A digest, when present, matches the skin's contents. | Download the skin again, or remove the digest line so Hive computes a new one. |

---

## Validation Checklist for Agents

Before outputting a skin, verify:

- [ ] apiVersion = "skins.hivecommons.dev/v1"
- [ ] kind = "Skin" or "SkinLayer"
- [ ] metadata.id matches `^[a-z0-9-]{1,39}/[a-z0-9-]{2,48}$`
- [ ] metadata.name non-empty
- [ ] metadata.version matches semver
- [ ] metadata.license in allowed list (if set)
- [ ] metadata.surfaces all in allowed list (if set)
- [ ] metadata.layer only on SkinLayer, in {gate, experience}
- [ ] metadata.remix_of matches `owner/name@semver` (if set)
- [ ] spec.theme.base is built-in theme name (if set)
- [ ] All tokens in spec.theme.tokens and light_tokens from allow list
- [ ] All token values non-empty, no `<>{}`
- [ ] Background follows rules (scope, opacity, attachment, URL type)
- [ ] Custom CSS ≤ 32 KiB, selector depth ≤ 4, only https/data URLs
- [ ] Feel choices all from allowed enums
- [ ] type_scale in [0.85, 1.4]
- [ ] Layout surfaces only spoke/hub/contributor
- [ ] Layout form factors only base/phone/tablet/desktop/wide/tv
- [ ] No hide of overview-section
- [ ] No hide of always-visible items
- [ ] All spans in {full, half, third}
- [ ] No duplicate in order
- [ ] All regions in {main, aside, ticker}
- [ ] Widget keys valid format, ≤ 16 per layout
- [ ] Tile IDs valid format, ≤ 12 per widget
- [ ] Widget chart in allowed kinds
- [ ] Widget range in allowed ranges
- [ ] Chart defaults keys in {series, share, gauge, distribution}
- [ ] Chart defaults values in allowed kinds
- [ ] Chart palette: --chart-N tokens, ≤ 8
- [ ] Gridlines in {none, subtle, strong}
- [ ] Curve in {linear, monotone, step}
- [ ] Assets ≤ 16, names valid, data URIs, ≤ 256 KiB each
- [ ] asset: references in background exist in assets
- [ ] Canonical JSON ≤ 1 MiB
- [ ] Digest matches canonical JSON (if present)

---

## Canonical JSON Algorithm

For digest computation:

```go
func Canonical(s *Skin) []byte {
    cp := *s
    cp.Digest = ""
    raw, _ := json.Marshal(&cp)
    // Parse to drop nulls, normalize numbers
    var v any
    json.NewDecoder(bytes.NewReader(raw)).UseNumber().Decode(&v)
    v = dropNulls(v)
    // Re-encode: sorted keys, no whitespace, no HTML escape
    var buf bytes.Buffer
    enc := json.NewEncoder(&buf)
    enc.SetEscapeHTML(false)
    enc.Encode(v)
    return bytes.TrimSuffix(buf.Bytes(), []byte("\n"))
}

func dropNulls(v any) any {
    switch t := v.(type) {
    case map[string]any:
        for k, e := range t {
            if e == nil { delete(t, k); continue }
            t[k] = dropNulls(e)
        }
    case []any:
        for i, e := range t { t[i] = dropNulls(e) }
    }
    return v
}
```

Digest = `sha256:` + hex(sha256(Canonical(skin)))