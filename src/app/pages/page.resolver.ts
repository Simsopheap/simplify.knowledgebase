import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { ContentService } from '../core/content.service';
import type { PageData } from '../content/types';

/** Loads the page before it shows (the prerender waits for it); an unknown address goes to "page not found". */
export const pageResolver: ResolveFn<PageData> = async (_route, state) => {
  const router = inject(Router);
  const route = state.url.split(/[?#]/)[0].replace(/^\/+|\/+$/g, '');
  const page = await inject(ContentService).load(route);
  return page ?? new RedirectCommand(router.parseUrl('/404'), { skipLocationChange: true });
};
