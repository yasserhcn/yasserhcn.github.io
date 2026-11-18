import { profile } from './profile';
import type { ContactInfo } from './types';

export const contact: ContactInfo = {
  email: profile.email,
  github: profile.github,
  linkedin: profile.linkedin,
  resumeUrl: profile.resumeUrl,
  location: '[City · UTC±X]',
  updated: '2026-11-15',
};
