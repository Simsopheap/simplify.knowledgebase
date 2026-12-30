import { Component, computed, effect, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Button } from 'primeng/button';
import { LangService } from '../core/lang.service';
import { LINKS } from '../core/links';
import { StatsService } from '../core/stats.service';
import { TextKey } from '../core/i18n';
import { SearchTrigger } from '../search/search-trigger';

interface Card {
  step?: number;
  /** a stage's colour (as the app's Home page) and its PrimeIcons icon */
  tone?: 'monthly' | 'posting' | 'toi';
  pi?: string;
  icon: string;
  title: TextKey;
  text: TextKey;
  path: string;
}

const STAGES: Card[] = [
  { step: 1, tone: 'monthly', pi: 'pi-calendar', icon: 'monthly-tax', title: 'monthlyTax', text: 'monthlyTaxText', path: 'docs/monthly-tax' },
  { step: 2, tone: 'posting', pi: 'pi-book', icon: 'prepare-posting', title: 'preparePosting', text: 'preparePostingText', path: 'docs/prepare-posting' },
  { step: 3, tone: 'toi', pi: 'pi-briefcase', icon: 'tax-on-income', title: 'toi', text: 'toiText', path: 'docs/tax-on-income' },
];
const MORE: Card[] = [
  { icon: 'reports', title: 'reports', text: 'reportsText', path: 'docs/reports' },
  { icon: 'contacts-and-lists', title: 'contacts', text: 'contactsText', path: 'docs/contacts-and-lists' },
  { icon: 'settings', title: 'settings', text: 'settingsText', path: 'docs/settings' },
  { icon: 'integrations', title: 'integrations', text: 'integrationsText', path: 'docs/integrations' },
  { icon: 'faq', title: 'faq', text: 'faqText', path: 'docs/faq' },
  { icon: 'glossary', title: 'glossary', text: 'glossaryText', path: 'docs/glossary' },
  { icon: 'videos', title: 'videos', text: 'videosCard', path: 'videos' },
  { icon: 'pricing', title: 'pricing', text: 'pricingCard', path: 'pricing' },
];

/**
 * HOME: "How can we help?", how Simplify works (the three stages as the app's chevron bar), and more help.
 * Motion: opacity and movement only, short, ease-out; off when the device asks for less motion (styles.css).
 */
