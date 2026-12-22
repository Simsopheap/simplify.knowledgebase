import { Component, effect, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { Button } from 'primeng/button';
import { LangService } from '../core/lang.service';
import { QuickSearchService } from '../search/quick-search.service';

/**
 * NOT FOUND: in the middle of the screen, in the home hero's tech style (styles.css: .nf-*): a faint grid and glow, a
 * "404" chip with a blinking status dot, the big 404 in the brand gradient with a light sweeping through the letters, then
 * two ways on: back to the Help home, or Quick Search.
 */
@Component({
  selector: 'app-not-found',
  imports: [RouterLink, Button],
  host: { class: 'nf' },
  template: `
    <div aria-hidden="true" class="nf-grid"></div>
    <div aria-hidden="true" class="nf-glow"></div>
    <div class="nf-body animate-fade-up">
      <span class="nf-chip"><span class="nf-dot"></span>ERROR 404</span>
      <p aria-hidden="true" class="nf-code">404</p>
      <h1 class="mt-0 mb-2 text-2xl font-bold sm:text-3xl">{{ lang.t('notFoundTitle') }}</h1>
      <p class="mx-auto mt-0 mb-8 max-w-md text-muted-color">{{ lang.t('notFoundText') }}</p>
      <div class="flex flex-wrap items-center justify-center gap-3">
        <p-button size="small" styleClass="nf-btn" [buttonProps]="{ autofocus: false }" [label]="lang.t('backHome')" icon="pi pi-home" [routerLink]="lang.link('')" />
        <p-button size="small" styleClass="nf-btn" [outlined]="true" [label]="lang.t('quickSearch')" icon="pi pi-search" (onClick)="qs.open()" />
      </div>
    </div>
  `,
})
export class NotFound {
  protected readonly lang = inject(LangService);
  protected readonly qs = inject(QuickSearchService);
  constructor() {
    const title = inject(Title);
    effect(() => title.setTitle(`${this.lang.t('notFoundTitle')} | ${this.lang.t('siteTitle')}`));
  }
}
