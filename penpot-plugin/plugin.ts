// Export to Hive Skin — Penpot Plugin
// Minimal, dependency-free TypeScript plugin
// Extracts design tokens from a Penpot board and generates a valid Hive skin.yaml

interface PenpotColorToken {
  name: string;
  value: string; // hex, rgb, hsl
  description?: string;
}

interface PenpotTypographyToken {
  name: string;
  fontFamily: string;
  fontWeight?: number;
  fontSize?: number;
  lineHeight?: number;
  letterSpacing?: number;
}

interface PenpotSpacingToken {
  name: string;
  value: number; // pixels
}

interface PenpotBorderRadiusToken {
  name: string;
  value: number; // pixels
}

interface PenpotShadowToken {
  name: string;
  value: string; // CSS box-shadow
}

interface SkinConfig {
  skinId: string;        // owner/name
  name: string;          // Display name
  version: string;       // semver
  baseTheme: string;     // built-in theme to extend
  license: string;       // from allowed list
}

interface HiveSkin {
  apiVersion: string;
  kind: string;
  metadata: {
    id: string;
    name: string;
    version: string;
    description?: string;
    author?: string;
    license?: string;
    tags?: string[];
    surfaces?: string[];
    requires?: { hive?: string; skin_api?: number };
    remix_of?: string;
  };
  spec: {
    theme: {
      base?: string;
      tokens: Record<string, string>;
      light_tokens?: Record<string, string>;
      fonts: { ui: string; mono: string };
      background?: {
        image: string;
        scope: string;
        position: string;
        size: string;
        opacity: number;
        attachment: string;
      };
      custom_css?: string;
    };
    feel?: {
      density?: string;
      corners?: string;
      shadows?: string;
      motion?: string;
      sound?: string;
      type_scale?: number;
    };
    layouts?: Record<string, Record<string, Layout>>;
    charts?: {
      defaults?: Record<string, string>;
      palette?: string[];
      gridlines?: string;
      curve?: string;
    };
    assets?: Record<string, string>;
  };
  digest?: string;
}

interface Layout {
  order?: string[];
  hide?: string[];
  collapse?: string[];
  only?: boolean;
  spans?: Record<string, string>;
  regions?: Record<string, string[]>;
  widgets?: Record<string, Widget>;
}

interface Widget {
  tiles?: string[];
  chart?: string;
  range?: string;
}

// Token allow list (subset — full list in skill/skin-designer/references/tokens.md)
const TOKEN_ALLOW_LIST = new Set([
  // Core surfaces
  "--surface-0", "--surface-1", "--surface-2", "--surface-3", "--surface-terminal",
  "--line-subtle", "--line-strong",
  "--text", "--text-muted", "--text-faint",
  // Brand & accent
  "--brand", "--accent",
  // Status
  "--status-ok", "--status-warn", "--status-error", "--status-info", "--status-attention",
  // ACMM
  "--acmm-level-1", "--acmm-level-2", "--acmm-level-3", "--acmm-level-4", "--acmm-level-5", "--acmm-level-6",
  // Charts
  "--chart-1", "--chart-2", "--chart-3", "--chart-4", "--chart-5", "--chart-6", "--chart-7", "--chart-8",
  "--chart-axis", "--chart-grid", "--chart-fill-opacity", "--chart-stroke-w",
  // Fonts
  "--font-ui", "--font-mono",
  // Spacing
  "--sp-0", "--sp-1", "--sp-2", "--sp-3", "--sp-4", "--sp-5", "--sp-6", "--sp-7", "--sp-8", "--sp-9",
  // Radius
  "--r", "--r-sm", "--r-lg", "--r-pill",
  // Shadows
  "--shadow-card", "--shadow-raised", "--shadow-modal",
  // Legacy aliases (accepted but mapped)
  "--amber", "--bg", "--bg-soft", "--blue", "--border", "--card-bg", "--cyan", "--fg", "--green",
  "--indigo", "--line", "--muted", "--oc-accent", "--orange", "--panel", "--panel-strong",
  "--purple", "--radius", "--radius-lg", "--radius-sm", "--red", "--surface", "--terminal-bg",
  "--terminal-cyan", "--yellow"
]);

