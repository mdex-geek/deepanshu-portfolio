import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Deepanshu Garg · Desktop & Portfolio',
    loadComponent: () => import('./pages/desktop/desktop').then((m) => m.Desktop),
  },
  {
    path: 'profiles',
    title: "Who's watching? · Deepanshu Garg",
    loadComponent: () => import('./pages/picker/picker').then((m) => m.Picker),
  },
  {
    path: 'browse',
    title: 'Deepanshu Garg · Backend & Systems Engineer',
    loadComponent: () => import('./pages/browse/browse').then((m) => m.Browse),
  },
  {
    path: 'projects/:slug',
    title: 'Project · Deepanshu Garg',
    loadComponent: () => import('./pages/project/project').then((m) => m.ProjectPage),
  },
  {
    path: 'recruiter',
    title: 'Recruiter view · Deepanshu Garg',
    loadComponent: () => import('./pages/recruiter/recruiter').then((m) => m.Recruiter),
  },
  {
    path: 'developer',
    title: 'Developer view · Deepanshu Garg',
    loadComponent: () => import('./pages/developer/developer').then((m) => m.Developer),
  },
  {
    path: 'collaborator',
    title: 'Collaborator view · Deepanshu Garg',
    loadComponent: () => import('./pages/collaborator/collaborator').then((m) => m.Collaborator),
  },
  {
    path: '**',
    title: 'Page not found · Deepanshu Garg',
    loadComponent: () => import('./pages/not-found').then((m) => m.NotFound),
  },
];
