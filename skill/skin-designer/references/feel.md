# Feel Reference

**Source:** `github.com/hivecommons/hive/pkg/dashboard/skin` — `skin.go`, `validate.go`

The `spec.feel` block controls global spacing, radius, shadow, motion, sound, and type scale tokens. Each setting maps to a set of CSS custom properties that the theme engine expands.

---

## Feel Fields

```yaml
feel:
  density: "cozy"      # compact | cozy | roomy
  corners: "soft"      # sharp | soft | round
  shadows: "soft"      # flat | soft | deep
  motion: "subtle"     # none | subtle | full
  sound: "default"     # off | default
  type_scale: 1.0      # 0.85 – 1.4
```

All fields are optional. Omitted fields inherit from the base theme.

---

## Density

Controls the spacing scale (`--sp-0` through `--sp-9`).

| Value | Effect | Use Case |
|-------|--------|----------|
| `compact` | Tighter spacing (0.75×) | Dense dashboards, power users |
| `cozy` | Base spacing (1.0×) | Default, balanced |
| `roomy` | Looser spacing (1.25×) | Accessibility, readability |

**Token mapping (approximate):**
- `compact`: `--sp-1`=3px, `--sp-2`=6px, `--sp-3`=9px, `--sp-4`=12px...
- `cozy`: `--sp-1`=4px, `--sp-2`=8px, `--sp-3`=12px, `--sp-4`=16px...
- `roomy`: `--sp-1`=5px, `--sp-2`=10px, `--sp-3`=15px, `--sp-4`=20px...

---

## Corners

Controls border radius tokens (`--r`, `--r-sm`, `--r-lg`, `--r-pill`).

| Value | Effect | Tokens |
|-------|--------|--------|
| `sharp` | 0 radius | `--r`=0, `--r-sm`=0, `--r-lg`=0, `--r-pill`=0 |
| `soft` | Moderate (default) | `--r`=8px, `--r-sm`=4px, `--r-lg`=12px, `--r-pill`=9999px |
| `round` | Fully rounded | `--r`=16px, `--r-sm`=8px, `--r-lg`=24px, `--r-pill`=9999px |

---

## Shadows

Controls elevation shadows (`--shadow-card`, `--shadow-raised`, `--shadow-modal`).

| Value | Effect | Use Case |
|-------|--------|----------|
| `flat` | No shadows (flat design) | Minimal, print-like |
| `soft` | Subtle shadows (default) | Balanced depth |
| `deep` | Pronounced shadows | Material-like, high contrast |

**Token mapping (approximate):**
- `flat`: all shadows = `none`
- `soft`: `--shadow-card`=0 1px 2px, `--shadow-raised`=0 4px 16px, `--shadow-modal`=0 20px 60px
- `deep`: `--shadow-card`=0 2px 8px, `--shadow-raised`=0 8px 32px, `--shadow-modal`=0 32px 80px

---

## Motion

Controls animation durations and easing.

| Value | Effect | Use Case |
|-------|--------|----------|
| `none` | No animations (instant) | Reduced motion, accessibility |
| `subtle` | Fast, minimal animations (default) | Balanced |
| `full` | Full animation suite | Delightful, expressive |

**Affected tokens:**
- `--ham-move-ms`, `--ham-move-enter-ms`, `--ham-move-exit-ms`
- `--ham-move-flash-ms`, `--ham-move-flash-gap-ms`
- `--ham-tool-fade-ms`
- `--duration-fast`, `--duration-status-pulse`
- Transition durations on interactive elements

---

## Sound

Controls UI sounds (notifications, alerts).

| Value | Effect |
|-------|--------|
| `off` | No sounds |
| `default` | Standard Hive sounds |

---

## Type Scale

Global font size multiplier. Clamped to **[0.85, 1.4]**.

| Value | Effect |
|-------|--------|
| `0.85` | Smaller text (compact) |
| `1.0` | Base size (default) |
| `1.1` | Slightly larger |
| `1.2` | Larger (accessibility) |
| `1.4` | Maximum allowed |

**Applies to:** `--fs-xs` through `--fs-3xl` (all font size tokens)

---

## Complete Feel Example

```yaml
spec:
  feel:
    density: "cozy"
    corners: "soft"
    shadows: "soft"
    motion: "subtle"
    sound: "default"
    type_scale: 1.05
```

---

## Design Guidance

### Cohesive Combinations

| Style | Density | Corners | Shadows | Motion | Type Scale |
|-------|---------|---------|---------|--------|------------|
| **Minimal** | compact | sharp | flat | none | 0.9 |
| **Default** | cozy | soft | soft | subtle | 1.0 |
| **Airy** | roomy | round | deep | full | 1.1 |
| **Accessible** | roomy | soft | soft | none | 1.2 |
| **Playful** | cozy | round | soft | full | 1.05 |

### Pairing with Theme

- **Dark themes**: `soft` corners + `soft` shadows works well
- **High contrast**: `sharp` corners + `flat` shadows + `compact` density
- **Brand-forward**: Use `type_scale` to make brand text prominent

### Accessibility Notes

- `motion: none` respects `prefers-reduced-motion`
- `type_scale ≥ 1.1` helps low-vision users
- `density: roomy` improves touch targets
- `shadows: flat` can reduce visual noise for cognitive accessibility

---

## Validation

| Code | Field | Rule |
|------|-------|------|
| SKIN-FEEL-001 | spec.feel.* | Each field must be from its allowed enum |
| SKIN-FEEL-002 | spec.feel.type_scale | Must be 0.85 ≤ value ≤ 1.4 |

---

## Implementation Note

The feel settings are applied by the theme engine at runtime. They generate CSS custom properties that override the base theme's spacing, radius, shadow, and motion tokens. The skin document only declares the feel choices; the expansion happens in the frontend.