import { Component, computed, inject, input } from '@angular/core';
import { LangService } from '../core/lang.service';
import { QuickSearchService } from './quick-search.service';

/**
 * QUICK SEARCH BUTTON in the top bar, like the app's: a magnifier, "Quick Search" and Ctrl K (only the icon on a
 * phone); a click opens the panel.
 */
@Component({
  selector: 'app-search-trigger',
  template: `
    <button
      type="button"
      [class]="pill()"
      aria-haspopup="dialog"
      [attr.aria-label]="lang.t('quickSearch')"
      [title]="lang.t('quickSearch') + ' (Ctrl + K)'"
      (click)="qs.open()"
    >
      <span class="qs-ring" aria-hidden="true"><span class="qs-ring-light"></span></span>
      <i class="pi pi-search text-[0.875rem] text-muted-color"></i>
      <!-- the top bar's pill shows its words from lg: on a tablet the bar has no room for them -->
      <span [class]="big() ? '' : 'hidden whitespace-nowrap lg:inline'">{{ lang.t('quickSearch') }}</span>
      <span [class]="'ml-auto hidden gap-1 text-[0.68rem] font-semibold text-muted-color [@media(hover:none)]:hidden ' + (big() ? 'md:flex' : 'lg:flex')">
        <kbd class="rounded border border-surface-300 px-1.5 leading-5 dark:border-surface-600">Ctrl</kbd>
        <kbd class="rounded border border-surface-300 px-1.5 leading-5 dark:border-surface-600">K</kbd>
      </span>
    </button>
  `,
})
export class SearchTrigger {
  protected readonly lang = inject(LangService);
  protected readonly qs = inject(QuickSearchService);

  private readonly base =
    'qs-trigger relative flex items-center gap-2 border text-sm text-muted-color transition-colors cursor-pointer ' +
    'border-surface-200 bg-surface-50 hover:border-surface-300 hover:bg-surface-100 hover:text-color ' +
    'dark:border-surface-700 dark:bg-surface-900 dark:hover:border-surface-600 dark:hover:bg-surface-800 ';
  /** big: the wide box under the home page title (always shows its words); otherwise the top bar's pill */
  readonly big = input(false);
  protected readonly pill = computed(() =>
    (this.big() ? this.base.replace('bg-surface-50', 'bg-surface-0') : this.base) +
    (this.big()
      ? 'h-12 w-full rounded-full pr-2.5 pl-5 text-base shadow-sm'
      : 'h-9 shrink-0 rounded-full px-2.5 lg:w-60 lg:pr-1.5 lg:pl-3.5'),
  );
}
