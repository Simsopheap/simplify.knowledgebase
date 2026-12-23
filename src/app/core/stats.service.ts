import { DOCUMENT, Injectable, Injector, PLATFORM_ID, afterNextRender, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { NavigationEnd, NavigationStart, Router } from '@angular/router';
import { NotFound } from '../pages/not-found';
import { STATS } from './links';

interface Hit {
  path: string;
  title?: string;
  /** '' sends none */
  referrer?: string;
  event?: boolean;
}
type GoatCounter = { no_onload: boolean; count?: (hit: Hit) => void };

/**
 * VISITOR STATISTICS (GoatCounter: no cookies, no IP address kept). Only on the published site: npm start, npm run serve
 * and the prerender load and send nothing. Its own script counts the first page only, so its automatic count is off and
 * each page is counted here. A blocked or failed script changes nothing for the visitor.
 */
@Injectable({ providedIn: 'root' })
export class StatsService {
  private readonly router = inject(Router);
  private readonly injector = inject(Injector);
  private readonly document = inject(DOCUMENT);
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));

  /** the published site, with a site code; anywhere else nothing is kept or sent */
  private on = false;
  /** the page counted last: a click on a heading of the same page is not a new visit */
  private last: string | null = null;
  /** the address asked for: an unknown page shows "page not found" under the address /404 */
  private asked = '';
  /** what waits for the script; null when it could not load */
  private waiting: Hit[] | null = [];

  /** Called once, by the app shell. */
  start(): void {
    if (!this.browser || !STATS.code || this.document.location.hostname !== STATS.host) return;
    this.on = true;
    this.router.events.subscribe((e) => {
      if (e instanceof NavigationStart) {
        if (e.url !== '/404') this.asked = e.url;
      } else if (e instanceof NavigationEnd) {
        this.page(e.urlAfterRedirects);
      }
    });
    // after the page is there, so the statistics never slow it down
    if (this.document.readyState === 'complete') this.load();
    else this.document.defaultView?.addEventListener('load', () => this.load(), { once: true });
  }

  /** Something the visitor did: a click on Login, Sign up... */
  event(name: string): void {
    // no title and no outside address: they belong to pages
    if (this.on) this.send({ path: name, title: '', referrer: '', event: true });
  }

  /** The words of a finished search: 'search' led to an opened result, 'search-none' found nothing. */
  search(kind: 'search' | 'search-none', text: string): void {
    const words = cleanWords(text);
    if (words) this.event(`${kind}: ${words}`);
  }

  private page(url: string): void {
    let leaf = this.router.routerState.snapshot.root;
    while (leaf.firstChild) leaf = leaf.firstChild;
    const missing = leaf.component === NotFound;
    const path = missing ? '404: ' + clean(this.asked).slice(0, 100) : clean(url);
    if (path === this.last) return;
    // the browser gives the same outside address on every page: only the first page came from there
    const referrer = this.last === null ? undefined : '';
    this.last = path;
    // the new page sets its title while it is drawn
    afterNextRender(() => this.send({ path, title: this.document.title, referrer, event: missing }), { injector: this.injector });
  }

  private send(hit: Hit): void {
    const count = this.counter()?.count;
    if (count) count(hit);
    else this.waiting?.push(hit);
  }

  private counter(): GoatCounter | undefined {
    return (this.document.defaultView as unknown as { goatcounter?: GoatCounter } | null)?.goatcounter;
  }

  private load(): void {
    (this.document.defaultView as unknown as { goatcounter: GoatCounter }).goatcounter = { no_onload: true };
    const s = this.document.createElement('script');
    s.async = true;
    s.src = STATS.script;
    s.integrity = STATS.integrity;
    s.crossOrigin = 'anonymous';
    s.dataset['goatcounter'] = `https://${STATS.code}.goatcounter.com/count`;
    s.onload = () => {
      const hits = this.waiting ?? [];
      this.waiting = [];
      hits.forEach((h) => this.send(h));
    };
    s.onerror = () => (this.waiting = null);
    this.document.head.appendChild(s);
  }
}

/**
 * People may type a name or a number of their own. Nothing is sent ('') for an email address, or for 4 digits or more
 * with only spaces, dots, dashes or slashes between them (a TIN, a phone number, an amount), in Latin or Khmer digits.
 */
function cleanWords(text: string): string {
  const words = text.trim().replace(/\s+/g, ' ').toLowerCase();
  if (words.length < 2 || words.includes('@') || /\p{Nd}(?:[\s.,/()-]*\p{Nd}){3}/u.test(words)) return '';
  return [...words].slice(0, 40).join('').trim();
}

/** /km/docs/faq/?x#y -> /km/docs/faq; the home page is / */
function clean(url: string): string {
  return '/' + url.split(/[?#]/)[0].replace(/^\/+|\/+$/g, '');
}
