import type { Capability, CapabilityFieldId } from './types';

export const capabilityFields: ReadonlyArray<{ id: CapabilityFieldId; label: string }> = [
  { id: 'aerospace', label: 'AEROSPACE' },
  { id: 'software', label: 'SOFTWARE' },
  { id: 'ai-ml', label: 'AI / ML' },
];

/**
 * Placeholder capability inventory. Replace names and adjust the three
 * provenance flags: formal, applied, conceptual. A capability may carry more
 * than one mark. Each item is placed in its primary field; cross-cutting items
 * render in the band beneath the fields.
 */
export const capabilities: Capability[] = [
  // Aerospace
  { field: 'aerospace', name: 'Orbital mechanics', formal: true, applied: false, conceptual: true, crossCutting: false },
  { field: 'aerospace', name: 'Flight dynamics', formal: false, applied: false, conceptual: true, crossCutting: false },
  { field: 'aerospace', name: 'RTOS', formal: true, applied: true, conceptual: false, crossCutting: false },
  { field: 'aerospace', name: 'Embedded systems', formal: true, applied: true, conceptual: false, crossCutting: false },
  { field: 'aerospace', name: 'Systems engineering', formal: false, applied: true, conceptual: true, crossCutting: false },

  // Software
  { field: 'software', name: 'CI / CD', applied: true, formal: false, conceptual: false, crossCutting: false },
  { field: 'software', name: 'Containers', applied: true, formal: false, conceptual: false, crossCutting: false },
  { field: 'software', name: 'Software architecture', formal: true, applied: true, conceptual: false, crossCutting: false },
  { field: 'software', name: 'Distributed systems', applied: false, formal: false, conceptual: true, crossCutting: false },
  { field: 'software', name: 'Testing', applied: true, formal: false, conceptual: false, crossCutting: false },

  // AI / ML
  { field: 'ai-ml', name: 'Deep learning', formal: true, applied: true, conceptual: false, crossCutting: false },
  { field: 'ai-ml', name: 'Evaluation', formal: false, applied: true, conceptual: false, crossCutting: false },
  { field: 'ai-ml', name: 'Transformers', formal: true, applied: true, conceptual: false, crossCutting: false },
  { field: 'ai-ml', name: 'AI safety', formal: false, applied: false, conceptual: true, crossCutting: false },
  { field: 'ai-ml', name: 'Interpretability', formal: false, applied: false, conceptual: true, crossCutting: false },
  { field: 'ai-ml', name: 'Data pipelines', formal: false, applied: true, conceptual: false, crossCutting: false },

  // Cross-cutting band
  { field: 'software', name: 'Security', formal: false, applied: false, conceptual: true, crossCutting: true },
  { field: 'software', name: 'Observability', formal: false, applied: true, conceptual: false, crossCutting: true },
  { field: 'software', name: 'Reliability', formal: false, applied: true, conceptual: true, crossCutting: true },
];

export const provenanceLegend = [
  { mark: 'F', meaning: 'Formal education or coursework' },
  { mark: 'A', meaning: 'Applied in a job, project, or hands-on work' },
  { mark: 'C', meaning: 'Conceptual or high-level knowledge' },
] as const;