// Main plugin entry point
penpot.plugin.onMessage("generate-skin", async (config: SkinConfig) => {
  try {
    // 1. Get current file
    const file = await penpot.file.get();

    // 2. Find design system page (by name convention)
    const pages = await penpot.pages.getAll();
    const dsPage = pages.find(p =>
      p.name.toLowerCase().includes("design") ||
      p.name.toLowerCase().includes("token") ||
      p.name.toLowerCase().includes("system")
    ) || pages[0];

    // 3. Extract tokens
    const colors = await penpot.colorTokens.getAll({ pageId: dsPage.id });
    const typography = await penpot.typographyTokens.getAll({ pageId: dsPage.id });
    const spacing = await penpot.spacingTokens.getAll({ pageId: dsPage.id });
    const borderRadius = await penpot.borderRadiusTokens.getAll({ pageId: dsPage.id });
    const shadows = await penpot.shadowTokens.getAll({ pageId: dsPage.id });

    // 4. Map to Hive skin
    const skin = mapToHiveSkin(config, colors, typography, spacing, borderRadius, shadows);

    // 5. Compute digest
    skin.digest = computeDigest(skin);

    // 6. Serialize to YAML
    const yaml = serializeToYaml(skin);

    // 7. Return for download
    penpot.ui.sendMessage("skin-generated", {
      yaml,
      filename: `${config.skinId.replace("/", "-")}.yaml`
    });
  } catch (error) {
    penpot.ui.sendMessage("error", { message: error.message });
  }
});

// Map Penpot tokens to Hive skin spec
function mapToHiveSkin(
  config: SkinConfig,
  colors: PenpotColorToken[],
  typography: PenpotTypographyToken[],
  spacing: PenpotSpacingToken[],
  borderRadius: PenpotBorderRadiusToken[],
  shadows: PenpotShadowToken[]
): HiveSkin {
  const themeTokens: Record<string, string> = {};
  const feel: HiveSkin["spec"]["feel"] = {};

  // Map colors
  for (const color of colors) {
    const hiveToken = mapColorToken(color.name, color.value);
    if (hiveToken && TOKEN_ALLOW_LIST.has(hiveToken)) {
      themeTokens[hiveToken] = color.value;
    }
  }

  // Map typography
  const uiFont = typography.find(t => t.name.toLowerCase().includes("ui") || t.name.toLowerCase().includes("heading"))?.fontFamily;
  const monoFont = typography.find(t => t.name.toLowerCase().includes("mono") || t.name.toLowerCase().includes("code"))?.fontFamily;
  if (uiFont) themeTokens["--font-ui"] = uiFont;
  if (monoFont) themeTokens["--font-mono"] = monoFont;

  // Infer feel from spacing
  const baseSpacing = spacing.find(s => s.name.toLowerCase().includes("base") || s.name === "spacing-base")?.value
    || spacing[0]?.value || 8;
  feel.density = baseSpacing <= 6 ? "compact" : baseSpacing >= 11 ? "roomy" : "cozy";

  // Infer feel from border radius
  const baseRadius = borderRadius.find(r => r.name.toLowerCase().includes("base") || r.name === "radius-base")?.value
    || borderRadius[0]?.value || 8;
  feel.corners = baseRadius <= 4 ? "sharp" : baseRadius >= 11 ? "round" : "soft";

  // Infer feel from shadows
  const hasShadows = shadows.length > 0;
  const maxBlur = hasShadows ? Math.max(...shadows.map(s => parseShadowBlur(s.value))) : 0;
  feel.shadows = !hasShadows ? "flat" : maxBlur <= 4 ? "soft" : "deep";

  // Default feel values
  feel.motion = "subtle";
  feel.sound = "default";
  feel.type_scale = 1.0;

  // Generate default layouts
  const layouts = generateDefaultLayouts();

  // Generate charts config from chart tokens
  const chartTokens = Object.keys(themeTokens).filter(k => k.startsWith("--chart-")).sort();
  const charts = {
    defaults: {
      series: "bars",
      share: "donut",
      gauge: "arc",
      distribution: "heat-strip"
    },
    palette: chartTokens.slice(0, 8),
    gridlines: "subtle",
    curve: "monotone"
  };

  return {
    apiVersion: "skins.hivecommons.dev/v1",
    kind: "Skin",
    metadata: {
      id: config.skinId,
      name: config.name,
      version: config.version,
      description: `Exported from Penpot: ${config.name}`,
      author: "Penpot Export",
      license: config.license,
      surfaces: ["spoke", "hub", "contributor"],
      requires: { hive: ">=v5.480.0", skin_api: 1 }
    },
    spec: {
      theme: {
        base: config.baseTheme,
        tokens: themeTokens,
        fonts: {
          ui: uiFont || "'IBM Plex Sans', Inter, ui-sans-serif, system-ui",
          mono: monoFont || "'IBM Plex Mono', 'SF Mono', monospace"
        },
        // Subtle background pattern using brand color
        background: {
          image: generateHoneycombSVG(themeTokens["--brand"] || "#e0a33a"),
          scope: "both",
          position: "top right",
          size: "56px 97px",
          opacity: 0.15,
          attachment: "fixed"
        },
        custom_css: generateCustomCSS(themeTokens["--brand"] || "#e0a33a")
      },
      feel,
      layouts,
      charts,
      assets: {}
    }
  };
}

