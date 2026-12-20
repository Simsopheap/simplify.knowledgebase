import { Component, computed, inject, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Button } from 'primeng/button';
import { LangService } from '../core/lang.service';
import { ThemeService } from '../core/theme.service';
import { SearchBox } from '../search/search-box';

/** TOP BAR: logo, Guide, What's new; search (hidden on guide pages on a wide screen: the menu has one), language, theme. */
@Component({
  selector: 'app-topbar',
  imports: [RouterLink, RouterLinkActive, Button, SearchBox],
  template: `
    <header class="sticky top-0 z-40 border-b border-surface-200 bg-surface-0/85 backdrop-blur dark:border-surface-800 dark:bg-surface-950/85">
      <div class="flex h-15 items-center gap-2 px-3 sm:px-4">
        @if (isDocs()) {
          <!-- buttonProps: PrimeNG 21 writes autofocus="true" when autofocus is unset; a real false stops it -->
          <p-button [buttonProps]="{ autofocus: false }" icon="pi pi-bars" [text]="true" severity="secondary" class="lg:hidden" [ariaLabel]="lang.t('menu')" (onClick)="menu.emit()" />
        }
        <a [routerLink]="lang.link('')" class="mr-3 flex items-center gap-2 font-bold text-color no-underline">
          <img src="img/logo-192.png" alt="Simplify" width="32" height="32" class="size-8" />
          <span class="text-[1.05rem]">{{ lang.t('siteTitle') }}</span>
        </a>
        <nav class="hidden items-center gap-1 sm:flex">
          <a
            [routerLink]="lang.link('docs/getting-started')"
            routerLinkActive="!text-primary"
            [routerLinkActiveOptions]="{ exact: false }"
            class="rounded-lg px-3 py-1.5 font-medium text-color no-underline transition-colors hover:bg-surface-100 dark:hover:bg-surface-800"
            >{{ lang.t('guide') }}</a
          >
          <a
            [routerLink]="lang.link('whats-new')"
            routerLinkActive="!text-primary"
            class="rounded-lg px-3 py-1.5 font-medium text-color no-underline transition-colors hover:bg-surface-100 dark:hover:bg-surface-800"
            >{{ lang.t('whatsNew') }}</a
          >
        </nav>
        <div class="flex-1"></div>
        <div class="hidden w-64 md:block" [class.lg:hidden]="isDocs()">
          <app-search-box align="right" />
        </div>
        <a
          [routerLink]="lang.switchLink()"
          [attr.aria-label]="lang.t('otherLangLabel')"
          class="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-medium text-color no-underline transition-colors hover:bg-surface-100 dark:hover:bg-surface-800"
        >
          <i class="pi pi-globe text-sm"></i>
          <span [attr.lang]="lang.otherLang()">{{ lang.t('otherLang') }}</span>
        </a>
        <p-button [buttonProps]="{ autofocus: false }"
          [icon]="theme.dark() ? 'pi pi-sun' : 'pi pi-moon'"
          [text]="true"
          [rounded]="true"
          severity="secondary"
          [ariaLabel]="theme.dark() ? lang.t('lightMode') : lang.t('darkMode')"
          (onClick)="theme.toggle()"
        />
      </div>
    </header>
  `,
})
export class Topbar {
  protected readonly lang = inject(LangService);
  protected readonly theme = inject(ThemeService);
  readonly menu = output<void>();
  /** Guide pages: the menu (and its search box) is on the left; on a phone it opens from the menu button. */
  protected readonly isDocs = computed(() => this.lang.path().startsWith('docs'));
}
