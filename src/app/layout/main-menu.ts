import { Component, computed, inject, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LangService } from '../core/lang.service';
import { SideNav } from './side-nav';

/**
 * THE MENU OF SMALL SCREENS (in the drawer, from the top bar's menu button): the top bar's four pages. On a guide page
 * the guide's own menu is under them, where it is not already on the left (below lg).
 */
@Component({
  selector: 'app-main-menu',
  host: { class: 'flex h-full min-h-0 flex-1 flex-col' },
  imports: [RouterLink, SideNav],
  template: `
    <nav class="shrink-0 px-3 pt-3 pb-3" [attr.aria-label]="lang.t('menu')">
      <ul class="m-0 grid list-none gap-1 p-0">
        @for (m of items; track m.path; let i = $index) {
          <li class="animate-fade-up stagger" [style.--i]="i">
            <a
              [routerLink]="lang.link(m.path)"
              (click)="picked.emit()"
              [attr.aria-current]="active() === i ? 'page' : null"
              [class]="'relative isolate flex min-h-11 items-center gap-3 rounded-lg px-3 py-2 no-underline transition-colors ' + (active() === i ? 'nav-active font-semibold' : 'font-medium text-color hover:bg-surface-50 dark:hover:bg-surface-800/60')"
            >
              @if (active() === i) {
                <span class="nav-pill" aria-hidden="true"></span>
              }
              <i [class]="'pi ' + m.icon" aria-hidden="true"></i>{{ lang.t(m.label) }}
            </a>
          </li>
        }
      </ul>
    </nav>
    @if (active() === 0) {
      <div class="flex min-h-0 flex-1 flex-col border-t border-surface-200 lg:hidden dark:border-surface-800">
        <app-side-nav (picked)="picked.emit()" />
      </div>
    }
  `,
})
export class MainMenu {
  protected readonly lang = inject(LangService);
  /** A link was clicked (the drawer closes). */
  readonly picked = output<void>();

  protected readonly items = [
    { path: 'docs/getting-started', label: 'guide', icon: 'pi-book' },
    { path: 'whats-new', label: 'whatsNew', icon: 'pi-megaphone' },
    { path: 'videos', label: 'videos', icon: 'pi-play-circle' },
    { path: 'pricing', label: 'pricing', icon: 'pi-tag' },
  ] as const;
  protected readonly active = computed(() => {
    const p = this.lang.path();
    return this.items.findIndex((m, i) => (i === 0 ? p.startsWith('docs') : p.startsWith(m.path)));
  });
}
