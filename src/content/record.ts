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
    end: 2025,
    role: 'Full stack developer',
    organization: 'Product analytica/Combly',
    outcomes: ['Odoo development'],
  },
  {
    track: 'work',
    start: 2025,
    end: null,
    role: 'AI engineer',
    organization: 'Algérie poste',
    outcomes: ['System design', 'AI integration'],
  },
  {
    track: 'education',
    start: 2020,
    end: 2023,
    role: 'Bachelor\'s degree',
    organization: 'University of ammar telidji',
    outcomes: ['Computer science', 'Mathematics'],
  },
  {
    track: 'education',
    start: 2023,
    end: 2025,
    role: 'Master\'s degree',
    organization: 'University of ammar telidji',
    outcomes: ['AI and Data science', 'Thesis on detection of propaganda'],
  },
  {
    track: 'community',
    start: 2017,
    end: 2020,
    role: 'Club member',
    organization: 'El jazri robotics club',
    outcomes: ['Lego mindstorm', 'Arduino'],
  },
  {
    track: 'community',
    start: 2020,
    end: 2022,
    role: 'Game developer',
    organization: 'Blue bean games',
    outcomes: ['Non-profit video game studio'],
  },
  {
    track: 'community',
    start: 2022,
    end: 2025,
    role: 'Club member',
    organization: '7X3WPL',
    outcomes: ['Ham radio club'],
  },
];