@Component({
  selector: 'app-home',
  imports: [RouterLink, Button, NgTemplateOutlet, SearchTrigger],
  template: `
    <header class="hero-bg relative overflow-hidden pt-12 pb-6 text-center">
      <div aria-hidden="true" class="hero-glow"></div>
      <!-- Tech pattern behind the title: a fine grid, circuit traces with nodes and data pulses running along them,
           mirrored left and right, fading out towards the middle and the edges (styles.css: .hero-tech) -->
      <div aria-hidden="true" class="hero-tech">
        <svg viewBox="0 0 1440 560" preserveAspectRatio="xMidYMid slice">
          <g id="hero-traces">
            <g class="hero-tech-lines">
              <path d="M0 110 H170 L210 150 H360" />
              <path d="M0 290 H110 L150 250 H290 L330 290 H430" />
              <path d="M0 450 H190 L230 410 H340" />
              <path d="M70 0 V60 L110 100 H250" />
              <path d="M150 560 V500 L190 460 H260" />
              <path d="M260 200 H400 L440 160 H500" />
              <path d="M220 350 H380 L420 390 H470" />
            </g>
            <g class="hero-tech-pulses">
              <path pathLength="100" d="M0 110 H170 L210 150 H360" />
              <path pathLength="100" d="M0 290 H110 L150 250 H290 L330 290 H430" />
              <path pathLength="100" d="M0 450 H190 L230 410 H340" />
              <path pathLength="100" d="M70 0 V60 L110 100 H250" />
            </g>
            <g class="hero-tech-nodes">
              <circle cx="360" cy="150" r="4" /><circle cx="430" cy="290" r="4" /><circle cx="340" cy="410" r="4" />
              <circle cx="250" cy="100" r="4" /><circle cx="260" cy="460" r="4" /><circle cx="500" cy="160" r="4" />
              <circle cx="470" cy="390" r="4" /><circle cx="260" cy="200" r="3" /><circle cx="220" cy="350" r="3" />
              <rect x="276" y="236" width="28" height="28" rx="5" /><rect x="96" y="436" width="28" height="28" rx="5" />
            </g>
          </g>
          <use href="#hero-traces" transform="translate(1440 0) scale(-1 1)" />
        </svg>
      </div>
      <!-- The app on a laptop as the title's background (soft, fading out, a wash of the page colour behind the
           words); the title in the middle; every tax Simplify handles as a card on each side (styles.css:
           .hero-showcase, .hero-laptop) -->
      <div class="hero-showcase">
        <div aria-hidden="true" class="hero-laptop">
          <div class="hero-laptop-screen">
            <img src="img/hero-dashboard.png" alt="" decoding="async" width="1918" height="860" />
          </div>
          <div class="hero-laptop-base"></div>
        </div>
        <div aria-hidden="true" class="hero-cards hero-cards-left">
          @for (t of taxes.slice(0, 5); track t.name.en; let i = $index) {
            <ng-container *ngTemplateOutlet="taxCard; context: { $implicit: t, i: i }" />
          }
        </div>
        <div class="hero-text px-4 text-center">
          <h1 class="hero-title mt-0 mb-3 animate-fade-up text-4xl font-bold tracking-tight lg:text-5xl">{{ lang.t('heroTitle') }}</h1>
          <p class="mx-auto mt-0 mb-7 max-w-xl animate-fade-up text-lg text-muted-color [animation-delay:80ms]">{{ lang.t('heroText') }}</p>
          <!-- Quick Search, big, under the title: the same panel as the top bar's button -->
          <app-search-trigger [big]="true" class="mx-auto mb-6 block max-w-md animate-fade-up [animation-delay:120ms]" />
          <div class="flex animate-fade-up flex-wrap items-center justify-center gap-3 [animation-delay:160ms]">
            <p-button size="small" [buttonProps]="{ autofocus: false }" [label]="lang.t('start')" icon="pi pi-arrow-right" iconPos="right" [routerLink]="lang.link('docs/getting-started')" />
            <a [href]="links.login" (click)="stats.event('login')" target="_blank" rel="noopener" class="inline-flex items-center gap-2 rounded-md border border-primary bg-[var(--p-content-background)] px-2.5 py-2 text-sm font-medium text-primary no-underline transition-colors hover:bg-primary-50 dark:hover:bg-primary-950">
              <i class="pi pi-sign-in text-sm" aria-hidden="true"></i>{{ lang.t('loginSimplify') }}
            </a>
          </div>
        </div>
        <div aria-hidden="true" class="hero-cards hero-cards-right">
          @for (t of taxes.slice(5); track t.name.en; let i = $index) {
            <ng-container *ngTemplateOutlet="taxCard; context: { $implicit: t, i: i + 5 }" />
          }
        </div>
        <!-- Phones and tablets: the taxes as a tag banner, not cards: two rows of pill tags sliding sideways in
             opposite directions, each row drawn twice so the loop has no gap (styles.css: .hero-ticker) -->
        <div aria-hidden="true" class="hero-ticker">
          @for (row of tickerRows; track $index; let odd = $odd) {
            <div class="hero-ticker-row" [class.hero-ticker-reverse]="odd">
              <div class="hero-ticker-track">
                @for (copy of [0, 1]; track copy) {
                  @for (t of row; track t.name.en) {
                    <span [class]="'hero-tag tone-' + t.tone" [class.hero-tag-copy]="copy === 1">
                      <i [class]="'pi ' + t.icon"></i>
                      {{ t.name[lang.lang()] }}
                      @if (t.code) {
                        <small>{{ t.code }}</small>
                      }
                    </span>
                  }
                }
              </div>
            </div>
          }
        </div>
      </div>
      <ng-template #taxCard let-t let-i="i">
        <div class="hero-card" [class]="'hero-card tone-' + t.tone" [style.--i]="i">
          <span class="hero-card-icon"><i [class]="'pi ' + t.icon"></i></span>
          <span class="hero-card-text">
            <b>{{ t.name[lang.lang()] }}</b>
            <small>{{ t.code ? t.code + ' · ' : '' }}{{ t.yearly ? lang.t('taxYearly') : lang.t('taxMonthly') }}</small>
          </span>
        </div>
      </ng-template>
    </header>
    <main class="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
      <h2 class="reveal-on-scroll mt-10 mb-4 text-xl font-bold">{{ lang.t('stagesTitle') }}</h2>
      <!-- HOW SIMPLIFY WORKS, as the app's Home page: the three stages as one chevron bar, each in its stage colour
           (orange, indigo, teal) with a "01 STEP" chevron at its point. Each stage has a faint pattern of its work
           (calendar days, ledger rows, the year's bars) that drifts slowly, and a light runs through 1, 2, 3 in turn
           (styles.css: .flow-*). Stacked as rounded cards on phones. -->
      <nav class="flow" [attr.aria-label]="lang.t('stagesTitle')">
        @for (c of stages; track c.path; let i = $index) {
          <a [routerLink]="lang.link(c.path)" [class]="'flow-stage tone-' + c.tone" [style.--i]="i">
            <span aria-hidden="true" class="flow-pattern"></span>
            <span class="flow-body">
              <!-- The step's work, drawn and played on a 6 s loop (styles.css: .sm-*); stands still when less motion is asked -->
              <svg aria-hidden="true" class="flow-motif" viewBox="0 0 96 56" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
                @switch (c.step) {
                  @case (1) {
                    <!-- Monthly Tax: the days of the month tick by, then the monthly return gets its check -->
                    <rect x="2" y="6" width="52" height="46" rx="5" /><path d="M2 16h52M14 2v8M42 2v8" />
                    @for (d of days; track d) {
                      <rect class="sm-day" [attr.x]="7 + (d % 5) * 9.4" [attr.y]="21 + floor(d / 5) * 10" width="6" height="6" rx="1.5" [style.--d]="d" />
                    }
                    <path class="sm-flow" d="M58 30h6" />
                    <rect x="68" y="8" width="26" height="40" rx="3" /><path d="M73 16h12M73 22h16M73 28h9" />
                    <circle cx="81" cy="39" r="5" /><path class="sm-check" d="M78.5 39l2 2 3.5-4" pathLength="1" />
                  }
                  @case (2) {
                    <!-- Bookkeeping: entries slide into the ledger, its rows fill, then the month is locked -->
                    @for (e of [0, 1, 2]; track e) {
                      <path class="sm-entry" [attr.d]="'M2 ' + (17 + e * 11) + 'h14'" [style.--d]="e" />
                    }
                    <path d="M24 10q10-4 18 0v40q-8-4-18 0zM42 10q8-4 18 0v40q-10-4-18 0z" />
                    @for (r of [0, 1, 2, 3]; track r) {
                      <path class="sm-row" [attr.d]="'M28 ' + (19 + r * 8) + 'h10M46 ' + (19 + r * 8) + 'h10'" [style.--d]="r" />
                    }
                    <g class="sm-lock">
                      <rect x="72" y="28" width="20" height="16" rx="3" /><circle cx="82" cy="35" r="1.5" />
                      <path class="sm-shackle" d="M76 28v-5a6 6 0 0 1 12 0v5" />
                    </g>
                  }
                  @case (3) {
                    <!-- Tax on Income: twelve months build up, then the year's return is stamped -->
                    <path d="M2 50h56" />
                    @for (m of months; track m) {
                      <rect class="sm-bar" [attr.x]="4 + m * 4.4" [attr.y]="46 - m * 2.2" width="2" [attr.height]="4 + m * 2.2" rx="1" [style.--d]="m" />
                    }
                    <path class="sm-flow" d="M60 30h6" />
                    <rect x="70" y="6" width="24" height="44" rx="3" /><path d="M75 13h14M75 19h10M75 25h14M75 31h8" />
                    <g class="sm-stamp"><circle cx="82" cy="41" r="5.5" /><path d="M79.5 41l2 2 3.5-4" /></g>
                  }
                }
              </svg>
              <span class="flow-title"><span [class]="'pi ' + c.pi + ' flow-icon'"></span>{{ lang.t(c.title) }}</span>
              <span class="flow-text">{{ lang.t(c.text) }}</span>
            </span>
            <!-- The stage's chevron: its number over "STEP", in the stage gradient -->
            <span aria-hidden="true" class="flow-num"><b>0{{ c.step }}</b><small>{{ lang.t('step') }}</small></span>
          </a>
        }
      </nav>
      <h2 class="reveal-on-scroll mt-12 mb-4 text-xl font-bold">{{ lang.t('moreTitle') }}</h2>
      <!-- Compact cards; each has a line drawing of its topic in the bottom-right corner (green on hover) -->
      <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        @for (c of more; track c.path) {
          <a [routerLink]="lang.link(c.path)" class="help-card group reveal-on-scroll">
            <svg aria-hidden="true" class="help-motif" viewBox="0 0 120 80" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
              @switch (c.icon) {
                @case ('reports') {
                  <path d="M10 74h104" />
                  <rect x="22" y="52" width="12" height="22" rx="2" /><rect x="44" y="40" width="12" height="34" rx="2" />
                  <rect x="66" y="46" width="12" height="28" rx="2" /><rect x="88" y="24" width="12" height="50" rx="2" />
                  <path d="M20 40l24-14 22 8 30-22" stroke-dasharray="3 3" /><circle cx="96" cy="12" r="2.5" />
                }
                @case ('contacts-and-lists') {
                  <path d="M60 40L28 20M60 40L96 18M60 40L30 64M60 40L94 62" stroke-dasharray="2 3" />
                  <circle cx="60" cy="40" r="9" /><circle cx="60" cy="37" r="3" /><path d="M54 45a6 6 0 0 1 12 0" />
                  <circle cx="28" cy="20" r="6" /><circle cx="96" cy="18" r="6" /><circle cx="30" cy="64" r="6" /><circle cx="94" cy="62" r="6" />
                }
                @case ('settings') {
                  <path d="M14 20h92M14 40h92M14 60h92" />
                  <circle cx="40" cy="20" r="5" fill="var(--p-content-background)" /><circle cx="84" cy="40" r="5" fill="var(--p-content-background)" />
                  <circle cx="58" cy="60" r="5" fill="var(--p-content-background)" />
                }
                @case ('integrations') {
                  <rect x="6" y="24" width="30" height="32" rx="6" /><rect x="84" y="24" width="30" height="32" rx="6" />
                  <path d="M14 36h14M14 44h9M92 36h14M92 44h9" />
                  <path d="M40 30q20-16 40 0" /><path d="M74 25l6 5-7 3" />
                  <path d="M80 50q-20 16-40 0" /><path d="M46 55l-6-5 7-3" />
                }
                @case ('faq') {
                  <path d="M12 14h56a6 6 0 0 1 6 6v18a6 6 0 0 1-6 6H32l-10 8v-8h-10a6 6 0 0 1-6-6V20a6 6 0 0 1 6-6z" />
                  <path d="M54 52h48a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6h-6v7l-9-7H54a6 6 0 0 1-6-6v-8a6 6 0 0 1 6-6z" />
                  <path d="M34 24a6 6 0 1 1 6 6v3" /><circle cx="40" cy="38" r=".6" fill="currentColor" />
                  <path d="M60 62h34" stroke-dasharray="3 3" />
                }
                @case ('glossary') {
                  <text x="12" y="30" font-size="22" font-weight="700" fill="currentColor" stroke="none" font-family="Inter, sans-serif">Aa</text>
                  <text x="12" y="64" font-size="22" font-weight="700" fill="currentColor" stroke="none" font-family="'Kantumruy Pro', sans-serif">ក</text>
                  <path d="M50 18h56M50 26h40M50 52h56M50 60h30" /><path d="M10 42h100" stroke-dasharray="2 4" />
                }
                @case ('videos') {
                  <rect x="14" y="8" width="92" height="54" rx="6" /><path d="M53 25l18 10-18 10z" />
                  <path d="M14 72h30M52 72h54" stroke-dasharray="3 3" /><circle cx="48" cy="72" r="3" />
                }
                @case ('pricing') {
                  <rect x="8" y="24" width="28" height="44" rx="4" /><rect x="46" y="12" width="28" height="56" rx="4" /><rect x="84" y="24" width="28" height="44" rx="4" />
                  <path d="M15 34h14M53 24h14M91 34h14" /><path d="M15 44h9M15 51h9M53 36h9M53 43h9M53 50h9M91 44h9M91 51h9" stroke-dasharray="3 3" />
                  <path d="M56 60l3 3 6-6" />
                }
              }
            </svg>
            <div class="mb-1.5 flex items-center gap-2.5">
              <span class="help-icon"><span [class]="'kb-icon kb-icon-' + c.icon + ' !size-4'"></span></span>
              <h3 class="m-0 text-base font-semibold">{{ lang.t(c.title) }}</h3>
              <span class="pi pi-arrow-right stage-arrow ml-auto"></span>
            </div>
            <p class="relative m-0 max-w-[72%] text-base leading-relaxed text-muted-color">{{ lang.t(c.text) }}</p>
          </a>
        }
      </div>
    </main>
  `,
})
export class Home {
  /** Every tax Simplify handles, shown as cards around the hero laptop (5 on the left, 4 on the right). */
  protected readonly taxes = [
    { code: 'VAT', icon: 'pi-percentage', tone: 'green', name: { en: 'Value Added Tax', km: 'អាករលើតម្លៃបន្ថែម' } },
    { code: 'WHT', icon: 'pi-receipt', tone: 'blue', name: { en: 'Withholding Tax', km: 'ពន្ធកាត់ទុក' } },
    { code: 'ToS', icon: 'pi-users', tone: 'violet', name: { en: 'Tax on Salary', km: 'ពន្ធលើប្រាក់បៀវត្ស' } },
    { code: 'FBT', icon: 'pi-gift', tone: 'pink', name: { en: 'Fringe Benefit Tax', km: 'ពន្ធលើអត្ថប្រយោជន៍បន្ថែម' } },
    { code: '', icon: 'pi-calendar', tone: 'orange', name: { en: 'Prepayment of Profit Tax', km: 'ប្រាក់រំដោះពន្ធលើប្រាក់ចំណូល' } },
    { code: '', icon: 'pi-tag', tone: 'red', name: { en: 'Specific Tax', km: 'អាករពិសេស' } },
    { code: '', icon: 'pi-lightbulb', tone: 'amber', name: { en: 'Public Lighting Tax', km: 'អាករបំភ្លឺសាធារណៈ' } },
    { code: '', icon: 'pi-building', tone: 'cyan', name: { en: 'Accommodation Tax', km: 'អាករស្នាក់នៅ' } },
    { code: 'TOI', icon: 'pi-briefcase', tone: 'teal', yearly: true, name: { en: 'Tax on Income', km: 'ពន្ធលើប្រាក់ចំណូល' } },
  ] as const;
  /** The same taxes as the two rows of the small-screen tag banner. */
  protected readonly tickerRows = [this.taxes.slice(0, 5), this.taxes.slice(5)];

  protected readonly lang = inject(LangService);
  protected readonly links = LINKS;
  protected readonly stats = inject(StatsService);
  protected readonly stages = STAGES;
  protected readonly more = MORE;
  protected readonly days = Array.from({ length: 15 }, (_, i) => i);
  protected readonly months = Array.from({ length: 12 }, (_, i) => i);
  protected readonly floor = Math.floor;

  constructor() {
    const title = inject(Title);
    const meta = inject(Meta);
    effect(() => {
      title.setTitle(this.lang.t('siteTitle'));
      meta.updateTag({ name: 'description', content: this.lang.t('description') });
    });
  }
}
