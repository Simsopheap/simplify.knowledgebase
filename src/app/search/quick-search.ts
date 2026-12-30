import { Component, ElementRef, PLATFORM_ID, computed, effect, inject, signal, untracked, viewChild } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { TextKey } from '../core/i18n';
import { LINKS } from '../core/links';
import { LangService } from '../core/lang.service';
import { ContentService } from '../core/content.service';
import { StatsService } from '../core/stats.service';
import { ThemeService } from '../core/theme.service';
import { QuickSearchService } from './quick-search.service';
import { SearchHit, SearchService, wordPattern } from './search.service';

type Group = 'top' | 'page' | 'topic' | 'post' | 'text' | 'action';

interface Row {
  id: string;
  group: Group;
  icon: string;
  title: string;
  desc: string;
  /** found only in the text: the piece of it with the words */
  snippet?: string;
  /** the words to mark in the title and the snippet */
  marks?: string[];
  /** an address to open, or something to do */
  url?: string;
  run?: () => void;
}

interface Part {
  text: string;
  hit: boolean;
}

const GROUP_LABEL: Record<Group, TextKey> = { top: 'qsTop', page: 'qsPages', topic: 'qsTopics', post: 'whatsNew', text: 'qsInText', action: 'qsActions' };
const KIND_ICON: Record<'page' | 'topic' | 'post', string> = { page: 'pi pi-file', topic: 'pi pi-hashtag', post: 'pi pi-megaphone' };
/** Rows per group before "Show all" */
const PER_GROUP = 5;

/** Words to try on the empty panel (pickExample: one menu page with the word opens it, else the results). */
const EXAMPLES: { en: string; km: string }[] = [
  { en: 'Purchases', km: 'ការទិញ' },
  { en: 'Sales', km: 'ការលក់' },
  { en: 'Salaries', km: 'ប្រាក់បៀវត្ស' },
  { en: 'VAT', km: 'VAT' },
  { en: 'E-Filing', km: 'E-Filing' },
  { en: 'Import from Excel', km: 'Excel' },
  { en: 'Opening Balance', km: 'សមតុល្យដើមគ្រា' },
  { en: 'Journal Entry', km: 'ទិន្នានុប្បវត្តិ' },
  { en: 'Closing', km: 'បិទប្រតិបត្តិការ' },
  { en: 'Tax on Income', km: 'ពន្ធលើប្រាក់ចំណូល' },
  { en: 'Profit and Loss', km: 'ចំណេញខាត' },
  { en: 'Balance Sheet', km: 'តារាងសមតុល្យ' },
  { en: 'Chart of accounts', km: 'តារាងគណនី' },
  { en: 'Branch', km: 'សាខា' },
  { en: 'LocalizeBook', km: 'LocalizeBook' },
];

/**
 * QUICK SEARCH (as the Simplify app's): a panel near the top of the screen. One box finds everything on the site:
 * guide pages, the topics inside them (headings), What's new posts, and actions (home, What's new, language, theme).
 * The best match comes first; what has the words only in its text comes after the names, with the piece of text shown.
 * Up / Down move, Enter opens, Esc clears the text and then closes. Ctrl + K (Cmd + K) or / opens it anywhere.
 */
