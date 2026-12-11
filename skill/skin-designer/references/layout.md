# Layout Reference

**Source:** `github.com/hivecommons/hive/pkg/dashboard/skin` — `skin.go`, `validate.go`

---

## Surfaces

| Surface | Description |
|---------|-------------|
| `spoke` | Spoke dashboard (repo/agent/workflow view) |
| `hub` | Hub dashboard (fleet/overview view) |
| `contributor` | Contributor/profile view |

Only these three surfaces may have layouts in `spec.layouts`.

---

## Form Factors

| Form Factor | Description | Typical Width |
|-------------|-------------|---------------|
| `base` | Default, applies everywhere unless overridden | — |
| `phone` | Mobile phones | ≤ 640px |
| `tablet` | Tablets | 641–1024px |
| `desktop` | Desktop browsers | 1025–1440px |
| `wide` | Wide desktop / ultrawide | 1441–1920px |
| `tv` | TV / large displays | > 1920px |

Each surface maps form factors to layouts. `base` is always present; others refine it.

---

## Layout Fields

```yaml
layout:
  order: []string        # Section IDs in display order (first = top)
  hide: []string         # Section IDs to hide
  collapse: []string     # Section IDs to start collapsed
  only: boolean          # If true, show ONLY sections in order
  spans: map[string]string  # section-id → full|half|third
  regions: map[string][]string  # region → [section-ids]
  widgets: map[string]Widget    # section-or-slot → widget config
```

### Order
- Array of section IDs
- First item renders at top
- Sections not listed keep template order (unless `only: true`)
- No duplicates allowed (SKIN-LAYOUT-006)

### Hide
- Sections to completely hide
- **Denylist (never allowed):** `overview-section`
- **Always-visible (never allowed):**
  - `dash-notices`
  - `system-alerts-banner`
  - `gh-auth-banner`
  - `gh-app-install-banner`
  - `writeback-banners`
  - `repos-needs-human`
  - `spoke-upgrade-btn`
  - `oc-navbar-upgrade`
  - `oc-help-menu`
- Use `collapse` instead for overview-section

### Collapse
- Sections that start collapsed (user can expand)
- No restrictions

### Only
- If `true`, **only** sections in `order` are shown
- All other sections hidden regardless of template
- Use with caution

### Spans
- Map: section ID → `full` | `half` | `third`
- Controls width in grid layout
- `full` = full row width
- `half` = half row (two per row)
- `third` = one-third row (three per row)

### Regions
- Map: region name → array of section IDs
- Regions: `main` (primary), `aside` (sidebar), `ticker` (narrow)
- Sections assigned to regions render in that column
- Order within region follows `order` array

### Widgets
- Map: widget key → Widget config
- Widget key: section ID (e.g. `overview-section`) or `section.slot` (e.g. `overview.kpis`)
- Max 16 widgets per layout (SKIN-WIDGET-001)

```yaml
widgets:
  "overview.kpis":
    tiles: ["prs-open", "issues-open", "workflows-failing"]
    chart: "sparkline"
    range: "7d"
  "repos-section":
    tiles: ["repo-health", "repo-activity"]
    chart: "bars"
    range: "30d"
```

---

## Common Section IDs

### Spoke Dashboard
| Section ID | Description |
|------------|-------------|
| `overview-section` | Repo/agent overview (KPIs, status) — **cannot hide** |
| `repos-section` | Repository list |
| `prs-section` | Pull requests |
| `issues-section` | Issues |
| `agents-section` | Hive agents |
| `workflows-section` | Workflow runs |
| `security-section` | Security alerts |
| `insights-section` | Insights/charts |
| `settings-section` | Settings |

### Hub Dashboard
| Section ID | Description |
|------------|-------------|
| `fleet-overview-section` | Fleet-level overview |
| `clusters-section` | Cluster list |
| `spokes-section` | Spoke list |
| `agents-section` | Fleet agents |
| `workflows-section` | Fleet workflows |
| `security-section` | Fleet security |
| `insights-section` | Fleet insights |
| `settings-section` | Hub settings |

### Contributor Dashboard
| Section ID | Description |
|------------|-------------|
| `profile-section` | Contributor profile |
| `contributions-section` | Contribution history |
| `repos-section` | Repositories |
| `prs-section` | Pull requests |
| `issues-section` | Issues |
| `reviews-section` | Code reviews |
| `settings-section` | Contributor settings |

