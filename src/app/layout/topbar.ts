import { Component, ElementRef, afterRenderEffect, computed, inject, output, signal, untracked, viewChildren } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Button } from 'primeng/button';
import { Lang } from '../core/i18n';
import { LangService } from '../core/lang.service';
import { LINKS } from '../core/links';
import { StatsService } from '../core/stats.service';
import { ThemeService } from '../core/theme.service';
import { SearchTrigger } from '../search/search-trigger';

/** TOP BAR: logo, Guide, What's new, Video guides, Plans & Pricing; Quick Search and Login (only their icons on a phone), language, theme. */
@Component({
  selector: 'app-topbar',
  host: { '(document:click)': 'langOpen.set(false)', '(document:keydown.escape)': 'langOpen.set(false)' },
  imports: [RouterLink, Button, SearchTrigger],
  template: `
    <!-- h-15 includes the bottom border: the bar is exactly 3.75rem at every zoom (a 1px border is drawn rounded to
         whole screen pixels, so outside the height it would change the bar's height and the menu's fit) -->
    <header class="relative z-40 h-15 border-b border-surface-200 bg-[var(--p-content-background)] dark:border-surface-800">
      <div class="flex h-full items-center gap-1 px-3 sm:gap-2 sm:px-4">
        @if (isDocs()) {
          <!-- buttonProps: PrimeNG 21 writes autofocus="true" when autofocus is unset; a real false stops it -->
          <p-button [buttonProps]="{ autofocus: false }" icon="pi pi-bars" [text]="true" severity="secondary" class="lg:hidden" [ariaLabel]="lang.t('menu')" (onClick)="menu.emit()" />
        }
        <!-- one line at every width; the smallest phones show the logo only (guide pages sooner: they have the menu button) -->
        <a [routerLink]="lang.link('')" class="mr-1 flex shrink-0 items-center gap-2 font-bold whitespace-nowrap text-color no-underline sm:mr-3">
          <img src="img/logo-help.svg" alt="Simplify Help" width="32" height="32" class="size-8" />
          <span [class]="'text-[1.05rem] ' + (isDocs() ? 'max-[399px]:hidden' : 'max-[359px]:hidden')">{{ lang.t('siteTitle') }}</span>
        </a>
        <!-- the open one is green, with a line on the header's bottom edge that slides to it when you change -->
        <nav class="relative hidden items-center gap-1 self-stretch sm:flex">
          <a
            #navLink
            [routerLink]="lang.link('docs/getting-started')"
            [class]="navClass(0)"
            [attr.aria-current]="active() === 0 ? 'page' : null"
            >{{ lang.t('guide') }}</a
          >
          <a
            #navLink
            [routerLink]="lang.link('whats-new')"
            [class]="navClass(1)"
            [attr.aria-current]="active() === 1 ? 'page' : null"
            >{{ lang.t('whatsNew') }}</a
          >
          <!-- only where the bar has room: Video guides from 1150px, Plans & Pricing from lg (the Home page cards and Quick Search open them everywhere) -->
          <a
            #navLink
            [routerLink]="lang.link('videos')"
            [class]="navClass(2) + ' max-[1150px]:hidden'"
            [attr.aria-current]="active() === 2 ? 'page' : null"
            >{{ lang.t('videos') }}</a
          >
          <a
            #navLink
            [routerLink]="lang.link('pricing')"
            [class]="navClass(3) + ' max-lg:hidden'"
            [attr.aria-current]="active() === 3 ? 'page' : null"
            >{{ lang.t('pricing') }}</a
          >
          <span
            class="pointer-events-none absolute -bottom-px h-0.5 rounded-full bg-primary"
            [class.transition-[left,width,opacity]]="barReady()"
            [class.duration-300]="barReady()"
            [class.ease-out]="barReady()"
            [style.left.px]="bar().left"
            [style.width.px]="bar().width"
            [style.opacity]="bar().width ? 1 : 0"
          ></span>
        </nav>
        <div class="flex-1"></div>
        <app-search-trigger class="mr-1" />
        <!-- LANGUAGE: the current flag and name; the menu lists both, the same page in each -->
        <div class="relative">
          <button
            type="button"
            class="flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-1.5 font-medium text-color transition-colors hover:bg-surface-100 dark:hover:bg-surface-800"
            [attr.aria-expanded]="langOpen()"
            aria-haspopup="menu"
            [attr.aria-label]="lang.t('language')"
            (click)="langOpen.set(!langOpen()); $event.stopPropagation()"
          >
            <!-- both flags load with the page, only the current one shows: the menu never opens with a blank flag -->
            @for (l of langs; track l) {
              <img [src]="'img/flags/' + l + '.svg'" [hidden]="l !== lang.lang()" alt="" width="21" height="14" class="h-3.5 w-[1.3125rem] rounded-[3px] shadow-[0_0_0_1px_rgb(0_0_0/0.12)]" />
            }
            <span class="hidden md:inline" [attr.lang]="lang.lang()">{{ names[lang.lang()] }}</span>
            <i class="pi pi-chevron-down text-[0.65rem] text-muted-color transition-transform" [class.rotate-180]="langOpen()"></i>
          </button>
          @if (langOpen()) {
            <div role="menu" class="animate-fade-in absolute top-full right-0 z-50 mt-1.5 w-36 rounded-lg border border-surface-200 bg-surface-0 p-1 text-sm shadow-lg dark:border-surface-700 dark:bg-surface-900">
              @for (l of langs; track l) {
                <a
                  role="menuitemradio"
                  [attr.aria-checked]="l === lang.lang()"
                  [routerLink]="lang.link(lang.path(), l)"
                  (click)="langOpen.set(false)"
                  [class]="'flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-color no-underline transition-colors hover:bg-surface-100 dark:hover:bg-surface-800 ' + (l === lang.lang() ? 'font-semibold' : '')"
                >
                  <img [src]="'img/flags/' + l + '.svg'" alt="" width="21" height="14" class="h-3.5 w-[1.3125rem] rounded-[3px] shadow-[0_0_0_1px_rgb(0_0_0/0.12)]" />
                  <span class="flex-1" [attr.lang]="l">{{ names[l] }}</span>
                  @if (l === lang.lang()) {
                    <i class="pi pi-check text-xs text-primary"></i>
                  }
                </a>
              }
            </div>
          }
        </div>
        <p-button [buttonProps]="{ autofocus: false }"
          [icon]="theme.dark() ? 'pi pi-sun' : 'pi pi-moon'"
          [text]="true"
          [rounded]="true"
          severity="secondary"
          [ariaLabel]="theme.dark() ? lang.t('lightMode') : lang.t('darkMode')"
          (onClick)="theme.toggle()"
        />
        <!-- LOGIN: a plain link to the app's sign-in page (this site does not know who is signed in) -->
        <a
          [href]="urls.login"
          (click)="stats.event('login')"
          target="_blank"
          rel="noopener"
          [attr.aria-label]="lang.t('loginSimplify')"
          [title]="lang.t('loginSimplify')"
          class="flex h-9 shrink-0 items-center gap-2 rounded-lg bg-primary px-2.5 font-semibold whitespace-nowrap text-primary-contrast no-underline transition-colors hover:bg-primary-emphasis md:px-3.5"
        >
          <i class="pi pi-sign-in text-sm" aria-hidden="true"></i><span class="hidden md:inline">{{ lang.t('login') }}</span>
        </a>
      </div>
    </header>
  `,
})
export class Topbar {
  protected readonly lang = inject(LangService);
  protected readonly theme = inject(ThemeService);
  protected readonly urls = LINKS;
  protected readonly stats = inject(StatsService);
  readonly menu = output<void>();
  protected readonly langOpen = signal(false);
  protected readonly langs: Lang[] = ['en', 'km'];
  /** Each language in its own words */
  protected readonly names: Record<Lang, string> = { en: 'English', km: 'ខ្មែរ' };
  /** Guide pages: the menu (and its search box) is on the left; on a phone it opens from the menu button. */
  protected readonly isDocs = computed(() => this.lang.path().startsWith('docs'));

