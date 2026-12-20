import { Component, effect, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { Button } from 'primeng/button';
import { LangService } from '../core/lang.service';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink, Button],
  template: `
    <div class="mx-auto max-w-xl px-6 py-24 text-center">
      <p class="m-0 text-6xl font-bold text-primary">404</p>
      <h1 class="mt-3 mb-2 text-3xl font-bold">{{ lang.t('notFoundTitle') }}</h1>
      <p class="mt-0 mb-8 text-muted-color">{{ lang.t('notFoundText') }}</p>
      <p-button [buttonProps]="{ autofocus: false }" [label]="lang.t('backHome')" icon="pi pi-home" [routerLink]="lang.link('')" />
    </div>
  `,
})
export class NotFound {
  protected readonly lang = inject(LangService);
  constructor() {
    const title = inject(Title);
    effect(() => title.setTitle(`${this.lang.t('notFoundTitle')} | ${this.lang.t('siteTitle')}`));
  }
}
