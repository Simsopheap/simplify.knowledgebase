import { Injectable, signal } from '@angular/core';

/** QUICK SEARCH: one panel for the whole site; the top bar button, Ctrl + K and / open it. */
@Injectable({ providedIn: 'root' })
export class QuickSearchService {
  readonly visible = signal(false);
  open(): void {
    this.visible.set(true);
  }

  close(): void {
    this.visible.set(false);
  }
}
