import type { SectionMeta } from './types';

export const sections: readonly SectionMeta[] = [
  { id: 'index', index: '01', title: 'Index' },
  { id: 'designed-systems', index: '02', title: 'Designed Systems' },
  { id: 'service-record', index: '03', title: 'Service Record' },
  { id: 'capability-map', index: '04', title: 'Capability Map' },
  { id: 'contact', index: '05', title: 'Contact' },
];

export const sectionIds: readonly string[] = sections.map((section) => section.id);
