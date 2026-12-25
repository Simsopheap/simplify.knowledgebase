import {
  Component,
  DestroyRef,
  ElementRef,
  Injector,
  PLATFORM_ID,
  afterNextRender,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { DomSanitizer, Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { LangService } from '../core/lang.service';
import type { PageData } from '../content/types';
import { DateChip } from './date-chip';

/**
 * A GUIDE PAGE or a WHAT'S NEW POST: breadcrumb, the page (html from the Markdown), "On this page" on the right,
 * Previous / Next. A click on a link inside the page stays in the app (no full reload).
 */
@Component({
  selector: 'app-doc-page',
  imports: [RouterLink, DateChip],
  host: { '(click)': 'onClick($event)' },
  template: `
    <!-- @for (not @if): a new page builds afresh, so its .page-in motion plays on every page change -->
    @for (p of pages(); track p) {
      <!-- a guide page: the text and "On this page"; a release note: the same centred width as the What's new list -->
      <div [class]="p.kind === 'post' ? 'page-in mx-auto max-w-4xl px-4 py-10 sm:px-8' : 'page-in mx-auto flex max-w-[88rem] gap-10 px-4 py-6 sm:px-8 lg:py-8'">
        <article [class]="(p.kind === 'post' ? 'min-w-0' : 'min-w-0 max-w-5xl flex-1')">
          @if (p.kind === 'doc') {
            <nav class="mb-4 flex flex-wrap items-center gap-1.5 text-sm text-muted-color" aria-label="Breadcrumb">
              <a [routerLink]="lang.link('')" class="flex items-center text-muted-color no-underline hover:text-color" [attr.aria-label]="lang.t('home')"><i class="pi pi-home text-sm"></i></a>
              @if (p.section; as s) {
                <i class="pi pi-angle-right text-xs"></i>
                @if (s.route) {
                  <a [routerLink]="'/' + s.route" class="text-muted-color no-underline hover:text-color">{{ s.title }}</a>
                } @else {
                  <span>{{ s.title }}</span>
                }
              }
              <i class="pi pi-angle-right text-xs"></i>
              <span class="rounded-full bg-primary-50 px-2.5 py-0.5 font-medium text-primary dark:bg-primary-950">{{ p.title }}</span>
            </nav>
          } @else {
            <a [routerLink]="lang.link('whats-new')" class="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-color no-underline hover:text-color">
              <i class="pi pi-arrow-left text-xs"></i>{{ lang.t('whatsNew') }}</a
            >
            <div><app-date-chip [date]="p.date ?? ''" /></div>
          }
          <h1 class="mt-3 mb-6 text-3xl leading-tight sm:text-4xl font-bold tracking-tight">{{ p.title }}</h1>
          @if (p.fallback && lang.lang() === 'km') {
            <div class="note note-info"><p class="m-0">{{ lang.t('notTranslated') }}</p></div>
          }
          <div class="doc-content" [innerHTML]="html()"></div>
          @if (p.prev || p.next) {
            <nav class="reveal-on-scroll mt-12 grid gap-4 sm:grid-cols-2">
              @if (p.prev; as prev) {
                <a [routerLink]="'/' + prev.route" class="pager pager-prev">
                  <span class="pager-pattern" aria-hidden="true">{{ lang.t('patternPrev') }}</span>
                  <span class="pager-arrow" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="18" height="18"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
                  </span>
                  <span class="pager-text">
                    <span class="text-sm text-muted-color">{{ lang.t('previous') }}</span>
                    <span class="pager-title">{{ prev.title }}</span>
                  </span>
                </a>
              } @else {
                <span></span>
              }
              @if (p.next; as next) {
                <a [routerLink]="'/' + next.route" class="pager pager-next">
                  <span class="pager-pattern" aria-hidden="true">{{ lang.t('patternNext') }}</span>
                  <span class="pager-text items-end text-right">
                    <span class="text-sm text-muted-color">{{ lang.t('next') }}</span>
                    <span class="pager-title">{{ next.title }}</span>
                  </span>
                  <span class="pager-arrow" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="18" height="18"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                  </span>
                </a>
              }
            </nav>
          }
        </article>
        @if (p.kind === 'doc' && p.toc.length > 1) {
          <aside class="sticky top-7 hidden max-h-[calc(100dvh-7rem)] w-56 shrink-0 self-start scroll-on-hover overflow-y-auto xl:block">
            <p class="mt-0 mb-2 text-xs font-semibold tracking-wide text-muted-color uppercase">{{ lang.t('onThisPage') }}</p>
            <ul class="relative m-0 list-none border-l border-surface-200 p-0 dark:border-surface-700">
              <!-- the pointer: a green bar on the line that slides to the section being read -->
              @if (marker(); as m) {
                <span
                  class="pointer-events-none absolute -left-px w-0.5 rounded-full bg-primary transition-all duration-300 ease-out"
                  [style.top.px]="m.top"
                  [style.height.px]="m.height"
                ></span>
              }
              @for (h of p.toc; track h.id) {
                <li>
                  <a
                    [href]="p.route + '#' + h.id"
                    [attr.data-toc]="h.id"
                    [attr.aria-current]="active() === h.id ? 'location' : null"
                    class="block py-1 pr-1 text-[0.82rem] no-underline transition-colors duration-200"
                    [class]="active() === h.id ? 'font-medium text-primary' : 'text-muted-color hover:text-color'"
                    [class.pl-3]="h.level === 2"
                    [class.pl-6]="h.level === 3"
                    (click)="pick(h.id)"
                    >{{ h.text }}</a
                  >
                </li>
              }
            </ul>
          </aside>
        }
      </div>
    }
  `,
})
export class DocPage {
  protected readonly lang = inject(LangService);
  private readonly router = inject(Router);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));

  protected readonly page = toSignal(inject(ActivatedRoute).data.pipe(map((d) => d['page'] as PageData)));
  // Our own html, made at build time from our Markdown
  protected readonly pages = computed(() => { const p = this.page(); return p ? [p] : []; });
  protected readonly html = computed(() => this.sanitizer.bypassSecurityTrustHtml(this.page()?.html ?? ''));

  /** "On this page": the section being read, and where its pointer sits. */
  protected readonly active = signal<string | null>(null);
  protected readonly marker = signal<{ top: number; height: number } | null>(null);
  private lockUntil = 0;

  constructor() {
    const title = inject(Title);
    const meta = inject(Meta);
    effect(() => {
      const p = this.page();
      if (!p) return;
      title.setTitle(`${p.title} | ${this.lang.t('siteTitle')}`);
      meta.updateTag({ name: 'description', content: p.description || this.lang.t('description') });
    });
    if (!this.browser) return;

    // follow the scroll of #main (the shell's scroll area), at most once a frame
    const main = document.getElementById('main');
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (performance.now() > this.lockUntil) this.spy();
      });
    };
    main?.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    inject(DestroyRef).onDestroy(() => {
      main?.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    });

    // a new page: pick its section once it is drawn (and after the shell scrolled to a #heading)
    const injector = inject(Injector);
    effect(() => {
      this.page();
      afterNextRender(() => requestAnimationFrame(() => requestAnimationFrame(() => this.spy())), { injector });
    });
    // move the pointer when the section changes
    effect(() => {
      const id = this.active();
      afterNextRender(() => this.place(id), { injector });
    });
  }

  /** A click in "On this page": that section at once, even one too near the end to reach the top. */
  protected pick(id: string): void {
    this.lockUntil = performance.now() + 600;
    this.active.set(id);
  }

  /** The section being read: the last heading above the top quarter of #main; at the very end, the last one. */
  private spy(): void {
    const toc = this.page()?.toc ?? [];
    const main = document.getElementById('main');
    if (!main || toc.length === 0) return this.active.set(null);
    const line = main.getBoundingClientRect().top + Math.min(120, main.clientHeight / 4);
    let id: string | null = toc[0].id;
    for (const h of toc) {
      const el = document.getElementById(h.id);
      if (el && el.getBoundingClientRect().top <= line) id = h.id;
    }
    if (main.scrollTop > 0 && main.scrollTop + main.clientHeight >= main.scrollHeight - 2) id = toc[toc.length - 1].id;
    this.active.set(id);
  }

  private place(id: string | null): void {
    const host = this.el.nativeElement as HTMLElement;
    const a = id ? host.querySelector<HTMLElement>(`[data-toc="${CSS.escape(id)}"]`) : null;
    this.marker.set(a ? { top: a.offsetTop, height: a.offsetHeight } : null);
    // a long list keeps the pointer in sight (scroll the list only, never the page)
    const box = a?.closest('aside');
    if (a && box) {
      const top = a.getBoundingClientRect().top - box.getBoundingClientRect().top;
      if (top < 24) box.scrollTop += top - 24;
      else if (top + a.offsetHeight > box.clientHeight - 8) box.scrollTop += top + a.offsetHeight - box.clientHeight + 8;
    }
  }

  /** Links inside the page: addresses relative to <base>, opened by the router; a #heading scrolls. */
  protected onClick(e: MouseEvent): void {
    if (!this.browser || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const a = (e.target as HTMLElement).closest('a');
    if (!a || !this.el.nativeElement.contains(a) || a.target === '_blank' || a.hasAttribute('download')) return;
    // routerLink links have an absolute href (/simplify.knowledgebase/...): the router already handles them
    const href = a.getAttribute('href');
    if (!href || /^(https?:|mailto:|\/|#)/.test(href)) return;
    e.preventDefault();
    void this.router.navigateByUrl('/' + href);
  }
}
