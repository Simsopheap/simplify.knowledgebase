import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SideNav } from './side-nav';

/** GUIDE PAGES: the menu on the left (wide screens), the page on the right. */
@Component({
  selector: 'app-docs-layout',
  imports: [RouterOutlet, SideNav],
  template: `
    <div class="flex">
      <aside class="sticky top-15 hidden h-[calc(100vh-3.75rem)] w-72 shrink-0 overflow-y-auto border-r border-surface-200 lg:block dark:border-surface-800">
        <app-side-nav />
      </aside>
      <div class="min-w-0 flex-1"><router-outlet /></div>
    </div>
  `,
})
export class DocsLayout {}
