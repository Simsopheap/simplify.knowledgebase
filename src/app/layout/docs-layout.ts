import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SideNav } from './side-nav';

/** GUIDE PAGES: the menu on the left (wide screens), the page on the right.
 *  The menu is as tall as #main: the screen less the top bar (h-15) and its 1px bottom border; taller, a short page would scroll. */
@Component({
  selector: 'app-docs-layout',
  imports: [RouterOutlet, SideNav],
  template: `
    <div class="flex">
      <aside class="sticky top-0 hidden h-[calc(100dvh-3.75rem-1px)] w-72 shrink-0 flex-col border-r border-surface-200 lg:flex dark:border-surface-800">
        <app-side-nav />
      </aside>
      <div class="min-w-0 flex-1"><router-outlet /></div>
    </div>
  `,
})
export class DocsLayout {}
