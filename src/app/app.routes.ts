import { Routes } from '@angular/router';
import { DocsLayout } from './layout/docs-layout';
import { DocPage } from './pages/doc-page';
import { Home } from './pages/home';
import { Pricing } from './pages/pricing';
import { NotFound } from './pages/not-found';
import { pageResolver } from './pages/page.resolver';
import { WhatsNew } from './pages/whats-new';

/** The same pages in both languages: English at the root, Khmer under km/. */
const pages: Routes = [
  { path: '', component: Home },
  {
    path: 'docs',
    component: DocsLayout,
    children: [
      { path: ':section', component: DocPage, resolve: { page: pageResolver } },
      { path: ':section/:page', component: DocPage, resolve: { page: pageResolver } },
      { path: '', redirectTo: 'getting-started', pathMatch: 'full' },
    ],
  },
  { path: 'whats-new', component: WhatsNew },
  { path: 'pricing', component: Pricing },
  { path: 'videos', loadComponent: () => import('./pages/videos').then((m) => m.Videos) },
  // for the owner of the site; not linked anywhere
  { path: 'manage-videos', loadComponent: () => import('./pages/manage-videos').then((m) => m.ManageVideos) },
  { path: 'whats-new/:slug', component: DocPage, resolve: { page: pageResolver } },
];

export const routes: Routes = [
  { path: 'km', children: pages },
  { path: '404', component: NotFound },
  ...pages,
  { path: '**', component: NotFound },
];
