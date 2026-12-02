import type { Capability } from '../../content/types';
import { ProvenanceMarks } from './ProvenanceMarks';

export function CrossCuttingBand({ items }: { items: Capability[] }) {
  if (items.length === 0) return null;

  return (
    <div
      className="mt-10 border-t border-dashed border-line pt-5"
      role="group"
      aria-labelledby="cross-cutting-title"
    >
      <div className="flex flex-col gap-5 md:flex-row md:items-start">
        <div className="shrink-0 md:w-52">
          <h3
            id="cross-cutting-title"
            className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent"
          >
            Cross-cutting
          </h3>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.08em] text-faint">
            Applies across all fields
          </p>
        </div>

        <ul className="flex flex-1 flex-wrap gap-x-8 gap-y-3">
          {items.map((capability) => (
            <li key={capability.name} className="flex items-center gap-3">
              <span className="text-[13px] text-ink">{capability.name}</span>
              <ProvenanceMarks capability={capability} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
