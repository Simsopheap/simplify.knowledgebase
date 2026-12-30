import { Component, effect, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { LangService } from '../core/lang.service';
import { LINKS } from '../core/links';
import { lessMotion } from '../core/motion';
import { CARD_FEATURES, FEATURE_GROUPS, PLANS, Plan } from '../core/plans';
import { StatsService } from '../core/stats.service';

/**
 * PLANS & PRICING: the three plans with a Monthly / Annually switch, what each includes, and who to ask.
 * Motion: the plans come in one after another and the popular one rises; the switch's green pill slides and the prices
 * swap; the table and the contacts appear on scroll.
 */
@Component({
  selector: 'app-pricing',
  template: `
    <div class="page-in">
      <div class="bg-surface-50 px-4 pt-10 pb-12 sm:px-8 dark:bg-surface-950">
        <header class="mx-auto max-w-5xl text-center">
          <h1 class="mt-0 mb-2 animate-fade-up text-3xl font-bold tracking-tight sm:text-4xl">{{ lang.t('pricing') }}</h1>
          <p class="mt-0 mb-6 animate-fade-up text-lg text-muted-color [animation-delay:60ms]">{{ lang.t('pricingText') }}</p>
          <!-- PAYING: by the month or for a year; it changes the three prices -->
          <div role="group" [attr.aria-label]="lang.t('pricing')" class="relative isolate inline-flex animate-fade-up rounded-full bg-surface-0 p-1 shadow-sm [animation-delay:120ms] dark:bg-surface-800">
            <button #month type="button" [class]="switchClass(!annual())" [attr.aria-pressed]="!annual()" (click)="pay(false, year, month)">
              <span [class]="pillClass(!annual())"></span>{{ lang.t('prMonthly') }}
            </button>
            <button #year type="button" [class]="switchClass(annual())" [attr.aria-pressed]="annual()" (click)="pay(true, month, year)">
              <span [class]="pillClass(annual())"></span>{{ lang.t('prAnnually') }} <span class="text-xs">({{ lang.t('prSave') }})</span>
            </button>
          </div>
        </header>

        <!-- THE PLANS: one panel, the popular plan raised out of it in green. The four rows (price, name, list, button)
             are shared by the three plans (subgrid), so they line up. On a phone: one card under the other. -->
        <div class="mx-auto mt-8 grid max-w-6xl animate-fade-up gap-5 [animation-delay:160ms] md:mt-20 md:mb-16 md:grid-cols-3 md:grid-rows-[auto_auto_1fr_auto] md:gap-0 md:rounded-3xl md:bg-surface-0 md:shadow-[0_20px_50px_-30px_rgb(15_23_42/0.35)] md:dark:bg-surface-900">
          @for (p of plans; track p.name; let i = $index) {
            <section [class]="cardClass(p)" [style.--i]="i" [attr.aria-labelledby]="'plan-' + i">
              @if (p.popular) {
                <span class="absolute top-4 right-4 rounded-full bg-white/20 px-3 py-0.5 text-xs font-semibold">{{ lang.t('prPopular') }}</span>
              }
              <div>
                <p class="m-0 flex flex-wrap items-baseline gap-x-2">
                  <!-- @for (not plain text): a new price is a new element, so its motion plays -->
                  @for (price of [annual() ? p.annually : p.monthly]; track price) {
                    <!-- the whole number big, "$" and the cents small at its top; Inter in Khmer too, so the digits look the same -->
                    <b [class]="'inline-flex animate-swap items-baseline font-[Inter] leading-none font-bold tracking-tight tabular-nums ' + (p.popular ? 'text-white' : 'text-primary-700 dark:text-primary-400')" data-price><span class="relative -top-4 mr-0.5 text-xl leading-none font-semibold">$</span><span class="text-5xl leading-none">{{ whole(price) }}</span><span class="relative -top-4 text-xl leading-none font-semibold">{{ cents(price) }}</span></b>
                  }
                  @if (annual()) {
                    <s [class]="'animate-fade-in font-[Inter] text-sm tabular-nums ' + (p.popular ? 'text-white/75' : 'text-muted-color')">{{ money(p.monthly) }}</s>
                  }
                  <span [class]="'text-sm md:max-lg:basis-full ' + softClass(p)">{{ lang.t('prPerMonth') }}</span>
                </p>
                <p [class]="'mt-2 mb-0 text-sm ' + softClass(p)">
                  @if (annual()) {
                    {{ lang.t('prBilledYear') }} <span [class]="'font-[Inter] font-semibold tabular-nums ' + (p.popular ? 'text-white' : 'text-color')">{{ money(yearTotal(p)) }}</span>
                  } @else {
                    {{ lang.t('prBilledMonth') }}
                  }
                </p>
              </div>
              <div class="mt-5">
                <h2 [id]="'plan-' + i" class="m-0 text-2xl font-bold">{{ p.name }}</h2>
                <p [class]="'mt-1.5 mb-0 flex items-start gap-2 leading-5 font-semibold text-balance ' + (lang.lang() === 'km' ? 'text-[0.8125rem] xl:text-sm ' : 'text-sm ') + (p.popular ? 'text-amber-100' : 'text-amber-700 dark:text-amber-400')">
                  <i [class]="'pi ' + p.icon + ' text-base leading-5!' + (p.popular ? ' text-amber-300' : '')" aria-hidden="true"></i>{{ p.text[lang.lang()] }}
                </p>
              </div>
              <ul class="mt-5 mb-7 flex list-none flex-col gap-2.5 p-0 text-sm">
                @for (x of included(i); track x.text; let first = $first, n = $index) {
                  <li class="flex items-start gap-2.5">
                    <span [style.--i]="n" [class]="'animate-pop stagger mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full ' + (p.popular ? 'bg-white/25' : 'bg-primary-100 text-primary-700 dark:bg-primary-500/15 dark:text-primary-300')" aria-hidden="true">
                      <i class="pi pi-check text-[0.6rem]"></i>
                    </span>
                    <span [class]="'text-pretty ' + (first || x.top ? 'font-semibold' : '')"
                      >{{ keep(x.text) }}
                      @if (x.top) {
                        <span [class]="'mt-1 block text-[0.8125rem] leading-5 font-normal ' + softClass(p)">{{ keep(x.top) }}</span>
                      }
                    </span>
                  </li>
                }
              </ul>
              <a
                [href]="links.signUp"
                (click)="stats.event('signup-' + p.name.toLowerCase())"
                target="_blank"
                rel="noopener"
                [attr.aria-label]="lang.t('prSignUp') + ': ' + p.name"
                [class]="'btn-shine w-full rounded-full px-5 py-1.5 text-center text-sm leading-6 font-semibold no-underline transition duration-200 ease-out-soft hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-[0.98] ' + (p.popular ? 'bg-teal-100 text-teal-800 [--shine:var(--color-teal-300)] hover:bg-teal-50' : 'bg-primary-100 text-primary-700 hover:bg-primary-200 dark:bg-primary-500/15 dark:text-primary-300 dark:hover:bg-primary-500/25')"
                >{{ lang.t('prSignUp') }}</a
              >
            </section>
          }
        </div>
        <p class="mt-6 mb-0 text-center text-sm text-muted-color">
          {{ lang.t('prVat') }}
          <a [href]="links.pricing" (click)="stats.event('official-pricing')" target="_blank" rel="noopener">{{ lang.t('prOfficial') }}</a>
        </p>
      </div>

      <div class="mx-auto max-w-6xl px-4 pb-10 sm:px-8">
      <!-- Soft look: no box; a rounded bar with a double border for the plan names (its green is a layer on the page's colour, so no row shows
           behind its round corners), light lines between the rows, the group names in green.
           The page scrolls, not the table: the title and the plan names stay at the top while the rows are read, until the
           table ends. No box with its own scrolling here, or they would stick to that box. Phones (also held sideways):
           only the plan names stay, to leave room for the rows; no sideways scroll, a feature's name is on its own line above
           its three marks (each row a grid; the roles keep it a table for screen readers). -->
      <div class="mt-9">
      <h2 class="reveal-on-scroll m-0 flex h-15 items-center bg-surface-0 text-xl font-bold md:[@media(min-height:500px)]:sticky md:[@media(min-height:500px)]:top-0 md:[@media(min-height:500px)]:z-20 dark:bg-surface-900">{{ lang.t('prCompare') }}</h2>
      <div class="reveal-on-scroll relative">
        <table role="table" [attr.aria-label]="lang.t('prCompare')" class="w-full border-separate border-spacing-0 text-left max-md:block">
          <thead role="rowgroup" class="sticky top-0 z-10 max-md:block md:[@media(min-height:500px)]:top-[calc(3.75rem-1px)]">
            <tr role="row" class="max-md:grid max-md:grid-cols-3">
              <th role="columnheader" scope="col" class="isolate bg-surface-0 before:absolute before:inset-x-0 before:top-0.5 before:bottom-0 before:-z-10 before:border-y-4 before:border-double before:border-primary-200 before:bg-primary-50 dark:bg-surface-900 dark:before:border-primary-500/35 dark:before:bg-primary-500/10 px-4 py-3 font-semibold before:rounded-l-xl before:border-l-4 max-md:sr-only md:relative">{{ lang.t('prFeature') }}</th>
              @for (p of plans; track p.name) {
                <th role="columnheader" scope="col" [class]="'relative isolate bg-surface-0 before:absolute before:inset-x-0 before:top-0.5 before:bottom-0 before:-z-10 before:border-y-4 before:border-double before:border-primary-200 before:bg-primary-50 dark:bg-surface-900 dark:before:border-primary-500/35 dark:before:bg-primary-500/10 px-1 py-3 text-center font-semibold last:before:rounded-r-xl last:before:border-r-4 max-md:text-sm max-md:nth-2:before:rounded-l-xl max-md:nth-2:before:border-l-4 md:w-32 md:px-3 ' + (p.popular ? 'text-primary-700 dark:text-primary-400' : '')">{{ p.name }}</th>
              }
            </tr>
          </thead>
          <tbody role="rowgroup" class="max-md:block">
            <tr role="row" class="max-md:grid max-md:grid-cols-3">
              <th role="rowheader" scope="row" class="px-4 py-2.5 font-normal max-md:col-span-3 max-md:pb-0">{{ lang.t('prLimit') }}</th>
              @for (p of plans; track p.name) {
                <td role="cell" class="px-1 py-2.5 text-center font-semibold md:px-3">{{ count(p.transactions) }}</td>
              }
            </tr>
            @for (g of groups; track g.title) {
              <tr role="row" class="max-md:grid max-md:grid-cols-3">
                <th role="rowheader" scope="colgroup" colspan="4" class="px-4 pt-7 pb-2 text-sm font-semibold text-primary-700 max-md:col-span-3 dark:text-primary-400">{{ lang.t(g.title) }}</th>
              </tr>
              @for (f of g.features; track f.name.en) {
                <tr role="row" class="max-md:grid max-md:grid-cols-3">
                  <th role="rowheader" scope="row" class="border-t border-surface-100 px-4 py-2.5 font-normal max-md:col-span-3 max-md:pb-0 dark:border-surface-800">{{ f.name[lang.lang()] }}</th>
                  @for (p of plans; track p.name; let i = $index) {
                    <td role="cell" class="px-1 py-2.5 text-center md:border-t md:border-surface-100 md:px-3 md:dark:border-surface-800">
                      @if (i >= f.from) {
                        <i class="pi pi-check text-primary" aria-hidden="true"></i><span class="sr-only">{{ lang.t('prYes') }}</span>
                      } @else {
                        <span class="text-muted-color" aria-hidden="true">–</span><span class="sr-only">{{ lang.t('prNo') }}</span>
                      }
                    </td>
                  }
                </tr>
              }
            }
          </tbody>
        </table>
      </div>
      </div>

      <section class="reveal-on-scroll mt-10 rounded-xl border border-surface-200 p-6 dark:border-surface-700">
        <h2 class="mt-0 mb-1 text-xl font-bold">{{ lang.t('prAskTitle') }}</h2>
        <p class="mt-0 mb-4 text-muted-color">{{ lang.t('prAskText') }}</p>
        <ul class="m-0 flex list-none flex-wrap gap-x-8 gap-y-3 p-0">
          <li><i class="pi pi-telegram mr-2 text-primary" aria-hidden="true"></i><a [href]="links.telegram" (click)="stats.event('telegram')" target="_blank" rel="noopener">{{ lang.t('prDemo') }}</a></li>
          <li class="whitespace-nowrap"><i class="pi pi-phone mr-2 text-primary" aria-hidden="true"></i><a href="tel:+85570233966">070 233 966</a> / <a href="tel:+85577233966">077 233 966</a></li>
          <li><i class="pi pi-envelope mr-2 text-primary" aria-hidden="true"></i><a href="mailto:info@localizebook.com">info&#64;localizebook.com</a></li>
        </ul>
      </section>
      </div>
    </div>
  `,
})
export class Pricing {
  protected readonly lang = inject(LangService);
  protected readonly links = LINKS;
  protected readonly stats = inject(StatsService);
  protected readonly plans = PLANS;
  protected readonly groups = FEATURE_GROUPS;
  /** paying for a year (the lower price) is shown first */
  protected readonly annual = signal(true);

  constructor() {
    const title = inject(Title);
    const meta = inject(Meta);
    effect(() => {
      title.setTitle(`${this.lang.t('pricing')} | ${this.lang.t('siteTitle')}`);
      meta.updateTag({ name: 'description', content: this.lang.t('pricingText') });
    });
  }

  /** Sets how to pay; the green pill slides over from the button it was on (straight there with less motion). */
  protected pay(annual: boolean, from: HTMLElement, to: HTMLElement): void {
    if (annual === this.annual()) return;
    this.annual.set(annual);
    if (lessMotion()) return;
    to.querySelector('span')?.animate(
      [
        { left: from.offsetLeft - to.offsetLeft + 'px', width: from.offsetWidth + 'px' },
        { left: '0', width: to.offsetWidth + 'px' },
      ],
      { duration: 320, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    );
  }

  /** $11, $8.80 */
  protected money(n: number): string {
    return '$' + (Number.isInteger(n) ? n : n.toFixed(2));
  }
  /** 17.6 is shown as "17" and ".60"; a whole price has no cents */
  protected whole(n: number): string {
    return String(Math.floor(n));
  }
  protected cents(n: number): string {
    return Number.isInteger(n) ? '' : n.toFixed(2).slice(-3);
  }
  /** 8.8 x 12 is 105.60000000000001 in floating point: rounded to cents */
  protected yearTotal(p: Plan): number {
    return Math.round(p.annually * 1200) / 100;
  }
  protected count(n: number): string {
    return n.toLocaleString('en-US');
  }
  /** "E-Filing" never breaks after its hyphen: a non-breaking one (U+2011) */
  protected keep(s: string): string {
    return s.replaceAll('E-Filing', 'E\u2011Filing');
  }
  /** The list on a card: the transactions, the plan before it with its best features, then what this plan adds. */
  protected included(i: number): { text: string; top?: string }[] {
    const l = this.lang.lang();
    return [
      { text: this.count(PLANS[i].transactions) + ' ' + this.lang.t('prTransactions') },
      ...(i ? [{ text: this.lang.t('prEverything') + ' ' + PLANS[i - 1].name, top: PLANS[i - 1].top?.[l] }] : []),
      ...CARD_FEATURES.filter((f) => f.from === i).map((f) => ({ text: f.name[l] })),
    ];
  }
  /** The popular card is 2.5rem taller at both ends; its padding gives that back, so its rows stay level with the others. */
  protected cardClass(p: Plan): string {
    return (
      'relative flex flex-col rounded-3xl px-6 md:row-span-4 md:grid md:grid-rows-subgrid lg:px-8 ' +
      (p.popular
        ? 'animate-rise stagger transition-[translate] duration-300 ease-out-soft hover:-translate-y-1 bg-linear-to-b from-primary-700 to-teal-700 pt-14 pb-7 text-white shadow-[0_24px_40px_-16px] shadow-primary-700/45 md:-my-10 md:pt-18 md:pb-18'
        : 'animate-fade-up stagger bg-surface-0 py-7 shadow-sm md:bg-transparent md:py-8 md:shadow-none dark:bg-surface-900 md:dark:bg-transparent')
    );
  }
  protected softClass(p: Plan): string {
    return p.popular ? 'text-white/90' : 'text-muted-color';
  }
  protected switchClass(on: boolean): string {
    return 'relative cursor-pointer rounded-full border-0 bg-transparent px-4 py-1.5 font-medium transition-colors duration-300 ' + (on ? 'text-primary-contrast' : 'text-color hover:text-primary');
  }
  /** behind both words (-z-10 inside the switch), so it can pass under the other one */
  protected pillClass(on: boolean): string {
    return 'absolute inset-y-0 left-0 -z-10 w-full rounded-full bg-primary ' + (on ? '' : 'invisible');
  }
}
