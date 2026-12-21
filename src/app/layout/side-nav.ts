import { Component, computed, inject, output, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService } from '../core/content.service';
import { LangService } from '../core/lang.service';
import { NavSection } from '../content/types';

/**
 * GUIDE MENU, like a modern app menu (Quick Search is in the top bar only): a line icon per section, the open page on a soft green pill,
 * the arrow on the left, sub-pages on thin tree lines (the last one with a small curve). The section of the open page
 * is open; the arrow opens and closes any section.
 */
@Component({
  selector: 'app-side-nav',
  host: { class: 'flex h-full min-h-0 flex-1 flex-col' },
  imports: [RouterLink],
  template: `
    <nav class="scroll-on-hover min-h-0 flex-1 overflow-y-auto px-3 pt-3 pb-6 text-[0.9rem]" [attr.aria-label]="lang.t('guide')">
      <ul class="m-0 list-none p-0">
        @for (s of sections(); track s.key) {
          <li class="mt-1">
            <div class="flex items-center">
              @if (s.items.length) {
                <button
                  type="button"
                  class="flex size-6 shrink-0 items-center justify-center rounded text-muted-color hover:bg-surface-100 dark:hover:bg-surface-800"
                  [attr.aria-expanded]="isOpen(s)"
                  (click)="toggle(s)"
                >
                  <i class="pi pi-caret-right text-[0.7rem] transition-transform duration-200 ease-out" [class.rotate-90]="isOpen(s)"></i>
                </button>
              } @else {
                <span class="w-6 shrink-0"></span>
              }
              <a
                [routerLink]="'/' + s.route"
                (click)="open(s); picked.emit()"
                [class]="itemClass(s.route) + ' flex flex-1 items-center gap-2.5 py-2 pr-3 pl-3'"
              >
                @if (s.route === current()) {
                  <span class="nav-pill" aria-hidden="true"></span>
                }
                <span [class]="'kb-icon kb-icon-' + s.icon"></span>
                <span>{{ s.title }}</span>
              </a>
            </div>
            @if (s.items.length) {
              <!-- open / close slides smoothly (.nav-collapse); a closed list is inert, so Tab skips its links -->
              <div class="nav-collapse" [class.open]="isOpen(s)" [attr.inert]="isOpen(s) ? null : ''">
                <div class="min-h-0 overflow-hidden">
                  <ul class="tree m-0 mt-1 mb-1.5 ml-[2.05rem] list-none p-0">
                    @for (item of s.items; track item.route) {
                      <li class="tree-item">
                        <a [routerLink]="'/' + item.route" (click)="picked.emit()" [class]="itemClass(item.route, true) + ' block py-[0.4375rem] pr-3 pl-3'"
                          >@if (item.route === current()) {
                            <span class="nav-pill" aria-hidden="true"></span>
                          }{{ item.title }}</a
                        >
                      </li>
                    }
                  </ul>
                </div>
              </div>
            }
          </li>
        }
      </ul>
    </nav>
  `,
})
export class SideNav {
  protected readonly lang = inject(LangService);
  private readonly content = inject(ContentService);
  /** A link was clicked (the phone drawer closes). */
  readonly picked = output<void>();

  protected readonly sections = computed(() => this.content.nav(this.lang.lang()));
  private readonly toggled = signal<Record<string, boolean>>({});
  private readonly current = computed(() => (this.lang.lang() === 'km' ? 'km/' : '') + this.lang.path());

  protected isOpen(s: NavSection): boolean {
    const t = this.toggled()[s.key];
    if (t !== undefined) return t;
    const cur = this.current();
    return cur === s.route || s.items.some((i) => i.route === cur);
  }

  protected toggle(s: NavSection): void {
    this.toggled.update((t) => ({ ...t, [s.key]: !this.isOpen(s) }));
  }

  protected open(s: NavSection): void {
    this.toggled.update((t) => ({ ...t, [s.key]: true }));
  }

  protected itemClass(route: string | null, sub = false): string {
    const active = route === this.current();
    const base = 'relative isolate rounded-lg no-underline transition-colors leading-snug ';
    // the open page: a soft green pill (.nav-pill, a span of its own so it can grow in), green text and icon (.nav-active)
    if (active) return base + 'nav-active font-semibold';
    return base + (sub ? 'text-muted-color hover:text-color ' : 'font-medium text-color ') + 'hover:bg-surface-50 dark:hover:bg-surface-800/60';
  }
}
