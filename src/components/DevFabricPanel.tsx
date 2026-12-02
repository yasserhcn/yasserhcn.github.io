import { useEffect, useState } from 'react';
import {
  getFabricConfig,
  resetFabricConfig,
  serializeFabricConfig,
  updateFabricConfig,
  type FabricConfig,
} from '../config/fabric';

type NumericConfigKey = {
  [K in keyof FabricConfig]: FabricConfig[K] extends number ? K : never;
}[keyof FabricConfig];

interface Slider {
  key: NumericConfigKey;
  label: string;
  min: number;
  max: number;
  step: number;
}

const sliders: Slider[] = [
  { key: 'cellSize', label: 'cell size', min: 24, max: 96, step: 1 },
  { key: 'minorOpacity', label: 'minor opacity', min: 0.02, max: 0.12, step: 0.005 },
  { key: 'majorInterval', label: 'major interval', min: 0, max: 10, step: 1 },
  { key: 'majorOpacity', label: 'major opacity', min: 0.04, max: 0.16, step: 0.005 },
  { key: 'lineWidth', label: 'line width', min: 0.5, max: 2, step: 0.1 },
  { key: 'grain', label: 'grain', min: 0, max: 0.05, step: 0.002 },
  { key: 'vignette', label: 'vignette', min: 0, max: 1, step: 0.05 },
  { key: 'pointerRadius', label: 'pointer radius', min: 80, max: 400, step: 10 },
  { key: 'pointerStrength', label: 'pointer strength', min: 0, max: 60, step: 1 },
  { key: 'pointerFalloff', label: 'pointer falloff', min: 1, max: 4, step: 0.1 },
  { key: 'pointerEase', label: 'pointer ease', min: 0.02, max: 0.2, step: 0.01 },
  { key: 'scrollParallax', label: 'scroll parallax', min: 0, max: 12, step: 1 },
  { key: 'dimpleDepth', label: 'dimple depth', min: 0, max: 12, step: 1 },
  { key: 'dimpleSoftness', label: 'dimple softness', min: 8, max: 64, step: 4 },
  { key: 'contactShadow', label: 'contact shadow', min: 0, max: 0.5, step: 0.05 },
  { key: 'starCount', label: 'star count', min: 0, max: 200, step: 10 },
  { key: 'starOpacity', label: 'star opacity', min: 0, max: 0.8, step: 0.05 },
  { key: 'starParallax', label: 'star parallax', min: 0, max: 20, step: 1 },
];

export function DevFabricPanel({ onClose }: { onClose: () => void }) {
  const [config, setConfig] = useState<FabricConfig>(getFabricConfig);
  const [copied, setCopied] = useState(false);

  const update = (patch: Partial<FabricConfig>) => {
    setConfig(updateFabricConfig(patch));
  };

  const copyConfig = async () => {
    try {
      await navigator.clipboard.writeText(serializeFabricConfig());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <aside
      className="fixed bottom-4 left-4 z-[60] max-h-[78vh] w-[288px] overflow-auto border border-line bg-[#0d0f12] p-3 font-mono text-[10px] text-muted"
      aria-label="Fabric tuning panel"
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[11px] uppercase tracking-[0.12em] text-ink">Fabric / dev</span>
        <button
          type="button"
          onClick={onClose}
          className="px-1 text-faint transition-colors hover:text-ink"
          aria-label="Close fabric panel"
        >
          ×
        </button>
      </div>

      <div className="space-y-2.5">
        {sliders.map((slider) => (
          <label key={slider.key} className="block">
            <span className="mb-1 flex items-baseline justify-between gap-3">
              <span>{slider.label}</span>
              <span className="text-ink">{config[slider.key]}</span>
            </span>
            <input
              type="range"
              min={slider.min}
              max={slider.max}
              step={slider.step}
              value={config[slider.key]}
              onChange={(event) => update({ [slider.key]: Number(event.target.value) })}
              className="h-1 w-full accent-accent"
            />
          </label>
        ))}
      </div>

      <div className="mt-4 space-y-2 border-t border-line pt-3">
        <label className="flex items-center justify-between gap-3">
          <span>card dimple</span>
          <input
            type="checkbox"
            checked={config.dimpleEnabled}
            onChange={(event) => update({ dimpleEnabled: event.target.checked })}
            className="accent-accent"
          />
        </label>
        <label className="flex items-center justify-between gap-3">
          <span>stars</span>
          <input
            type="checkbox"
            checked={config.starsEnabled}
            onChange={(event) => update({ starsEnabled: event.target.checked })}
            className="accent-accent"
          />
        </label>
        <div className="flex items-center justify-between gap-3 text-faint">
          <span>motion motes</span>
          <span className="text-[9px] uppercase tracking-wider">reserved</span>
        </div>
        <div className="flex items-center justify-between gap-3 text-faint">
          <span>section ripple</span>
          <span className="text-[9px] uppercase tracking-wider">reserved</span>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-3">
        <button
          type="button"
          onClick={copyConfig}
          className="border border-line px-2 py-1 text-ink transition-colors hover:border-accent hover:text-accent"
        >
          {copied ? 'copied' : 'copy config'}
        </button>
        <button
          type="button"
          onClick={() => setConfig(resetFabricConfig())}
          className="border border-line px-2 py-1 transition-colors hover:border-muted hover:text-ink"
        >
          reset
        </button>
      </div>
    </aside>
  );
}

export function DevFabricPanelGate() {
  const enabled = import.meta.env.DEV;
  const [open, setOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).has('tune');
  });

  useEffect(() => {
    if (!enabled) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === 'g') {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [enabled]);

  if (!enabled || !open) return null;

  return <DevFabricPanel onClose={() => setOpen(false)} />;
}
