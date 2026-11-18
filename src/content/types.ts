export interface SectionMeta {
  id: string;
  index: string;
  title: string;
}

export interface Profile {
  name: string;
  eyebrow: string;
  sentence: string;
  currentRole: string;
  focus: string;
  status: string;
  email: string;
  github: string;
  linkedin: string;
  resumeUrl: string;
  resumeMeta: string;
}

export type ProjectStatus = 'INTERNAL' | 'OPEN SOURCE' | 'PERSONAL' | 'PROTOTYPE';

export type DiagramVariant = 'pipeline' | 'layers' | 'topology' | 'loop' | 'matrix';

export interface DiagramFigure {
  id: string;
  variant: DiagramVariant;
  labels: string[];
  caption: string;
  alt: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectDecision {
  label: string;
  text: string;
}

export interface Project {
  id: string;
  slug: string;
  name: string;
  year: string;
  status: ProjectStatus;
  stack: string[];
  summary: string;
  purpose: string;
  role?: string;
  goals: string[];
  decisions: ProjectDecision[];
  figures: DiagramFigure[];
  links: ProjectLink[];
  shareable: boolean;
}

export interface ArchiveProject {
  year: string;
  name: string;
  status: ProjectStatus;
  summary: string;
  href?: string;
}

export type RecordTrackId = 'work' | 'education' | 'community';

export interface RecordEntry {
  track: RecordTrackId;
  start: number;
  end: number | null;
  role: string;
  organization: string;
  outcomes: string[];
}

export type CapabilityFieldId = 'aerospace' | 'software' | 'ai-ml';

export interface Capability {
  field: CapabilityFieldId;
  name: string;
  formal: boolean;
  applied: boolean;
  conceptual: boolean;
  crossCutting: boolean;
}

export interface ContactInfo {
  email: string;
  github: string;
  linkedin: string;
  resumeUrl: string;
  location: string;
  updated: string;
}
