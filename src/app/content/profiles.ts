import { Profile } from './models';

/** The four tiles on the "Who's watching?" screen. */
export const profiles: Profile[] = [
  {
    id: 'recruiter',
    label: 'Recruiter',
    hint: 'Resume, stack and contact',
    path: '/recruiter',
    gradient: ['#1D4ED8', '#38BDF8'],
    icon: 'briefcase',
  },
  {
    id: 'developer',
    label: 'Developer',
    hint: 'Projects and how they work',
    path: '/developer',
    gradient: ['#15803D', '#4ADE80'],
    icon: 'code',
  },
  {
    id: 'collaborator',
    label: 'Collaborator',
    hint: 'The roadmap and how to team up',
    path: '/collaborator',
    gradient: ['#B45309', '#FBBF24'],
    icon: 'users',
  },
  {
    id: 'browsing',
    label: 'Just browsing',
    hint: 'The whole catalogue',
    path: '/browse',
    gradient: ['#6D28D9', '#C084FC'],
    icon: 'search',
  },
];
