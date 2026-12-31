import { RenderMode, ServerRoute } from '@angular/ssr';
import { projects } from './content/projects';

/**
 * Build-time prerendering. Every route becomes a static HTML file,
 * so the site can be hosted anywhere that serves static files.
 * New projects added to content/projects.ts are picked up automatically.
 */
export const serverRoutes: ServerRoute[] = [
  {
    path: 'projects/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => projects.map((p) => ({ slug: p.slug })),
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
