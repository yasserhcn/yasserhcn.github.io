import type { RecordEntry, RecordTrackId } from './types';

export const recordTracks: ReadonlyArray<{
  id: RecordTrackId;
  label: string;
  color: string;
  dashed: boolean;
}> = [
  { id: 'work', label: 'WORK', color: 'var(--color-accent)', dashed: false },
  { id: 'education', label: 'EDUCATION', color: 'var(--color-steel)', dashed: false },
  { id: 'community', label: 'COMMUNITY', color: 'var(--color-community)', dashed: true },
];

/**
 * Placeholder record. Replace roles, organizations, years, and outcomes.
 * The timeline derives its range from these entries and the current year.
 */
export const recordEntries: RecordEntry[] = [
  {
    track: 'work',
    start: 2024,
    end: null,
    role: 'AI Engineer',
    organization: '[Organization]',
    outcomes: ['[Scope of current work]', '[Team or system ownership]'],
  },
  {
    track: 'work',
    start: 2021,
    end: 2024,
    role: '[Role]',
    organization: '[Organization]',
    outcomes: ['[Scope or responsibility]', '[Outcome]'],
  },
  {
    track: 'work',
    start: 2019,
    end: 2021,
    role: '[Role]',
    organization: '[Organization]',
    outcomes: ['[Scope or responsibility]'],
  },
  {
    track: 'education',
    start: 2020,
    end: 2022,
    role: '[Degree]',
    organization: '[Institution]',
    outcomes: ['[Focus area]'],
  },
  {
    track: 'education',
    start: 2016,
    end: 2020,
    role: '[Degree]',
    organization: '[Institution]',
    outcomes: ['[Focus area]', '[Minor or thesis]'],
  },
  {
    track: 'community',
    start: 2023,
    end: null,
    role: '[Role]',
    organization: '[Community organization]',
    outcomes: ['[Scope]'],
  },
  {
    track: 'community',
    start: 2018,
    end: 2020,
    role: '[Role]',
    organization: '[Community organization]',
    outcomes: ['[Scope]'],
  },
];
