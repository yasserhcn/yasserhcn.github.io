import type { Capability } from '../../content/types';

export function ProvenanceMarks({ capability }: { capability: Capability }) {
  const marks = [
    { letter: 'F', active: capability.formal, label: 'formal education' },
    { letter: 'A', active: capability.applied, label: 'applied work' },
    { letter: 'C', active: capability.conceptual, label: 'conceptual knowledge' },
  ];
  const activeLabels = marks.filter((mark) => mark.active).map((mark) => mark.label);

  return (
    <span className="inline-flex shrink-0 items-center gap-1">
      <span className="sr-only">
        Provenance: {activeLabels.length > 0 ? activeLabels.join(', ') : 'none recorded'}.
      </span>
      {marks.map((mark) => (
        <span
          key={mark.letter}
          className="mark"
          data-on={mark.active}
          aria-hidden="true"
          title={mark.label}
        >
          {mark.letter}
        </span>
      ))}
    </span>
  );
}
