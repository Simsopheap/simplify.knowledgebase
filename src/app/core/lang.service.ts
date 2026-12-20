import { DOCUMENT, Injectable, computed, inject, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { Lang, TextKey, text } from './i18n';

/**
 * LANGUAGE: English has no prefix (/docs/...), Khmer is under /km (/km/docs/...). Every page exists in both, so the
 * switch goes to the same page in the other language. Sets <html lang>, which picks the Khmer font (styles.css).
 */
@Injectable({ providedIn: 'root' })
export class LangService {
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);

  /** The address without the base and the language: docs/monthly-tax/purchases, '' for the home page. */
  readonly path = signal('');
  readonly lang = signal<Lang>('en');
  readonly otherLang = computed<Lang>(() => (this.lang() === 'en' ? 'km' : 'en'));

  constructor() {
    this.update(this.router.url);
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe((e) => this.update(e.urlAfterRedirects));
  }

  t(key: TextKey): string {
    return text(key, this.lang());
  }

  /** An address in the current language: link('docs/faq') -> /docs/faq or /km/docs/faq */
  link(path: string, lang: Lang = this.lang()): string {
    const p = path.replace(/^\/+/, '');
    return '/' + (lang === 'km' ? (p ? `km/${p}` : 'km') : p);
  }

  /** The same page in the other language. */
  switchLink(): string {
    return this.link(this.path(), this.otherLang());
  }

  private update(url: string): void {
    const clean = url.split(/[?#]/)[0].replace(/^\/+|\/+$/g, '');
    const isKm = clean === 'km' || clean.startsWith('km/');
    this.lang.set(isKm ? 'km' : 'en');
    this.path.set(isKm ? clean.replace(/^km\/?/, '') : clean);
    this.document.documentElement.lang = isKm ? 'km' : 'en';
  }
}