@Component({
  selector: 'app-quick-search',
  host: { '(document:keydown)': 'onShortcut($event)' },
  template: `
    @if (qs.visible()) {
      <div class="qs-mask fixed inset-0 z-[1000] flex items-start justify-center bg-slate-900/35 px-4 pt-[8vh]" (mousedown)="onMask($event)">
        <div
          class="qs-panel flex max-h-[min(70vh,calc(100dvh-10vh-1rem))] w-full max-w-[40rem] flex-col overflow-hidden rounded-xl border border-surface-200 bg-surface-0 shadow-[0_24px_48px_-12px_rgb(15_23_42/0.35)] dark:border-surface-700 dark:bg-surface-900"
          role="dialog"
          aria-modal="true"
          [attr.aria-label]="lang.t('quickSearch')"
        >
          <!-- INPUT: a combobox over the result list; the active row follows Up / Down -->
          <div class="flex h-14 shrink-0 items-center gap-2.5 border-b border-surface-200 pr-3.5 pl-4.5 dark:border-surface-700">
            <i class="pi pi-search text-[1.05rem] text-muted-color" aria-hidden="true"></i>
            <input
              #input
              type="text"
              class="h-full min-w-0 flex-1 border-0 bg-transparent p-0 text-[0.95rem] text-color outline-none placeholder:text-muted-color"
              [placeholder]="lang.t('qsPlaceholder')"
              [attr.aria-label]="lang.t('quickSearch')"
              role="combobox"
              aria-autocomplete="list"
              aria-controls="qs-list"
              [attr.aria-expanded]="flat().length > 0"
              [attr.aria-activedescendant]="activeRow()?.id ?? null"
              [value]="text()"
              (input)="onInput($any($event.target).value)"
              (keydown)="onKey($event)"
              autocomplete="off"
              autocorrect="off"
              spellcheck="false"
            />
            @if (text()) {
              <button
                type="button"
                class="flex size-6.5 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-surface-100 text-muted-color hover:bg-surface-200 hover:text-color dark:bg-surface-800 dark:hover:bg-surface-700"
                [attr.aria-label]="lang.t('qsClear')"
                [title]="lang.t('qsClear')"
                (click)="clear()"
              >
                <i class="pi pi-times text-[0.68rem]"></i>
              </button>
            }
            <button
              type="button"
              class="h-6.5 shrink-0 cursor-pointer rounded-md border border-surface-300 bg-transparent px-2 text-xs text-muted-color hover:text-color dark:border-surface-600"
              (click)="qs.close()"
            >
              Esc
            </button>
          </div>

          <div #list id="qs-list" class="qs-body min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 pt-1.5 pb-2" role="listbox" [attr.aria-label]="lang.t('quickSearch')">
            @if (!text().trim()) {
              <!-- EMPTY: what it finds, and words to try -->
              <div class="flex flex-col items-center px-6 pt-7 pb-6 text-center">
                <i class="pi pi-compass mb-2.5 text-[1.7rem] text-primary"></i>
                <div class="text-[0.95rem] font-semibold text-color">{{ lang.t('quickSearch') }}</div>
                <div class="mt-1 max-w-sm text-sm text-muted-color">{{ lang.t('qsEmptyText') }}</div>
                <div class="mt-4 flex flex-wrap justify-center gap-2">
                  @for (x of examples; track x.en) {
                    <button
                      type="button"
                      class="flex cursor-pointer items-center gap-1.5 rounded-full border border-surface-200 bg-surface-0 px-3 py-1 text-[0.8rem] text-color transition-colors hover:border-primary hover:bg-primary-50 hover:text-primary dark:border-surface-700 dark:bg-surface-900 dark:hover:bg-primary-950"
                      (click)="pickExample(x)"
                    >
                      <i class="pi pi-search text-[0.65rem] text-muted-color"></i>{{ x[lang.lang()] }}
                    </button>
                  }
                </div>
              </div>
            } @else {
              @if (expanded()) {
                <button
                  type="button"
                  class="mb-1 flex cursor-pointer items-center gap-2 rounded-lg border-0 bg-transparent px-2.5 py-1.5 text-[0.8rem] font-medium text-primary hover:bg-surface-100 dark:hover:bg-surface-800"
                  (click)="showAll(null)"
                >
                  <i class="pi pi-arrow-left text-[0.7rem]"></i>{{ lang.t('qsAllResults') }}
                </button>
              }
              @for (g of groups(); track g.group) {
                <div class="qs-group" role="group" [attr.aria-labelledby]="'qs-g-' + g.group">
                  <div [id]="'qs-g-' + g.group" class="px-2.5 pt-2.5 pb-1.5 text-[0.68rem] font-bold tracking-[0.04em] text-muted-color uppercase">
                    {{ lang.t(label(g.group)) }}
                  </div>
                  @for (r of g.rows; track r.id) {
                    <div
                      [id]="r.id"
                      role="option"
                      [attr.aria-selected]="r.id === activeRow()?.id"
                      [class]="'qs-row relative flex cursor-pointer items-center gap-3 rounded-lg px-2.5 py-2 ' + (r.id === activeRow()?.id ? 'is-active bg-primary-50 dark:bg-primary-500/12' : '')"
                      (mousemove)="hover(r)"
                      (click)="openRow(r)"
                    >
                      <span
                        [class]="'flex size-8 shrink-0 items-center justify-center rounded-lg border ' + (r.id === activeRow()?.id ? 'border-primary/30 bg-surface-0 text-primary dark:bg-surface-900' : 'border-surface-200 text-muted-color dark:border-surface-700')"
                      >
                        <i [class]="r.icon + ' text-[0.85rem]'" aria-hidden="true"></i>
                      </span>
                      <span class="flex min-w-0 flex-1 flex-col">
                        <!-- one line: whitespace between the parts would show as a gap inside a word -->
                        <span class="truncate text-sm text-color">@for (p of parts(r.title, r.marks); track $index) {@if (p.hit) {<b class="font-bold text-primary">{{ p.text }}</b>} @else {<span>{{ p.text }}</span>}}</span>
                        @if (r.desc) {
                          <span class="truncate text-xs text-muted-color">@for (p of parts(r.desc, r.marks); track $index) {@if (p.hit) {<b class="font-bold text-primary">{{ p.text }}</b>} @else {<span>{{ p.text }}</span>}}</span>
                        }
                        @if (r.snippet) {
                          <span class="truncate text-[0.8rem] text-color">@for (p of parts(r.snippet, r.marks); track $index) {@if (p.hit) {<b class="font-bold text-primary">{{ p.text }}</b>} @else {<span>{{ p.text }}</span>}}</span>
                        }
                      </span>
                      @if (r.id === activeRow()?.id) {
                        <i class="pi pi-arrow-right shrink-0 text-xs text-primary" aria-hidden="true"></i>
                      }
                    </div>
                  }
                  @if (!expanded() && g.total > g.rows.length) {
                    <button
                      type="button"
                      class="ml-1 flex cursor-pointer items-center gap-1 rounded-md border-0 bg-transparent px-2 py-1 text-[0.78rem] font-medium text-primary hover:bg-surface-100 dark:hover:bg-surface-800"
                      (click)="showAll(g.group)"
                    >
                      {{ lang.t('qsShowAll') }} {{ g.total }}<i class="pi pi-angle-right text-[0.7rem]"></i>
                    </button>
                  }
                </div>
              } @empty {
                @if (!busy()) {
                  <!-- NO RESULTS: say what was typed, and what to try -->
                  <div class="flex flex-col items-center px-6 pt-7 pb-6 text-center">
                    <i class="pi pi-search mb-2.5 text-[1.5rem] text-muted-color"></i>
                    <div class="text-[0.95rem] font-semibold text-color">{{ lang.t('noResults') }}: “{{ text().trim() }}”</div>
                    <div class="mt-1 max-w-sm text-sm text-muted-color">{{ lang.t('qsNoResultsTip') }}</div>
                  </div>
                }
              }
            }
          </div>

          <!-- FOOTER: the keys of the panel -->
          <div class="hidden shrink-0 items-center gap-4 border-t border-surface-200 bg-surface-50 px-4 py-2 text-xs text-muted-color sm:flex dark:border-surface-700 dark:bg-surface-950" aria-hidden="true">
            <span class="flex items-center gap-1"><kbd class="qs-kbd">↑</kbd><kbd class="qs-kbd">↓</kbd>{{ lang.t('qsKeyMove') }}</span>
            <span class="flex items-center gap-1"><kbd class="qs-kbd">↵</kbd>{{ lang.t('qsKeyOpen') }}</span>
            <span class="flex items-center gap-1"><kbd class="qs-kbd">Esc</kbd>{{ lang.t('qsKeyClose') }}</span>
            <span class="ml-auto flex items-center gap-1"><kbd class="qs-kbd">Ctrl</kbd>+<kbd class="qs-kbd">K</kbd>{{ lang.t('quickSearch') }}</span>
          </div>
        </div>
      </div>
    }
  `,
})
export class QuickSearch {
  protected readonly qs = inject(QuickSearchService);
  protected readonly lang = inject(LangService);
  private readonly theme = inject(ThemeService);
  private readonly search = inject(SearchService);
  private readonly content = inject(ContentService);
  private readonly stats = inject(StatsService);
  private readonly router = inject(Router);
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly input = viewChild<ElementRef<HTMLInputElement>>('input');
  private readonly list = viewChild<ElementRef<HTMLElement>>('list');

