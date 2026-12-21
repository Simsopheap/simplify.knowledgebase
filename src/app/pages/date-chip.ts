import { Component, computed, inject, input } from '@angular/core';
import { formatDate } from '../core/i18n';
import { LangService } from '../core/lang.service';

/** A post date, as release notes show it: plain green text, "19 Dec 2026". */
@Component({
  selector: 'app-date-chip',
  template: `
    <time [attr.datetime]="date()" class="text-sm font-semibold tracking-wide text-primary-700 dark:text-primary-300">{{ text() }}</time>
  `,
})
export class DateChip {
  private readonly lang = inject(LangService);
  readonly date = input.required<string>();
  protected readonly text = computed(() => formatDate(this.date(), this.lang.lang()));
}
