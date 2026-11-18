import { theme } from './theme';

export interface FabricConfig {
  cellSize: number;
  minorOpacity: number;
  majorInterval: number;
  majorOpacity: number;
  lineWidth: number;
  grain: number;
  vignette: number;
  pointerRadius: number;
  pointerStrength: number;
  pointerFalloff: number;
  pointerEase: number;
  scrollParallax: number;
  dimpleEnabled: boolean;
  dimpleDepth: number;
  dimpleSoftness: number;
  contactShadow: number;
  starsEnabled: boolean;
  starCount: number;
  starOpacity: number;
  starParallax: number;
}

export const defaultFabricConfig: FabricConfig = {
  cellSize: 48,
  minorOpacity: 0.05,
  majorInterval: 5,
  majorOpacity: 0.09,
  lineWidth: 1,
  grain: 0.02,
  vignette: 0.5,
  pointerRadius: 180,
  pointerStrength: 16,
  pointerFalloff: 2,
  pointerEase: 0.08,
  scrollParallax: 4,
  dimpleEnabled: true,
  dimpleDepth: 4,
  dimpleSoftness: 24,
  contactShadow: 0.25,
  starsEnabled: true,
  starCount: 60,
  starOpacity: 0.35,
  starParallax: 6,
};

const STORAGE_KEY = 'fabric-config-v1';

function loadConfig(): FabricConfig {
  if (typeof window === 'undefined') return { ...defaultFabricConfig };

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultFabricConfig };

    const parsed = JSON.parse(raw) as Partial<FabricConfig>;
    const next: FabricConfig = { ...defaultFabricConfig };
    const writable = next as unknown as Record<string, unknown>;

    for (const key of Object.keys(defaultFabricConfig) as Array<keyof FabricConfig>) {
      const value = parsed[key];
      if (typeof value === typeof defaultFabricConfig[key]) {
        writable[key] = value;
      }
    }

    return next;
  } catch {
    return { ...defaultFabricConfig };
  }
}

let activeConfig: FabricConfig = loadConfig();

export function getFabricConfig(): FabricConfig {
  return activeConfig;
}

export function updateFabricConfig(patch: Partial<FabricConfig>): FabricConfig {
  activeConfig = { ...activeConfig, ...patch };

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(activeConfig));
  } catch {
    // Storage may be unavailable in private browsing. The live config still applies.
  }

  return activeConfig;
}

export function resetFabricConfig(): FabricConfig {
  activeConfig = { ...defaultFabricConfig };

  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore unavailable storage.
  }

  return activeConfig;
}

export function serializeFabricConfig(): string {
  return JSON.stringify(
    {
      ...activeConfig,
      background: theme.background,
      lineColor: theme.line,
    },
    null,
    2,
  );
}

/**
 * Reserved extension points for post-v1 experiments. No renderer is attached in
 * this version; keep both flags off. A motes or section-ripple pass can read
 * these flags later without changing the public configuration surface.
 */
export const reservedMotionLayers = {
  motes: false,
  sectionRipple: false,
} as const;
