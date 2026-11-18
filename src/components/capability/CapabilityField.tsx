import type { Capability, CapabilityFieldId } from '../../content/types';
import { ProvenanceMarks } from './ProvenanceMarks';

interface CapabilityFieldProps {
  field: CapabilityFieldId;
  label: string;
  items: Capability[];
}

export function CapabilityField({ field, label, items }: CapabilityFieldProps) {
  return (
    <div className="flex h-full flex-col">
      <div className="cap-panel flex-1">
        <ul aria-label={`${label} capabilities`} className="px-4 py-1">
          {items.map((capability) => (
            <li
              key={`${field}-${capability.name}`}
              className="flex items-center justify-between gap-4 border-t border-line/60 py-2.5 first:border-t-0"
            >
              <span className="text-[13px] leading-snug text-ink">{capability.name}</span>
              <ProvenanceMarks capability={capability} />
            </li>
          ))}
        </ul>
      </div>

      <div className="cap-stem hidden md:block" aria-hidden="true" />
      <div className="cap-bus hidden md:block" aria-hidden="true" />

      <p className="mt-3 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
        {label}
      </p>
    </div>
  );
}
