# Charts Reference

**Source:** `github.com/hivecommons/hive/pkg/dashboard/skin` — `skin.go`, `validate.go`

---

## Chart Kinds

| Kind | Description | Best For |
|------|-------------|----------|
| `sparkline` | Mini inline trend, no axes | KPI trends, overview widgets |
| `bars` | Vertical bar chart | Comparisons, distributions |
| `line` | Line chart with axes | Time series, trends |
| `donut` | Donut/pie chart | Proportions, shares |
| `table` | Data table | Detailed listings |
| `heat-strip` | Horizontal heatmap | Density, activity over time |
| `arc` | Arc/gauge | Progress, single metric |

---

## Chart Slots (for `spec.charts.defaults`)

| Slot | Description | Default Kind |
|------|-------------|--------------|
| `series` | Time series data | `bars` |
| `share` | Proportional breakdown | `donut` |
| `gauge` | Single value progress | `arc` |
| `distribution` | Distribution/histogram | `heat-strip` |

Each slot maps to a chart kind. The dashboard uses the slot to pick the right visualization for the data.

```yaml
charts:
  defaults:
    series: "bars"
    share: "donut"
    gauge: "arc"
    distribution: "heat-strip"
```

---

## Chart Palette

`spec.charts.palette` defines the categorical color palette for charts.

- Array of `--chart-N` tokens (from token allow list)
- Maximum 8 entries (SKIN-CHART-002)
- Order matters: first token = first series, etc.

```yaml
charts:
  palette:
    - "--chart-1"
    - "--chart-2"
    - "--chart-3"
    - "--chart-4"
    - "--chart-5"
    - "--chart-6"
    - "--chart-7"
    - "--chart-8"
```

### Chart Token Requirements

Each `--chart-N` token must:
- Be in the token allow list (see `tokens.md`)
- Have a valid color value (hex, rgb, hsl, var())
- Be defined in `spec.theme.tokens` or inherited from base theme

### Palette Design Tips

1. **Contrast**: Adjacent colors should be distinguishable
2. **Color blindness**: Avoid red/green pairs; use blue/orange, purple/teal
3. **Semantic meaning**: Consider using status colors for semantic charts
   - `--status-ok` for positive
   - `--status-warn` for caution
   - `--status-error` for negative
4. **Brand alignment**: Use `--brand` / `--accent` as `--chart-1`

---

## Gridlines

`spec.charts.gridlines`: `"none" | "subtle" | "strong"`

| Value | Description |
|-------|-------------|
| `none` | No gridlines |
| `subtle` | Light gridlines (uses `--chart-grid`) |
| `strong` | Prominent gridlines |

---

## Curve

`spec.charts.curve`: `"linear" | "monotone" | "step"`

| Value | Description |
|-------|-------------|
| `linear` | Straight lines between points |
| `monotone` | Smooth curves (monotone cubic) |
| `step` | Step function (horizontal then vertical) |

---

## Widget Chart Configuration

Individual widgets can override chart kind and range:

```yaml
widgets:
  "overview.kpis":
    tiles: ["prs-open", "issues-open"]
    chart: "sparkline"    # Overrides defaults.series
    range: "7d"           # Time range for data
  "insights.charts":
    tiles: ["velocity", "cycle-time"]
    chart: "line"
    range: "30d"
```

### Widget Chart Kinds
Same as chart kinds above.

### Widget Ranges
| Range | Description |
|-------|-------------|
| `24h` | Last 24 hours |
| `7d` | Last 7 days |
| `14d` | Last 14 days |
| `30d` | Last 30 days |

---

## Complete Charts Spec Example

```yaml
spec:
  theme:
    tokens:
      # Define chart colors in theme
      --chart-1: "#ff6b6b"   # Red
      --chart-2: "#4ecdc4"   # Teal
      --chart-3: "#ffe66d"   # Yellow
      --chart-4: "#a8e6cf"   # Green
      --chart-5: "#ff8b94"   # Pink
      --chart-6: "#c0a6f0"   # Purple
      --chart-7: "#7bd8cd"   # Cyan
      --chart-8: "#ff9f1c"   # Orange
      --chart-axis: "#3b2865"
      --chart-grid: "#263545"
      --chart-fill-opacity: "0.15"
      --chart-stroke-w: "2px"
  charts:
    defaults:
      series: "bars"
      share: "donut"
      gauge: "arc"
      distribution: "heat-strip"
    palette:
      - "--chart-1"
      - "--chart-2"
      - "--chart-3"
      - "--chart-4"
      - "--chart-5"
      - "--chart-6"
      - "--chart-7"
      - "--chart-8"
    gridlines: "subtle"
    curve: "monotone"
```

---

## Validation Rules

| Code | Rule |
|------|------|
| SKIN-CHART-001 | `defaults` keys must be from {series, share, gauge, distribution}; values from chart kinds |
| SKIN-CHART-001 | `gridlines` from {none, subtle, strong} |
| SKIN-CHART-001 | `curve` from {linear, monotone, step} |
| SKIN-CHART-002 | `palette` entries must be `--chart-N` tokens; max 8 |

---

## Chart Token Allow List

From `tokens.md`:
- `--chart-1` through `--chart-8`
- `--chart-axis`
- `--chart-fill-opacity`
- `--chart-grid`
- `--chart-stroke-w`

All must be defined in `spec.theme.tokens` (or inherited from base theme).