---

## Widget Slots

Some sections have named slots for widgets:

| Section | Slots |
|---------|-------|
| `overview-section` | `kpis`, `activity`, `health` |
| `repos-section` | `list`, `health`, `activity` |
| `prs-section` | `list`, `stats`, `aging` |
| `issues-section` | `list`, `stats`, `labels` |
| `agents-section` | `list`, `runs`, `health` |
| `workflows-section` | `list`, `duration`, `success-rate` |
| `security-section` | `alerts`, `scores`, `trends` |
| `insights-section` | `charts`, `metrics`, `trends` |

Widget key format: `section.slot` (e.g., `overview.kpis`)

---

## Widget Configuration

```yaml
Widget:
  tiles: []string    # Tile IDs to show (max 12)
  chart: string      # Chart kind (optional)
  range: string      # Time range (optional)
```

### Tile IDs
- Format: `^[a-z0-9][a-z0-9-]{0,39}$`
- Examples: `prs-open`, `issues-open`, `workflows-failing`, `repo-health`, `security-score`
- Specific tiles depend on the section/widget

### Chart Kinds
| Kind | Description |
|------|-------------|
| `sparkline` | Mini inline trend line |
| `bars` | Bar chart |
| `line` | Line chart |
| `donut` | Donut/pie chart |
| `table` | Data table |
| `heat-strip` | Heatmap strip |
| `arc` | Arc/progress gauge |

### Time Ranges
| Range | Description |
|-------|-------------|
| `24h` | Last 24 hours |
| `7d` | Last 7 days |
| `14d` | Last 14 days |
| `30d` | Last 30 days |

---

## Responsive Layout Patterns

### Phone (≤ 640px)
```yaml
phone:
  order: ["overview-section", "repos-section"]
  hide: ["insights-section", "security-section"]
  spans:
    overview-section: "full"
    repos-section: "full"
  regions:
    main: ["overview-section", "repos-section"]
  widgets:
    "overview.kpis":
      tiles: ["prs-open", "issues-open"]
      chart: "sparkline"
      range: "7d"
```

### Tablet (641–1024px)
```yaml
tablet:
  order: ["overview-section", "repos-section", "prs-section"]
  spans:
    overview-section: "full"
    repos-section: "half"
    prs-section: "half"
  regions:
    main: ["overview-section", "repos-section", "prs-section"]
```

### Desktop (1025–1440px)
```yaml
desktop:
  order: ["overview-section", "repos-section", "prs-section", "issues-section"]
  spans:
    overview-section: "full"
    repos-section: "half"
    prs-section: "half"
    issues-section: "full"
  regions:
    main: ["overview-section", "repos-section", "prs-section"]
    aside: ["issues-section", "insights-section"]
```

### Wide (1441–1920px)
```yaml
wide:
  order: ["overview-section", "repos-section", "prs-section", "issues-section", "agents-section"]
  spans:
    overview-section: "full"
    repos-section: "third"
    prs-section: "third"
    issues-section: "third"
    agents-section: "full"
  regions:
    main: ["overview-section", "repos-section", "prs-section", "issues-section"]
    aside: ["agents-section", "security-section"]
```

### TV (> 1920px)
```yaml
tv:
  only: true
  order: ["overview-section", "repos-section", "prs-section", "issues-section", "agents-section", "workflows-section", "security-section", "insights-section"]
  spans:
    overview-section: "full"
    repos-section: "third"
    prs-section: "third"
    issues-section: "third"
    agents-section: "half"
    workflows-section: "half"
    security-section: "half"
    insights-section: "half"
  regions:
    main: ["overview-section", "repos-section", "prs-section", "issues-section"]
    aside: ["agents-section", "workflows-section", "security-section", "insights-section"]
    ticker: ["dash-notices"]
```

---

## Merge Behavior

Form factor layouts **merge** with `base`:
- `order`: form factor replaces base (not merged)
- `hide`: form factor adds to base
- `collapse`: form factor adds to base
- `only`: form factor overrides base
- `spans`: form factor overrides base per key
- `regions`: form factor overrides base per key
- `widgets`: form factor overrides base per key

Design `base` as the canonical layout; use form factors for targeted adjustments.