  protected readonly text = signal('');
  private readonly hits = signal<SearchHit[]>([]);
  protected readonly busy = signal(false);
  protected readonly expanded = signal<Group | null>(null);
  private readonly activeId = signal<string | null>(null);
  private seq = 0;
  /** words that found nothing, kept until the visitor is done with them (statistics) */
  private missed = '';
  /** the focus before the panel opened, given back when it closes without opening anything */
  private before: HTMLElement | null = null;

  protected readonly examples = EXAMPLES;

  /** Actions and places to go: they match on their words in both languages. */
  private readonly actions = computed<(Row & { words: string })[]>(() => {
    const l = this.lang.lang();
    const other = this.lang.otherLang();
    const dark = this.theme.dark();
    return [
      { id: 'qs-a-home', group: 'action', icon: 'pi pi-home', title: this.lang.t('qsGoHome'), desc: '', url: this.lang.link(''), words: 'home start help ទំព័រដើម ជំនួយ' },
      { id: 'qs-a-guide', group: 'action', icon: 'pi pi-book', title: this.lang.t('guide'), desc: '', url: this.lang.link('docs/getting-started'), words: 'guide getting started docs ការណែនាំ ចាប់ផ្តើម' },
      { id: 'qs-a-new', group: 'action', icon: 'pi pi-megaphone', title: this.lang.t('whatsNew'), desc: '', url: this.lang.link('whats-new'), words: "what's new whats new release notes changelog អ្វីដែលថ្មី" },
      { id: 'qs-a-videos', group: 'action', icon: 'pi pi-video', title: this.lang.t('videos'), desc: '', url: this.lang.link('videos'), words: 'video videos youtube watch tutorial guide វីដេអូ មើល បង្រៀន' },
      { id: 'qs-a-pricing', group: 'action', icon: 'pi pi-tag', title: this.lang.t('pricing'), desc: '', url: this.lang.link('pricing'), words: 'plans pricing price cost subscription starter professional premium កញ្ចប់សេវា គម្រោង តម្លៃ' },
      { id: 'qs-a-login', group: 'action', icon: 'pi pi-sign-in', title: this.lang.t('loginSimplify'), desc: '', run: () => this.login(), words: 'login log in sign in signin ចូល ចូលគណនី ចូលប្រើ' },
      {
        id: 'qs-a-lang',
        group: 'action',
        icon: 'pi pi-language',
        title: this.lang.t('qsSwitchLang'),
        desc: '',
        url: this.lang.link(this.lang.path(), other),
        words: 'language khmer english ភាសា ខ្មែរ អង់គ្លេស ' + l,
      },
      {
        id: 'qs-a-theme',
        group: 'action',
        icon: dark ? 'pi pi-sun' : 'pi pi-moon',
        title: dark ? this.lang.t('lightMode') : this.lang.t('darkMode'),
        desc: '',
        run: () => this.theme.toggle(),
        words: 'theme dark light mode night ផ្ទៃ ងងឹត ភ្លឺ',
      },
    ];
  });