  /** The open top menu: 0 Guide, 1 What's new, 2 Video guides, 3 Plans & Pricing, -1 none (home page). */
  protected readonly active = computed(() => {
    const p = this.lang.path();
    return p.startsWith('docs') ? 0 : p.startsWith('whats-new') ? 1 : p === 'videos' ? 2 : p === 'pricing' ? 3 : -1;
  });
  private readonly links = viewChildren<ElementRef<HTMLElement>>('navLink');
  /** The underline: under the text of the open menu (its padding left out). */
  protected readonly bar = signal({ left: 0, width: 0 });
  /** No slide the first time it is placed, only when the menu changes. */
  protected readonly barReady = signal(false);

  constructor() {
    afterRenderEffect(() => {
      const i = this.active();
      const el = this.links()[i]?.nativeElement;
      const place = () => {
        const pad = 12;
        // untracked: reading the bar here must not make the effect depend on it (on the home page that set it again
        // on every render: Angular's infinite change detection error, NG0103); and only set it when it moved
        const cur = untracked(this.bar);
        const next = el?.offsetWidth ? { left: el.offsetLeft + pad, width: el.offsetWidth - 2 * pad } : { left: cur.left, width: 0 };
        if (next.left !== cur.left || next.width !== cur.width) this.bar.set(next);
      };
      place();
      if (!this.barReady()) {
        // the fonts change the width of the words: place it again once they are in, then let it slide
        document.fonts?.ready.then(() => {
          place();
          requestAnimationFrame(() => this.barReady.set(true));
        });
      }
    });
  }

  protected navClass(i: number): string {
    const base = 'rounded-lg px-3 py-1.5 font-medium whitespace-nowrap no-underline transition-colors hover:bg-surface-100 dark:hover:bg-surface-800 ';
    return base + (this.active() === i ? 'text-primary' : 'text-color');
  }
}
