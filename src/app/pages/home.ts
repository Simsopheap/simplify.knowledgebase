import { Component, computed, effect, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { Button } from 'primeng/button';
import { LangService } from '../core/lang.service';
import { TextKey } from '../core/i18n';

interface Card {
  step?: number;
  icon: string;
  title: TextKey;
  text: TextKey;
  path: string;
}

const STAGES: Card[] = [
  { step: 1, icon: 'monthly-tax', title: 'monthlyTax', text: 'monthlyTaxText', path: 'docs/monthly-tax' },
  { step: 2, icon: 'prepare-posting', title: 'preparePosting', text: 'preparePostingText', path: 'docs/prepare-posting' },
  { step: 3, icon: 'tax-on-income', title: 'toi', text: 'toiText', path: 'docs/tax-on-income' },
];
const MORE: Card[] = [
  { icon: 'reports', title: 'reports', text: 'reportsText', path: 'docs/reports' },
  { icon: 'contacts-and-lists', title: 'contacts', text: 'contactsText', path: 'docs/contacts-and-lists' },
  { icon: 'settings', title: 'settings', text: 'settingsText', path: 'docs/settings' },
  { icon: 'integrations', title: 'integrations', text: 'integrationsText', path: 'docs/integrations' },
  { icon: 'faq', title: 'faq', text: 'faqText', path: 'docs/faq' },
  { icon: 'glossary', title: 'glossary', text: 'glossaryText', path: 'docs/glossary' },
];

/**
 * HOME: "How can we help?", the three stages as numbered cards, and more help.
 * Motion: opacity and movement only, short, ease-out; off when the device asks for less motion (styles.css).
 */
@Component({
  selector: 'app-home',
  imports: [RouterLink, Button],
  template: `
    <header class="relative overflow-hidden bg-gradient-to-b from-primary-50 to-transparent pt-16 pb-12 text-center dark:from-primary-950/60">
      <div aria-hidden="true" class="hero-glow"></div>
      <div class="relative mx-auto max-w-3xl px-4">
        <h1 class="mt-0 mb-3 animate-fade-up text-4xl font-bold tracking-tight lg:text-5xl">{{ lang.t('heroTitle') }}</h1>
        <p class="mx-auto mt-0 mb-7 max-w-xl animate-fade-up text-lg text-muted-color [animation-delay:80ms]">{{ lang.t('heroText') }}</p>
        <div class="animate-fade-up [animation-delay:160ms]">
          <p-button [buttonProps]="{ autofocus: false }" [label]="lang.t('start')" icon="pi pi-arrow-right" iconPos="right" [routerLink]="lang.link('docs/getting-started')" />
        </div>
      </div>
    </header>
    <main class="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
      <h2 class="mt-10 mb-4 text-xl font-bold">{{ lang.t('stagesTitle') }}</h2>
      <!-- One panel on a faint tech grid; the steps are joined by a pipeline line (lit on hover) -->
      <div class="stage-panel grid grid-cols-1 lg:grid-cols-3">
        @for (c of stages; track c.path; let i = $index; let last = $last) {
          <a [routerLink]="lang.link(c.path)" class="stage group animate-fade-up stagger" [style.--i]="i">
            <div class="mb-3 flex items-center gap-3">
              <span class="stage-icon"><span [class]="'kb-icon kb-icon-' + c.icon + ' !size-[18px]'"></span></span>
              <span class="stage-num">0{{ c.step }}</span>
              @if (!last) {
                <span aria-hidden="true" class="stage-line"></span>
              } @else {
                <span class="flex-1"></span>
              }
              <span class="pi pi-arrow-right stage-arrow"></span>
            </div>
            <h3 class="mt-0 mb-1 text-base font-semibold">{{ lang.t(c.title) }}</h3>
            <p class="m-0 text-sm leading-relaxed text-muted-color">{{ lang.t(c.text) }}</p>
          </a>
        }
      </div>
      <h2 class="mt-12 mb-4 text-2xl font-bold">{{ lang.t('moreTitle') }}</h2>
      <div class="grid grid-cols-1 gap-4 lg:grid-cols-3">
        @for (c of more; track c.path; let i = $index) {
          <a [routerLink]="lang.link(c.path)" class="card-link group reveal-on-scroll">
            <span class="card-arrow pi pi-arrow-right"></span>
            <span [class]="'kb-icon kb-icon-' + c.icon + ' mb-3 !size-5 text-primary transition-transform duration-200 group-hover:scale-115'"></span>
            <h3 class="mt-0 mb-1.5 pr-6 text-lg font-semibold">{{ lang.t(c.title) }}</h3>
            <p class="m-0 text-muted-color">{{ lang.t(c.text) }}</p>
          </a>
        }
      </div>
    </main>
  `,
})
export class Home {
  protected readonly lang = inject(LangService);
  protected readonly stages = STAGES;
  protected readonly more = MORE;

  constructor() {
    const title = inject(Title);
    const meta = inject(Meta);
    effect(() => {
      title.setTitle(this.lang.t('siteTitle'));
      meta.updateTag({ name: 'description', content: this.lang.t('description') });
    });
  }
}
