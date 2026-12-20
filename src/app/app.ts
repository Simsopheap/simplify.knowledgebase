import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Drawer } from 'primeng/drawer';
import { LangService } from './core/lang.service';
import { SideNav } from './layout/side-nav';
import { Topbar } from './layout/topbar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Topbar, Drawer, SideNav],
  template: `
    <app-topbar (menu)="drawer.set(true)" />
    <p-drawer [visible]="drawer()" (visibleChange)="drawer.set($event)" [header]="lang.t('guide')" styleClass="!w-80">
      <app-side-nav (picked)="drawer.set(false)" />
    </p-drawer>
    <router-outlet />
  `,
})
export class App {
  protected readonly lang = inject(LangService);
  protected readonly drawer = signal(false);
}
