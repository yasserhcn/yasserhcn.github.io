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
    name: 'Cubesat',
    year: '2026',
    status: 'PROTOTYPE',
    stack: ['F prime', 'C++', 'NOS3'],
    summary: 'open source cubesat',
    purpose:
      'This ongoing project focuses on designing a cubesat from the ground up. It serves as a hands on project mainly intended on reinforcing my knowledge on designing safe robust systems. Project is currently in the system design phase.',
    role: 'Design and implementation',
    goals: [
      'Development of a robust safe satellite control system conforming to space standards',
      'Demonstration of an in-house control system capable of performing high resolution remote sensing tasks',
      'Demonstration of safe system design and software engineering practices',
      'Providing a full view on every decision taken, from high level requirements to implementation details'
    ],
    decisions: [
      {
        label: 'Open communication',
        text: 'Most current satellites require specialized hardware for communication, one goal in this project is to allow any ham operator to communicate and recover measurements using already widely adopted standards.',
      },
      {
        label: 'Flexible open guidance core',
        text: 'A big goal of this project is to provide an open source high reliability guidance system.',
      },
      {
        label: 'Consumer hardware',
        text: 'The designed cubesat must be able to run on cheap consumer grade hardware without requiring specialized components such as radiation hardened or lockstep processors.',
      },
    ],
    figures: [
      {
        id: 'fig-01',
        variant: 'pipeline',
        labels: ['Definition of requirements and contraints', 'System design', 'Implementation', 'Testing'],
        caption: 'FIG. 01 - Project design phases',
        alt: 'Block diagram of the phases of the project: Definition of requirements and contraints then system design then implemntaiton then testing.',
      },
      {
        id: 'fig-02',
        variant: 'layers',
        labels: ['Guidance system (Critical)', 'Mission systems', 'Telemetry and communication', 'Ham radio interface'],
        caption: 'FIG. 02 - Systems',
        alt: 'Four layeres blocks showing the systems in the cubesat: Guidance system, mission systems, telemetry and communication, and ham radio interface.',
      },
    ],
    links: [],
    shareable: false,
  },
  {
    id: 'PRJ-02',
    slug: 'prj-02',
    name: 'Multimodal security and access control system',
    year: '2026',
    status: 'INTERNAL',
    stack: [],
    summary: 'Internal access control and security system',
    purpose:
      'Responding to internal needs of the company, a central system integrating security and access control systems from multiple vendors with multiple modalities was necessary.',
    role: 'Systems design',
    goals: ['Successful integration with existing systems.', 'Development of a secure system for handling sensitive information.'],
    decisions: [
      {
        label: "Conformity and compliance",
        text: "Considering that the solution will handle sensitive personal information, and will impact the security of sensitive company sites, strict adherence to internal regulations and international standards was necessary."
      },
      {
        label: "Project contribution",
        text: "Served as the main project lead and designer."
      }
    ],
    figures: [],
    links: [],
    shareable: false,
  },
  {
    id: 'PRJ-03',
    slug: 'prj-03',
    name: 'Personal smart house system',
    year: '2025',
    status: 'PERSONAL',
    stack: ['self-hosting', 'Networking'],
    summary: 'Smart house system automating many everyday tasks',
    purpose:
      'Inteded to be a central platform for a variety of tasks with the goal of increasing the efficiency of many tasks, scope is slowly expanding as more tasks are identified',
    role: 'Independent',
    goals: ['Automated 3d priting', 'Local streaming service', 'Remote access', 'physical IDS and monitoring'],
    decisions: [],
    figures: [],
    links: [],
    shareable: false,
  },
];

export const archiveProjects: ArchiveProject[] = [
  {
    year: '2025',
    name: 'STM swiss army knife',
    status: 'PERSONAL',
    summary: 'Firmware intended to convert a basic STM32F103C8 board into a general use electronics tool',
  },
  {
    year: '2023',
    name: 'sig-analysis',
    status: 'OPEN SOURCE',
    summary: 'Analysis tool for analysing SDR signals, used as a project for learning DSP',
    href: 'https://github.com/your-handle',
  },
  {
    year: '2021',
    name: 'MinCPT',
    status: 'OPEN SOURCE',
    summary: 'Simpler more readable alternative to CMake for small projects',
  },
];
