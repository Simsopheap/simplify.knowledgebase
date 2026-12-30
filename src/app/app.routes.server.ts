import { RenderMode, ServerRoute } from '@angular/ssr';
import { PAGE_ROUTES } from '../generated/nav';

/** Every page becomes its own HTML file (GitHub Pages serves it as it is). The list comes from build-content. */
const params = (prefix: string, names: string[]) => async () =>
  PAGE_ROUTES.filter((r) => r.startsWith(prefix) && r.slice(prefix.length).split('/').length === names.length).map((r) => {
    const parts = r.slice(prefix.length).split('/');
    return Object.fromEntries(names.map((n, i) => [n, parts[i]]));
  });

export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'km', renderMode: RenderMode.Prerender },
  { path: '404', renderMode: RenderMode.Prerender },
  { path: 'whats-new', renderMode: RenderMode.Prerender },
  { path: 'km/whats-new', renderMode: RenderMode.Prerender },
  { path: 'pricing', renderMode: RenderMode.Prerender },
  { path: 'km/pricing', renderMode: RenderMode.Prerender },
  { path: 'videos', renderMode: RenderMode.Prerender },
  { path: 'km/videos', renderMode: RenderMode.Prerender },
  { path: 'manage-videos', renderMode: RenderMode.Prerender },
  { path: 'km/manage-videos', renderMode: RenderMode.Prerender },
  { path: 'docs/:section', renderMode: RenderMode.Prerender, getPrerenderParams: params('docs/', ['section']) },
  { path: 'docs/:section/:page', renderMode: RenderMode.Prerender, getPrerenderParams: params('docs/', ['section', 'page']) },
  { path: 'km/docs/:section', renderMode: RenderMode.Prerender, getPrerenderParams: params('km/docs/', ['section']) },
  { path: 'km/docs/:section/:page', renderMode: RenderMode.Prerender, getPrerenderParams: params('km/docs/', ['section', 'page']) },
  { path: 'whats-new/:slug', renderMode: RenderMode.Prerender, getPrerenderParams: params('whats-new/', ['slug']) },
  { path: 'km/whats-new/:slug', renderMode: RenderMode.Prerender, getPrerenderParams: params('km/whats-new/', ['slug']) },
  { path: '**', renderMode: RenderMode.Client },
];
