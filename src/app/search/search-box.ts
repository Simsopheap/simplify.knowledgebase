import { Component, ElementRef, HostListener, PLATFORM_ID, inject, input, signal, viewChild } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { IconField } from 'primeng/iconfield';
import { InputIcon } from 'primeng/inputicon';
import { InputText } from 'primeng/inputtext';
import { LangService } from '../core/lang.service';
import { SearchHit, SearchService } from './search.service';

/**
 * SEARCH BOX: type, pick a result with the arrows, Enter opens it. Ctrl + K (Cmd + K) or / puts the cursor here.
 * Only the search box shown on screen answers the keys (the top bar one hides on guide pages on a wide screen).
 */
@Component({
  selector: 'app-search-box',
  imports: [IconField, InputIcon, InputText],
  template: `
    <div class="relative w-full">
      <p-iconfield iconPosition="left" class="w-full">
        <p-inputicon class="pi pi-search" />
        <input
          #box
          pInputText
          type="search"
          class="w-full !rounded-lg !py-2 !text-sm"
          [placeholder]="lang.t('search')"
          [attr.aria-label]="lang.t('search')"
          [value]="query()"
          (input)="onInput($any($event.target).value)"
          (focus)="onFocus()"
          (blur)="onBlur()"
          (keydown)="onKey($event)"
          autocomplete="off"
        />
      </p-iconfield>
      @if (!query()) {
        <span class="pointer-events-none absolute top-1/2 right-2 hidden -translate-y-1/2 md:flex [@media(hover:none)]:hidden gap-1 text-[0.7rem] font-semibold text-muted-color">
          <kbd class="rounded border border-surface-300 px-1.5 dark:border-surface-600">Ctrl</kbd>
          <kbd class="rounded border border-surface-300 px-1.5 dark:border-surface-600">K</kbd>
        </span>
      }
      @if (open() && query()) {
        <div
          class="absolute top-full z-50 mt-2 w-full overflow-hidden rounded-xl border border-surface-200 bg-surface-0 p-1.5 shadow-xl dark:border-surface-700 dark:bg-surface-900"
          [class.right-0]="align() === 'right'"
          [class.min-w-80]="align() === 'right'"
          [class.left-0]="align() === 'left'"
          role="listbox"
        >
          @for (hit of hits(); track hit.route + hit.anchor; let i = $index) {
            <button
              type="button"
              [class]="'flex w-full flex-col items-start rounded-lg px-3 py-2 text-left ' + (i === active() ? 'bg-primary-50 dark:bg-primary-950' : '')"
              (mousedown)="$event.preventDefault()"
              (click)="go(hit)"
              (mouseenter)="active.set(i)"
              role="option"
              [attr.aria-selected]="i === active()"
            >
              <span class="text-sm font-semibold text-color">{{ hit.heading || hit.title }}</span>
              <span class="text-xs text-muted-color">{{ hit.heading ? hit.section + ' › ' + hit.title : hit.section }}</span>
            </button>
          } @empty {
            <p class="m-0 px-3 py-2 text-sm text-muted-color">{{ lang.t('noResults') }}</p>
          }
        </div>
      }
    </div>
  `,
})
export class SearchBox {
  protected readonly lang = inject(LangService);
  private readonly search = inject(SearchService);
  private readonly router = inject(Router);
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly box = viewChild.required<ElementRef<HTMLInputElement>>('box');

  /** Which side the results panel lines up with. */
  readonly align = input<'left' | 'right'>('left');

  protected readonly query = signal('');
  protected readonly hits = signal<SearchHit[]>([]);
  protected readonly open = signal(false);
  protected readonly active = signal(0);
  private seq = 0;

  @HostListener('document:keydown', ['$event'])
  onShortcut(e: KeyboardEvent): void {
    if (!this.browser) return;
    const el = this.box().nativeElement;
    if (!el.offsetParent) return; // hidden copy
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test((e.target as HTMLElement)?.tagName) || (e.target as HTMLElement)?.isContentEditable;
    if (((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') || (e.key === '/' && !typing)) {
      e.preventDefault();
      el.focus();
      el.select();
    }
  }

  protected onFocus(): void {
    this.open.set(true);
    this.search.warm(this.lang.lang());
  }

  protected onBlur(): void {
    this.open.set(false);
  }

  protected async onInput(value: string): Promise<void> {
    this.query.set(value);
    this.open.set(true);
    const n = ++this.seq;
    const hits = await this.search.search(value, this.lang.lang());
    if (n !== this.seq) return; // a newer key press won
    this.hits.set(hits);
    this.active.set(0);
  }

  protected onKey(e: KeyboardEvent): void {
    const n = this.hits().length;
    if (e.key === 'ArrowDown' && n) {
      e.preventDefault();
      this.active.set((this.active() + 1) % n);
    } else if (e.key === 'ArrowUp' && n) {
      e.preventDefault();
      this.active.set((this.active() - 1 + n) % n);
    } else if (e.key === 'Enter' && n) {
      e.preventDefault();
      this.go(this.hits()[this.active()]);
    } else if (e.key === 'Escape') {
      this.query.set('');
      this.box().nativeElement.blur();
    }
  }

  protected go(hit: SearchHit): void {
    this.query.set('');
    this.hits.set([]);
    this.box().nativeElement.blur();
    void this.router.navigateByUrl('/' + hit.route + (hit.anchor ? '#' + hit.anchor : ''));
  }
}
