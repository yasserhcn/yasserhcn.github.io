import type { ArchiveProject, Project } from './types';

/**
 * Placeholder projects and diagrams. Replace names, copy, stack, links, and
 * figure labels with real material. Figures are rendered as inline schematics
 * so the page has no external image dependencies in v1.
 */
export const featuredProjects: Project[] = [
  {
    id: 'PRJ-01',
    slug: 'prj-01',
    name: 'Project 01',
    year: '2025',
    status: 'PROTOTYPE',
    stack: ['Python', 'PyTorch', 'Postgres'],
    summary: '[One-line summary of the system and its role.]',
    purpose:
      '[Two sentences describing the problem this system addresses and what it does. Replace this copy in src/content/projects.ts.]',
    role: 'Design and implementation',
    goals: [
      '[Goal with a measurable outcome]',
      '[Goal with a measurable outcome]',
      '[Constraint the system had to satisfy]',
    ],
    decisions: [
      {
        label: 'DECISION',
        text: '[One design decision and the reason it was made.]',
      },
      {
        label: 'CONSTRAINT',
        text: '[The main challenge and how it was handled.]',
      },
    ],
    figures: [
      {
        id: 'fig-01',
        variant: 'pipeline',
        labels: ['Input', 'Normalize', 'Model', 'Evaluate', 'Serve'],
        caption: 'FIG. 01 — System overview (placeholder diagram)',
        alt: 'Block diagram of a five-stage pipeline: input, normalization, model, evaluation, and serving.',
      },
      {
        id: 'fig-02',
        variant: 'layers',
        labels: ['Interface', 'Orchestration', 'Model services', 'Storage'],
        caption: 'FIG. 02 — Component layers',
        alt: 'Four stacked layers: interface, orchestration, model services, and storage.',
      },
      {
        id: 'fig-03',
        variant: 'topology',
        labels: ['API', 'Evaluator', 'Registry', 'Worker'],
        caption: 'FIG. 03 — Service topology',
        alt: 'One central service connected to an API, an evaluator, a registry, and a worker.',
      },
      {
        id: 'fig-04',
        variant: 'loop',
        labels: ['Collect', 'Label', 'Train', 'Evaluate'],
        caption: 'FIG. 04 — Iteration loop',
        alt: 'Four stages arranged in a closed loop: collect, label, train, and evaluate.',
      },
      {
        id: 'fig-05',
        variant: 'matrix',
        labels: ['Batch', 'Stream', 'Offline', 'Online'],
        caption: 'FIG. 05 — Operating modes',
        alt: 'A two-by-two matrix of batch, stream, offline, and online operating modes.',
      },
    ],
    links: [{ label: 'Repository', href: 'https://github.com/your-handle' }],
    shareable: true,
  },
  {
    id: 'PRJ-02',
    slug: 'prj-02',
    name: 'Project 02',
    year: '2024',
    status: 'INTERNAL',
    stack: ['Go', 'Kafka', 'ClickHouse'],
    summary: '[One-line summary of the system and its role.]',
    purpose:
      '[Two sentences describing the problem this system addresses and what it does. Replace this copy in src/content/projects.ts.]',
    role: 'Systems design',
    goals: ['[Goal with a measurable outcome]', '[Constraint the system had to satisfy]'],
    decisions: [
      {
        label: 'DECISION',
        text: '[One design decision and the reason it was made.]',
      },
      {
        label: 'CONSTRAINT',
        text: '[The main challenge and how it was handled.]',
      },
    ],
    figures: [
      {
        id: 'fig-01',
        variant: 'layers',
        labels: ['Ingest', 'Transport', 'Processing', 'Query'],
        caption: 'FIG. 01 — System layers (placeholder diagram)',
        alt: 'Four stacked layers: ingest, transport, processing, and query.',
      },
    ],
    links: [],
    shareable: false,
  },
  {
    id: 'PRJ-03',
    slug: 'prj-03',
    name: 'Project 03',
    year: '2023',
    status: 'PERSONAL',
    stack: ['C++', 'RTOS', 'Telemetry'],
    summary: '[One-line summary of the system and its role.]',
    purpose:
      '[Two sentences describing the problem this system addresses and what it does. Replace this copy in src/content/projects.ts.]',
    role: 'Independent',
    goals: ['[Goal with a measurable outcome]', '[Constraint the system had to satisfy]'],
    decisions: [
      {
        label: 'DECISION',
        text: '[One design decision and the reason it was made.]',
      },
      {
        label: 'CONSTRAINT',
        text: '[The main challenge and how it was handled.]',
      },
    ],
    figures: [
      {
        id: 'fig-01',
        variant: 'pipeline',
        labels: ['Sensor', 'RTOS', 'Buffer', 'Uplink'],
        caption: 'FIG. 01 — Data path (placeholder diagram)',
        alt: 'Block diagram of a four-stage data path: sensor, RTOS, buffer, and uplink.',
      },
    ],
    links: [{ label: 'Repository', href: 'https://github.com/your-handle' }],
    shareable: true,
  },
];

export const archiveProjects: ArchiveProject[] = [
  {
    year: '2024',
    name: 'Archive system 01',
    status: 'PERSONAL',
    summary: '[One-line description.]',
  },
  {
    year: '2023',
    name: 'Archive system 02',
    status: 'PROTOTYPE',
    summary: '[One-line description.]',
    href: 'https://github.com/your-handle',
  },
  {
    year: '2022',
    name: 'Archive system 03',
    status: 'OPEN SOURCE',
    summary: '[One-line description.]',
    href: 'https://github.com/your-handle',
  },
  {
    year: '2021',
    name: 'Archive system 04',
    status: 'PERSONAL',
    summary: '[One-line description.]',
  },
  {
    year: '2020',
    name: 'Archive system 05',
    status: 'PROTOTYPE',
    summary: '[One-line description.]',
  },
  {
    year: '2019',
    name: 'Archive system 06',
    status: 'OPEN SOURCE',
    summary: '[One-line description.]',
    href: 'https://github.com/your-handle',
  },
];