// Map Penpot color token name to Hive token
function mapColorToken(name: string, value: string): string | null {
  const lower = name.toLowerCase().replace(/[^a-z0-9]/g, "-");

  // Direct mappings
  const directMap: Record<string, string> = {
    "brand": "--brand",
    "primary": "--brand",
    "accent": "--accent",
    "surface-0": "--surface-0",
    "surface-1": "--surface-1",
    "surface-2": "--surface-2",
    "surface-3": "--surface-3",
    "surface-terminal": "--surface-terminal",
    "background": "--surface-0",
    "bg": "--surface-0",
    "line-subtle": "--line-subtle",
    "line-strong": "--line-strong",
    "border-subtle": "--line-subtle",
    "border-strong": "--line-strong",
    "text": "--text",
    "text-primary": "--text",
    "text-muted": "--text-muted",
    "text-secondary": "--text-muted",
    "text-faint": "--text-faint",
    "text-tertiary": "--text-faint",
    "success": "--status-ok",
    "status-ok": "--status-ok",
    "warning": "--status-warn",
    "status-warn": "--status-warn",
    "error": "--status-error",
    "status-error": "--status-error",
    "info": "--status-info",
    "status-info": "--status-info",
    "attention": "--status-attention",
    "status-attention": "--status-attention",
    "chart-1": "--chart-1",
    "chart-2": "--chart-2",
    "chart-3": "--chart-3",
    "chart-4": "--chart-4",
    "chart-5": "--chart-5",
    "chart-6": "--chart-6",
    "chart-7": "--chart-7",
    "chart-8": "--chart-8",
  };

  if (directMap[lower]) return directMap[lower];

  // Pattern matching
  if (lower.includes("brand") || lower.includes("primary")) return "--brand";
  if (lower.includes("accent")) return "--accent";
  if (lower.includes("surface") || lower.includes("bg") || lower.includes("background")) {
    const num = lower.match(/(\d)/);
    if (num) return `--surface-${num[1]}`;
    return "--surface-0";
  }
  if (lower.includes("line") || lower.includes("border")) {
    return lower.includes("strong") || lower.includes("emphasis") ? "--line-strong" : "--line-subtle";
  }
  if (lower.includes("text")) {
    if (lower.includes("muted") || lower.includes("secondary")) return "--text-muted";
    if (lower.includes("faint") || lower.includes("tertiary")) return "--text-faint";
    return "--text";
  }
  if (lower.includes("success") || lower.includes("ok") || lower.includes("green")) return "--status-ok";
  if (lower.includes("warn") || lower.includes("warning") || lower.includes("amber") || lower.includes("yellow")) return "--status-warn";
  if (lower.includes("error") || lower.includes("danger") || lower.includes("red")) return "--status-error";
  if (lower.includes("info") || lower.includes("blue")) return "--status-info";
  if (lower.includes("attention") || lower.includes("orange")) return "--status-attention";
  if (lower.includes("chart")) {
    const num = lower.match(/(\d)/);
    if (num && parseInt(num[1]) >= 1 && parseInt(num[1]) <= 8) return `--chart-${num[1]}`;
  }

  return null;
}

// Parse shadow blur radius from CSS box-shadow
function parseShadowBlur(shadow: string): number {
  const match = shadow.match(/(\d+)px\s+(\d+)px\s+(\d+)px/);
  return match ? parseInt(match[3]) : 0;
}

