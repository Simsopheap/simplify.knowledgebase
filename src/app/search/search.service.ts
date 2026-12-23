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
  /** where the words are: 3 the name is exactly them, 2 in the name, 1 a close spelling in the name, 0 only in the text */
  rank: 0 | 1 | 2 | 3;
  /** rank 0: the piece of the text with the words, to show why it was found */
  snippet: string;
  /** the words to mark in the name and the snippet */
  marks: string[];
}

/** Same as tokenize() in scripts/build-content.mjs: Intl.Segmenter splits Khmer (no spaces) into its words. */
export function tokenize(text: string, lang: Lang): string[] {
  const seg = new Intl.Segmenter(lang === 'km' ? 'km' : 'en', { granularity: 'word' });
  const out: string[] = [];
  for (const s of seg.segment(text)) if (s.isWordLike) out.push(s.segment.toLowerCase());
  return out;
}

/** Finds a word in a text: a Latin word only from its start ("vat" is not in "private"); Khmer has no spaces, so anywhere. */
export function wordPattern(word: string): string {
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return /^[\p{Script=Latin}\p{N}]/u.test(word) ? '(?<![\\p{L}\\p{N}])' + escaped : escaped;
}

const findWord = (text: string, word: string): number => text.search(new RegExp(wordPattern(word), 'iu'));

/** About 160 letters of the text round the match, which stays near the start of the line; whole words at both ends. */
function snippetAt(text: string, at: number, lang: Lang): string {
  const from = Math.max(0, at - 30);
  const to = Math.min(text.length, at + 130);
  let parts = [...new Intl.Segmenter(lang, { granularity: 'word' }).segment(text.slice(from, to))].map((s) => s.segment);
  if (from > 0) parts = parts.slice(1);
  if (to < text.length) parts = parts.slice(0, -1);
  return (from > 0 ? '…' : '') + parts.join('').trim() + (to < text.length ? '…' : '');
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
            storeFields: ['route', 'anchor', 'title', 'heading', 'section', 'en', 'text'],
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

  /**
   * The best first: a page or topic named with the words, then a close spelling or the same stem ("salary" -> Salaries),
   * then those with the words only in their text, each with the piece of text that has them. What only matched loosely
   * (Khmer parts apart from each other, a near spelling in the text) is left out, unless there is nothing else.
   */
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
    const exact = q.toLowerCase();
    const words = exact.split(/\s+/);
    const parts = tokenize(q, lang);
    const has = (text: string): boolean => words.every((w) => findWord(text, w) >= 0);
    const bare = (name: string): string => name.toLowerCase().replace(/\s*\(.*?\)/g, '').trim();
    const stem = (w: string): string => (w.length >= 5 ? w.slice(0, Math.max(3, w.length - 2)) : w);

    // "purchse" found purchase in some text: it stands for Purchases in a name too
    const typo = [...new Set(hits.flatMap((h) => h.terms))].filter((t) => t.length > 3 && !parts.some((x) => t.startsWith(x)));
    // the index knows a word by its start only (ទិញ is not found in ការទិញ): the names of all the others are read too
    const found = new Set(hits.map((h) => h.id));
    const others = ms.search(MiniSearch.wildcard).filter((h) => !found.has(h.id));

    // a near spelling only helps when no name has the words themselves ("sales" is not Salaries)
    const all = [...hits, ...others];
    const namesOf = (h: (typeof all)[number]): string[] => [h['heading'] || h['title'], h['en'] || ''].filter((n) => n);
    const named = all.some((h) => namesOf(h).some(has));

    const strong: SearchHit[] = [];
    const loose: SearchHit[] = [];
    for (const h of all) {
      const heading: string = h['heading'];
      const en: string = h['en'] || '';
      const text: string = h['text'] || '';
      const names = namesOf(h);
      // the words of the names that a part of the query found by a near spelling or its stem
      const near = (name: string): string[] | null => {
        const tokens = tokenize(name, lang);
        const same = parts.map((p) => tokens.filter((t) => (p.length < 3 ? t === p : t.startsWith(stem(p)) || typo.some((x) => t.startsWith(x)))));
        return same.length && same.every((s) => s.length) ? same.flat() : null;
      };
      const hit = { route: h['route'], anchor: h['anchor'], title: h['title'], heading, section: h['section'], en, snippet: '' };
      if (names.some(has)) {
        strong.push({ ...hit, rank: names.some((n) => bare(n) === exact || n.toLowerCase() === exact) ? 3 : 2, marks: words });
        continue;
      }
      const close = named ? undefined : names.map(near).find((n) => n);
      if (close) {
        strong.push({ ...hit, rank: 1, marks: [...words, ...close] });
      } else if (!found.has(h.id)) {
        continue; // only its name counts
      } else if (has(text)) {
        const at = findWord(text, words.length > 1 && findWord(text, exact) >= 0 ? exact : words[0]);
        strong.push({ ...hit, rank: 0, marks: words, snippet: snippetAt(text, at, lang) });
      } else {
        const at = h.terms.map((t) => findWord(text, t)).find((i) => i >= 0);
        loose.push({ ...hit, rank: 0, marks: [...words, ...h.terms], snippet: at === undefined ? '' : snippetAt(text, at, lang) });
      }
    }
    // the sort keeps the index's own order inside a rank
    return (strong.length ? strong : loose).sort((a, b) => b.rank - a.rank).slice(0, limit);
  }
}
