import { DOCUMENT, Injectable, inject } from '@angular/core';
import MiniSearch from 'minisearch';
import type { Lang } from '../core/i18n';

export interface SearchHit {
  route: string;
  anchor: string;
  title: string;
  heading: string;
  section: string;
  /** Khmer index only: the English name of the same page or topic (empty when the same) */
  en: string;
}

/** Same as tokenize() in scripts/build-content.mjs: Intl.Segmenter splits Khmer (no spaces) into its words. */
export function tokenize(text: string, lang: Lang): string[] {
  const seg = new Intl.Segmenter(lang === 'km' ? 'km' : 'en', { granularity: 'word' });
  const out: string[] = [];
  for (const s of seg.segment(text)) if (s.isWordLike) out.push(s.segment.toLowerCase());
  return out;
}

/** SEARCH: public/search/<lang>.json, loaded on the first search of each language (browser only). */
@Injectable({ providedIn: 'root' })
export class SearchService {
  private readonly document = inject(DOCUMENT);
  private readonly indexes = new Map<Lang, Promise<MiniSearch<SearchHit>>>();

  private index(lang: Lang): Promise<MiniSearch<SearchHit>> {
    let p = this.indexes.get(lang);
    if (!p) {
      const url = new URL(`search/${lang}.json`, this.document.baseURI).href;
      p = fetch(url)
        .then((r) => r.text())
        .then((json) =>
          MiniSearch.loadJSON<SearchHit>(json, {
            fields: ['title', 'heading', 'en', 'text'],
            storeFields: ['route', 'anchor', 'title', 'heading', 'section', 'en'],
            tokenize: (t) => tokenize(t, lang),
          }),
        );
      this.indexes.set(lang, p);
    }
    return p;
  }

  /** Loads the index ahead of the first key press. */
  warm(lang: Lang): void {
    void this.index(lang);
  }

  async search(query: string, lang: Lang, limit = 8): Promise<SearchHit[]> {
    const q = query.trim();
    if (!q) return [];
    const ms = await this.index(lang);
    const options = {
      boost: { title: 3, heading: 2, en: 2 },
      prefix: true,
      fuzzy: (term: string) => (term.length > 4 ? 0.2 : false),
      tokenize: (t: string) => tokenize(t, lang),
    };
    // every word first; if nothing has them all, any word
    let hits = ms.search(q, { ...options, combineWith: 'AND' });
    if (!hits.length) hits = ms.search(q, { ...options, combineWith: 'OR' });
    // a page whose title holds the words as typed comes first (Khmer has no spaces, so the parts match many titles)
    // then a title with a word of the same stem ("salary" -> Salaries), then the rest
    const exact = q.toLowerCase();
    const stem = exact.length >= 4 && !/\s/.test(exact) ? exact.slice(0, Math.max(3, exact.length - 2)) : '';
    const rank = (title: string): number => {
      const t = title.toLowerCase();
      if (t.includes(exact)) return 2;
      return stem && tokenize(t, lang).some((w) => w.startsWith(stem)) ? 1 : 0;
    };
    hits = hits
      .map((h, i) => ({ h, i, top: Math.max(rank(String(h['heading'] || h['title'])), rank(String(h['en'] || ''))) }))
      .sort((a, b) => b.top - a.top || a.i - b.i)
      .map((x) => x.h);
    return hits.slice(0, limit).map((h) => ({
      route: h['route'],
      anchor: h['anchor'],
      title: h['title'],
      heading: h['heading'],
      section: h['section'],
      en: h['en'] || '',
    }));
  }
}
