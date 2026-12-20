import { Injectable } from '@angular/core';
import { BLOG, NAV } from '../../generated/nav';
import { PAGE_LOADERS } from '../../generated/pages';
import type { BlogItem, NavSection, PageData } from '../content/types';
import type { Lang } from './i18n';

/** The pages, the menu and the What's new list, from src/generated (scripts/build-content.mjs). */
@Injectable({ providedIn: 'root' })
export class ContentService {
  nav(lang: Lang): NavSection[] {
    return NAV[lang] ?? [];
  }

  blog(lang: Lang): BlogItem[] {
    return BLOG[lang] ?? [];
  }

  /** A page by its address without the leading slash: docs/faq, km/docs/faq, whats-new/welcome. */
  load(route: string): Promise<PageData | null> {
    const loader = PAGE_LOADERS[route.replace(/^\/+|\/+$/g, '')];
    return loader ? loader() : Promise.resolve(null);
  }
}