  /** The results, by group: the best match, guide pages, topics on a page, What's new, found in the text, actions. */
  protected readonly groups = computed(() => {
    const q = this.text().trim().toLowerCase();
    if (!q) return [];
    const words = q.split(/\s+/);
    const all: Record<Group, Row[]> = { top: [], page: [], topic: [], post: [], text: [], action: [] };

    // actions: found by their name or by their other words; one with the words in its name is a best match
    for (const a of this.actions()) {
      const has = (s: string) => words.every((w) => new RegExp(wordPattern(w), 'iu').test(s));
      if (has(a.title)) all.top.push({ ...a, group: 'top', marks: words });
      else if (has(a.title + ' ' + a.words)) all.action.push(a);
    }
    for (const h of this.hits()) {
      const kind = /(^|\/)whats-new\//.test(h.route) ? 'post' : h.heading ? 'topic' : 'page';
      const g: Group = h.rank === 0 ? 'text' : h.rank === 3 && kind === 'page' ? 'top' : kind;
      all[g].push({
        id: 'qs-' + (h.route + (h.anchor ? '-' + h.anchor : '')).replace(/[^\p{L}\p{M}\p{N}_-]/gu, '-'),
        group: g,
        icon: KIND_ICON[kind],
        // Khmer results: "Khmer · English"
        title: (h.heading || h.title) + (h.en ? ' · ' + h.en : ''),
        desc: kind === 'topic' ? (h.section ? h.section + ' › ' : '') + h.title : kind === 'post' ? (g === 'text' ? this.lang.t('whatsNew') : '') : h.section !== h.title ? h.section : '',
        url: '/' + h.route + (h.anchor ? '#' + h.anchor : ''),
        snippet: h.snippet,
        marks: h.marks,
      });
    }
    // no page has the words in its name: what an action is also called ("cost" -> Plans & Pricing) beats a word in a text
    const named = all.top.length + all.page.length + all.topic.length + all.post.length > 0;
    const order: Group[] = named ? ['top', 'page', 'topic', 'post', 'text', 'action'] : ['action', 'text'];
    const ex = this.expanded();
    return order
      .filter((g) => all[g].length && (!ex || ex === g))
      .map((g) => ({ group: g, total: all[g].length, rows: ex ? all[g] : all[g].slice(0, PER_GROUP) }));
  });