// Generate honeycomb SVG pattern
function generateHoneycombSVG(brandColor: string): string {
  const hex = brandColor.replace("#", "%23");
  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='97' viewBox='0 0 56 97'%3E%3Cpath d='M28 1l27 15.5v31L28 63 1 47.5v-31zM28 34l27 15.5v31L28 96 1 80.5v-31z' fill='none' stroke='${hex}' stroke-opacity='.1'/%3E%3C/svg%3E`;
}

// Generate subtle custom CSS
function generateCustomCSS(brandColor: string): string {
  return `/* Exported from Penpot: subtle brand glow on hover */
.agent-card:hover, .repo-card:hover, .card-tile:hover {
  box-shadow: 0 0 20px color-mix(in srgb, ${brandColor} 25%, transparent), var(--shadow-raised);
  transition: box-shadow var(--duration-fast) var(--ham-move-ease);
}
*:focus-visible {
  outline-color: color-mix(in srgb, ${brandColor} 60%, var(--text));
}`;
}

// Generate default layouts for all surfaces/form factors
function generateDefaultLayouts(): HiveSkin["spec"]["layouts"] {
  const baseLayout: Layout = {
    order: ["overview-section", "repos-section", "prs-section", "issues-section", "agents-section", "workflows-section", "security-section", "insights-section"],
    hide: [],
    collapse: ["insights-section"],
    spans: {
      "overview-section": "full",
      "repos-section": "half",
      "prs-section": "half",
      "issues-section": "half",
      "agents-section": "half",
      "workflows-section": "half",
      "security-section": "full",
      "insights-section": "full"
    },
    regions: {
      main: ["overview-section", "repos-section", "prs-section", "issues-section", "agents-section", "workflows-section", "security-section"],
      aside: ["insights-section"]
    },
    widgets: {
      "overview.kpis": { tiles: ["prs-open", "issues-open", "workflows-failing"], chart: "sparkline", range: "7d" },
      "repos-section": { tiles: ["repo-health", "repo-activity"], chart: "bars", range: "30d" },
      "prs-section": { tiles: ["prs-open", "prs-merge-rate"], chart: "donut", range: "14d" }
    }
  };

  return {
    spoke: { base: baseLayout, phone: phoneLayout(baseLayout), tablet: tabletLayout(baseLayout), desktop: desktopLayout(baseLayout), wide: wideLayout(baseLayout), tv: tvLayout(baseLayout) },
    hub: { base: hubBaseLayout(), phone: phoneLayout(hubBaseLayout()), tablet: tabletLayout(hubBaseLayout()), desktop: desktopLayout(hubBaseLayout()), wide: wideLayout(hubBaseLayout()), tv: tvLayout(hubBaseLayout()) },
    contributor: { base: contributorBaseLayout(), phone: phoneLayout(contributorBaseLayout()), tablet: tabletLayout(contributorBaseLayout()), desktop: {}, wide: {}, tv: tvLayout(contributorBaseLayout()) }
  };
}

function hubBaseLayout(): Layout {
  return {
    order: ["fleet-overview-section", "clusters-section", "spokes-section", "agents-section", "workflows-section", "security-section", "insights-section"],
    hide: [],
    collapse: ["insights-section"],
    spans: {
      "fleet-overview-section": "full",
      "clusters-section": "half",
      "spokes-section": "half",
      "agents-section": "half",
      "workflows-section": "half",
      "security-section": "full",
      "insights-section": "full"
    },
    regions: {
      main: ["fleet-overview-section", "clusters-section", "spokes-section", "agents-section", "workflows-section", "security-section"],
      aside: ["insights-section"]
    },
    widgets: {
      "fleet-overview.kpis": { tiles: ["spokes-healthy", "spokes-degraded", "clusters-total"], chart: "sparkline", range: "24h" }
    }
  };
}

function contributorBaseLayout(): Layout {
  return {
    order: ["profile-section", "contributions-section", "repos-section", "prs-section", "issues-section", "reviews-section"],
    hide: [],
    spans: {
      "profile-section": "full",
      "contributions-section": "full",
      "repos-section": "half",
      "prs-section": "half",
      "issues-section": "half",
      "reviews-section": "half"
    },
    regions: {
      main: ["profile-section", "contributions-section", "repos-section", "prs-section", "issues-section", "reviews-section"]
    },
    widgets: {
      "profile.kpis": { tiles: ["prs-merged", "issues-closed", "reviews-given"], chart: "sparkline", range: "30d" }
    }
  };
}

function phoneLayout(base: Layout): Layout {
  return {
    ...base,
    order: base.order.slice(0, 4),
    hide: [...(base.hide || []), "insights-section", "security-section"],
    spans: Object.fromEntries(Object.entries(base.spans || {}).map(([k]) => [k, "full"])),
    regions: { main: base.order.slice(0, 4) }
  };
}

function tabletLayout(base: Layout): Layout {
  return {
    ...base,
    spans: { ...base.spans, "repos-section": "half", "prs-section": "half", "issues-section": "half" },
    regions: { main: base.order, aside: ["security-section", "insights-section"] }
  };
}

function desktopLayout(base: Layout): Layout {
  return {
    ...base,
    regions: { main: base.order.slice(0, 5), aside: base.order.slice(5) }
  };
}

function wideLayout(base: Layout): Layout {
  return {
    ...base,
    spans: { ...base.spans, "repos-section": "third", "prs-section": "third", "issues-section": "third" },
    regions: { main: base.order.slice(0, 4), aside: base.order.slice(4) }
  };
}

function tvLayout(base: Layout): Layout {
  return {
    ...base,
    only: true,
    order: base.order,
    spans: { ...base.spans, "overview-section": "full", "fleet-overview-section": "full", "profile-section": "full" },
    regions: { main: base.order.slice(0, 6), aside: ["security-section"], ticker: ["dash-notices"] }
  };
}

// Canonical JSON + SHA-256 digest (matches hive skin package)
function computeDigest(skin: HiveSkin): string {
  // Remove digest field
  const { digest, ...skinWithoutDigest } = skin;

  // Canonicalize: sort keys, no whitespace, no nulls
  const canonical = canonicalize(skinWithoutDigest);

  // SHA-256
  const hash = sha256(canonical);
  return "sha256:" + hash;
}

function canonicalize(obj: any): string {
  // Drop nulls, sort keys
  const clean = dropNulls(obj);
  return JSON.stringify(clean, Object.keys(clean).sort());
}

function dropNulls(obj: any): any {
  if (obj === null || obj === undefined) return undefined;
  if (Array.isArray(obj)) {
    return obj.map(dropNulls).filter(v => v !== undefined);
  }
  if (typeof obj === "object") {
    const result: any = {};
    for (const [key, value] of Object.entries(obj)) {
      const cleaned = dropNulls(value);
      if (cleaned !== undefined) result[key] = cleaned;
    }
    return result;
  }
  return obj;
}

// Simplified SHA-256 (in real plugin, use Web Crypto API)
async function sha256(str: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(str);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
}

// Serialize to YAML (minimal implementation)
function serializeToYaml(skin: HiveSkin): string {
  const lines: string[] = [];

  function write(obj: any, indent = 0) {
    const prefix = "  ".repeat(indent);
    if (obj === null || obj === undefined) return;
    if (Array.isArray(obj)) {
      for (const item of obj) {
        lines.push(`${prefix}- ${typeof item === "object" ? "" : item}`);
        if (typeof item === "object") write(item, indent + 1);
      }
    } else if (typeof obj === "object") {
      for (const [key, value] of Object.entries(obj)) {
        if (value === null || value === undefined) continue;
        if (typeof value === "object" && !Array.isArray(value)) {
          lines.push(`${prefix}${key}:`);
          write(value, indent + 1);
        } else if (Array.isArray(value)) {
          lines.push(`${prefix}${key}:`);
          write(value, indent + 1);
        } else {
          const str = String(value);
          // Quote strings with special chars
          const needsQuotes = /[:#\[\]{},&*!|>'"%@`]/.test(str) || str.includes("\n");
          lines.push(`${prefix}${key}: ${needsQuotes ? '"' + str.replace(/"/g, '\\"') + '"' : str}`);
        }
      }
    }
  }

  write(skin);
  return lines.join("\n");
}

// Listen for UI messages
penpot.ui.onMessage("get-tokens", async () => {
  const file = await penpot.file.get();
  const pages = await penpot.pages.getAll();
  const dsPage = pages.find(p => p.name.toLowerCase().includes("design")) || pages[0];

  const colors = await penpot.colorTokens.getAll({ pageId: dsPage.id });
  const typography = await penpot.typographyTokens.getAll({ pageId: dsPage.id });
  const spacing = await penpot.spacingTokens.getAll({ pageId: dsPage.id });
  const borderRadius = await penpot.borderRadiusTokens.getAll({ pageId: dsPage.id });
  const shadows = await penpot.shadowTokens.getAll({ pageId: dsPage.id });

  penpot.ui.sendMessage("tokens", { colors, typography, spacing, borderRadius, shadows });
});