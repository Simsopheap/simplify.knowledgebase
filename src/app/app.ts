import { Component, ElementRef, PLATFORM_ID, afterNextRender, inject, signal, viewChild } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { NavigationStart, Router, RouterOutlet, Scroll } from '@angular/router';
import { Drawer } from 'primeng/drawer';
import { LangService } from './core/lang.service';
import { StatsService } from './core/stats.service';
import { MainMenu } from './layout/main-menu';
import { Topbar } from './layout/topbar';
import { QuickSearch } from './search/quick-search';
import { ShotViewer } from './layout/shot-viewer';

/**
 * APP SHELL: the top bar stays put and only the area under it scrolls (#main), with its own scrollbar.
 * The router's own scrolling moves the window only, so the shell does it for #main: a #heading scrolls to it, a new
 * page starts at the top, Back / Forward return to where the page was.
 */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Topbar, Drawer, MainMenu, QuickSearch, ShotViewer],
  host: { class: 'flex h-dvh flex-col overflow-hidden' },
  template: `
    <app-topbar class="shrink-0" (menu)="drawer.set(true)" />
    <p-drawer [visible]="drawer()" (visibleChange)="drawer.set($event)" [header]="lang.t('menu')" styleClass="kb-drawer !w-72 !max-w-[85vw]">
      <app-main-menu (picked)="drawer.set(false)" />
    </p-drawer>
    <main #main id="main" tabindex="-1" class="min-h-0 flex-1 overflow-y-auto outline-none">
      <router-outlet />
    </main>
    <app-quick-search />
    <app-shot-viewer />
  `,
})
export class App {
  protected readonly lang = inject(LangService);
  protected readonly drawer = signal(false);
  private readonly main = viewChild.required<ElementRef<HTMLElement>>('main');

  /** Where #main was on each visited page (by navigation id), for Back / Forward. */
  private readonly positions = new Map<number, number>();
  private currentId = 0;
  private restoreId: number | null = null;

  constructor() {
    // the first page: the keyboard scrolls #main at once (after hydration, when nothing else has the focus)
    afterNextRender(() => setTimeout(() => this.focusMain(), 0));
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    inject(StatsService).start();
    const router = inject(Router);
    router.events.subscribe((e) => {
      if (e instanceof NavigationStart) {
        this.positions.set(this.currentId, this.main().nativeElement.scrollTop);
        this.currentId = e.id;
        this.restoreId = e.navigationTrigger === 'popstate' ? (e.restoredState?.navigationId ?? null) : null;
      } else if (e instanceof Scroll) {
        // after the new page is drawn
        requestAnimationFrame(() => this.scroll(e.anchor));
      }
    });
  }

  private scroll(anchor: string | null): void {
    const main = this.main().nativeElement;
    if (anchor) {
      document.getElementById(anchor)?.scrollIntoView({ block: 'start' });
    } else if (this.restoreId !== null) {
      main.scrollTo({ top: this.positions.get(this.restoreId) ?? 0, behavior: 'instant' });
    } else {
      main.scrollTo({ top: 0, behavior: 'instant' });
    }
    this.focusMain();
  }

  /** The keyboard (Space, Page Down, arrows) scrolls the page without a click first, unless something has the focus. */
  private focusMain(): void {
    if (!document.activeElement || document.activeElement === document.body) this.main().nativeElement.focus({ preventScroll: true });
  }
}
