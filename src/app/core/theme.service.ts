import { DOCUMENT, Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/**
 * LIGHT / DARK: the class app-dark on <html> (PrimeNG's darkModeSelector and Tailwind's dark: both use it).
 * One saved setting for both languages. index.html applies it before the page shows, so there is no flash.
 */
export const THEME_KEY = 'simplify-help-theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  readonly dark = signal(false);

  constructor() {
    if (this.browser) this.dark.set(this.document.documentElement.classList.contains('app-dark'));
  }

  toggle(): void {
    const dark = !this.dark();
    this.dark.set(dark);
    this.document.documentElement.classList.toggle('app-dark', dark);
    try {
      localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light');
    } catch {
      // private mode: the choice lasts for this page only
    }
  }
}