  /** The rows in screen order, for Up / Down. */
  protected readonly flat = computed(() => this.groups().flatMap((g) => g.rows));
  protected readonly activeRow = computed(() => {
    const rows = this.flat();
    return rows.find((r) => r.id === this.activeId()) ?? rows[0] ?? null;
  });

  constructor() {
    // opening: an empty box with the cursor in it; load the index
    effect(() => {
      if (!this.qs.visible()) return untracked(() => this.searchDone());
      untracked(() => {
        this.before = document.activeElement as HTMLElement | null;
        void this.onInput('');
        this.search.warm(this.lang.lang());
        setTimeout(() => this.focusInput(), 0);
      });
    });
  }

  protected onShortcut(e: KeyboardEvent): void {
    if (!this.browser) return;
    const t = e.target as HTMLElement | null;
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(t?.tagName ?? '') || !!t?.isContentEditable;
    if (((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') || (e.key === '/' && !typing && !this.qs.visible())) {
      e.preventDefault();
      if (this.qs.visible()) this.focusInput();
      else this.qs.open();
    }
  }

  protected async onInput(value: string): Promise<void> {
    this.text.set(value);
    this.activeId.set(null);
    this.expanded.set(null);
    const n = ++this.seq;
    const words = value.trim();
    // other words now, not the same ones typed on or taken back: the ones that found nothing are final
    if (this.missed && !(words && (this.missed.startsWith(words) || words.startsWith(this.missed)))) this.sendMissed();
    if (!words) {
      this.hits.set([]);
      return;
    }
    this.busy.set(true);
    const hits = await this.search.search(value, this.lang.lang(), 80);
    if (n !== this.seq) return; // a newer key press won
    this.hits.set(hits);
    this.busy.set(false);
    this.list()?.nativeElement.scrollTo({ top: 0 });
    // found nothing, and the typing stopped for a second
    if (!this.groups().length) setTimeout(() => n === this.seq && this.miss(words), 1000);
  }

  private miss(words: string): void {
    if (!this.missed.startsWith(words)) this.missed = words;
  }

  private sendMissed(): void {
    if (this.missed) this.stats.search('search-none', this.missed);
    this.missed = '';
  }

  /** The panel closed: what is in the box counts too, without the wait. */
  private searchDone(): void {
    this.seq++; // the waiting second is over
    if (this.text().trim() && !this.busy() && !this.groups().length) this.miss(this.text().trim());
    this.sendMissed();
  }

  private login(): void {
    this.stats.event('login');
    window.open(LINKS.login, '_blank', 'noopener');
  }

  /** A suggestion chip: a menu page named exactly the word, or the only one with the word in its name, opens
      directly; otherwise the word is searched. */
  protected pickExample(x: (typeof EXAMPLES)[number]): void {
    const l = this.lang.lang();
    const word = x[l].toLowerCase();
    const menu = this.content.nav(l).flatMap((s) => [...(s.route ? [{ title: s.title, route: s.route }] : []), ...s.items]);
    const exact = [...new Set(menu.filter((m) => m.title.toLowerCase() === word).map((m) => m.route))];
    const pages = exact.length ? exact : [...new Set(menu.filter((m) => m.title.toLowerCase().includes(word)).map((m) => m.route))];
    if (pages.length === 1) this.openRow({ id: 'qs-chip', group: 'page', icon: '', title: x[l], desc: '', url: '/' + pages[0] });
    else {
      void this.onInput(x[l]);
      this.focusInput();
    }
  }

  protected onKey(e: KeyboardEvent): void {
    const rows = this.flat();
    const i = rows.findIndex((r) => r.id === this.activeRow()?.id);
    if (e.key === 'ArrowDown' && rows.length) {
      e.preventDefault();
      this.move(rows[(i + 1) % rows.length]);
    } else if (e.key === 'ArrowUp' && rows.length) {
      e.preventDefault();
      this.move(rows[(i - 1 + rows.length) % rows.length]);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const r = this.activeRow();
      if (r) this.openRow(r);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      if (this.text()) this.clear();
      else this.close();
    } else if (e.key === 'Tab') {
      e.preventDefault(); // the focus stays in the panel
    }
  }

  private move(r: Row): void {
    this.activeId.set(r.id);
    requestAnimationFrame(() => document.getElementById(r.id)?.scrollIntoView({ block: 'nearest' }));
  }

  protected hover(r: Row): void {
    if (this.activeId() !== r.id) this.activeId.set(r.id);
  }

  protected openRow(r: Row): void {
    if (this.text().trim()) this.stats.search('search', this.text());
    this.qs.close();
    this.before = null;
    if (r.run) r.run();
    if (r.url) void this.router.navigateByUrl(r.url);
  }

  protected showAll(g: Group | null): void {
    this.expanded.set(g);
    this.activeId.set(null);
    this.list()?.nativeElement.scrollTo({ top: 0 });
    this.focusInput();
  }

  protected clear(): void {
    void this.onInput('');
    this.focusInput();
  }

  protected close(): void {
    this.qs.close();
    this.before?.focus?.();
    this.before = null;
  }

  protected onMask(e: MouseEvent): void {
    if (e.target === e.currentTarget) this.close();
  }

  protected focusInput(): void {
    this.input()?.nativeElement.focus();
  }

  protected label(g: Group): TextKey {
    return GROUP_LABEL[g];
  }

  /** The text with the matched words marked. */
  protected parts(text: string, marks: string[] = []): Part[] {
    const words = [...new Set(marks.map((w) => w.toLowerCase()))].filter((w) => w).sort((a, b) => b.length - a.length);
    if (!words.length) return [{ text, hit: false }];
    // split() with a group: every second piece is a match
    return text
      .split(new RegExp('(' + words.map(wordPattern).join('|') + ')', 'giu'))
      .map((s, i) => ({ text: s, hit: i % 2 === 1 }))
      .filter((p) => p.text);
  }
}
