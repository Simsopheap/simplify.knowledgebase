import { Component, DestroyRef, ElementRef, afterNextRender, computed, effect, inject, signal, viewChild } from '@angular/core';
import { DomSanitizer, Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { LangService } from '../core/lang.service';
import { lessMotion } from '../core/motion';
import { StatsService } from '../core/stats.service';
import { CHANNEL, VIDEOS, Video } from '../core/videos';

/**
 * VIDEO GUIDES: flat (no cards or shadows) and full screen, with the standard page padding. The video is as big as the
 * screen allows with its title in view; the list fills the rest (under it on a phone and a tablet, beside it on a phone held sideways). Only our own pictures
 * load with the page: YouTube's player comes in when a video is played.
 * A long list scrolls with the page, and on a computer the player stays in view.
 * Motion: the panes fade in; the soft green highlight slides to the chosen video and its title swaps.
 */
@Component({
  selector: 'app-videos',
  imports: [RouterLink],
  template: `
    <div class="page-in grid grid-cols-[minmax(0,1fr)] items-start gap-6 p-4 sm:px-6 [@media(max-height:500px)_and_(min-width:640px)_and_(max-width:1023px)]:grid-cols-[minmax(0,1fr)_18rem] lg:grid-cols-[minmax(0,max(34rem,calc((100dvh-10.25rem)*16/9)))_minmax(20rem,1fr)]">
      <!-- THE PLAYER -->
      <section class="animate-fade-in lg:sticky lg:top-4" [attr.aria-label]="current().title[lang.lang()]">
        <!-- the frame: a soft double border (a wide band, and a lighter one around it); each corner is rounder than the one inside -->
        <div class="rounded-[1.25rem] border border-surface-0 bg-surface-200/70 p-2 ring-6 ring-surface-100 dark:border-surface-700 dark:bg-surface-800 dark:ring-surface-800/50">
          <div #player class="relative aspect-video scroll-mt-6 overflow-hidden rounded-xl bg-surface-100 dark:bg-surface-900">
            <!-- @for (not plain bindings): another video is a new player, so the browser's Back button is not filled with videos -->
            @for (v of [current()]; track v.id) {
              @if (playing()) {
                <!-- 2px over each edge: YouTube leaves a thin black line at the bottom -->
                <iframe
                  [src]="embed()"
                  [title]="v.title[lang.lang()]"
                  class="absolute -inset-0.5 size-[calc(100%+4px)] border-0"
                  allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                  referrerpolicy="strict-origin-when-cross-origin"
                  allowfullscreen
                ></iframe>
              } @else {
                <button type="button" class="group absolute inset-0 size-full cursor-pointer border-0 bg-transparent p-0" [attr.aria-label]="lang.t('vdPlay') + ': ' + v.title[lang.lang()]" (click)="play(v)">
                  <img [src]="picture(v)" alt="" width="1280" height="720" class="size-full object-cover" />
                  <span class="absolute inset-0 bg-black/10 transition-colors duration-200 group-hover:bg-black/25"></span>
                  <span class="absolute inset-0 m-auto flex size-10 items-center justify-center rounded-full bg-white text-primary-700 ring-4 ring-white/45 before:absolute before:-inset-2 before:rounded-full before:border-4 before:border-white/25 transition-transform duration-200 ease-out-soft group-hover:scale-110 group-active:scale-95 sm:size-13">
                    <svg viewBox="0 0 28 20" class="h-4 w-[1.4rem] sm:h-5.5 sm:w-[1.925rem]" aria-hidden="true"><rect width="28" height="20" rx="5.5" fill="#f03" /><path d="M11.2 5.7v8.6l7.4-4.3z" fill="#fff" /></svg>
                  </span>
                  <span class="absolute right-3 bottom-3 rounded-md bg-black/75 px-2 py-0.5 font-[Inter] text-sm font-medium text-white tabular-nums">{{ v.length }}</span>
                </button>
              }
            }
          </div>
        </div>
        <!-- one slim row, 3.5rem with its space above: the video's height leaves room for it -->
        <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pt-3">
          @for (v of [current()]; track v.id) {
            <div class="min-w-0 flex-1 basis-72 animate-swap" aria-live="polite">
              <h2 class="m-0 text-sm leading-6 font-semibold">{{ v.title[lang.lang()] }}</h2>
              <p class="m-0 text-[0.8125rem] leading-5 text-pretty text-muted-color">{{ v.text[lang.lang()] }}</p>
            </div>
          }
          <div class="flex flex-wrap items-center gap-2 max-sm:w-full max-sm:*:flex-1 max-sm:*:justify-center max-sm:*:whitespace-nowrap">
            <a [href]="'https://youtu.be/' + current().id" (click)="stats.event('youtube-' + current().slug)" target="_blank" rel="noopener" class="inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm leading-6 font-medium text-color no-underline transition-colors duration-200 hover:bg-surface-100 dark:hover:bg-surface-800">
              <svg viewBox="0 0 28 20" class="h-5 w-7 shrink-0" aria-hidden="true"><rect width="28" height="20" rx="5.5" fill="#f03" /><path d="M11.2 5.7v8.6l7.4-4.3z" fill="#fff" /></svg>{{ lang.t('vdYoutube') }}
            </a>
            @if (current().guide; as guide) {
              <a [routerLink]="lang.link(guide)" class="btn-shine inline-flex items-center gap-2 rounded-lg bg-primary px-3 py-1.5 text-sm leading-6 font-medium text-primary-contrast no-underline transition-colors duration-200 hover:bg-primary-emphasis">
                <i class="pi pi-book" aria-hidden="true"></i>{{ lang.t('vdGuide') }}
              </a>
            }
          </div>
        </div>
      </section>

      <!-- THE LIST: flat rows with 0.125rem of space between them (no lines), all of one size: 2 lines of title and 1 of description, then "…" (in full under the player and on hover); the mark behind the chosen one slides to it -->
      <aside class="animate-fade-in border-surface-200 [animation-delay:80ms] max-lg:border-t max-lg:pt-5 [@media(max-height:500px)_and_(min-width:640px)_and_(max-width:1023px)]:border-t-0! [@media(max-height:500px)_and_(min-width:640px)_and_(max-width:1023px)]:pt-0! dark:border-surface-800">
        <!-- OUR CHANNEL, as YouTube shows it: picture, name, handle, Subscribe (YouTube asks to confirm) -->
        <div class="mb-4 flex items-center gap-3 border-b border-surface-200 pb-4 dark:border-surface-800">
          <a [href]="channel.url" (click)="stats.event('youtube-channel')" target="_blank" rel="noopener" class="group flex min-w-0 flex-1 items-center gap-3 text-color no-underline">
            <img src="img/videos/channel.jpg" alt="" width="44" height="44" class="size-11 shrink-0 animate-pop rounded-full" />
            <span class="min-w-0">
              <span class="block truncate font-[Inter] text-sm leading-5 font-semibold transition-colors duration-200 group-hover:text-primary">{{ channel.name }}</span>
              <span class="block truncate font-[Inter] text-xs leading-5 text-muted-color">{{ channel.handle }}</span>
            </span>
          </a>
          <a [href]="channel.url + '?sub_confirmation=1'" (click)="stats.event('youtube-subscribe')" target="_blank" rel="noopener" [attr.aria-label]="lang.t('vdSubscribe') + ': ' + channel.name" class="relative inline-flex shrink-0 items-center gap-1.5 rounded-full border-2 border-red-100 bg-red-50 py-0.5 pr-3 pl-2 text-[0.8125rem] leading-6 font-semibold text-red-700 no-underline transition duration-200 [--ring-color:#f03] [--ring-size:2px] hover:bg-red-100 active:scale-[0.98] dark:border-red-500/25 dark:bg-red-500/10 dark:text-red-300 dark:hover:bg-red-500/20">
            <!-- a red light runs round its edge, as the green one round Quick Search -->
            <span class="qs-ring" aria-hidden="true"><span class="qs-ring-light"></span></span>
            <svg viewBox="0 0 28 20" class="h-4 w-[1.4rem] shrink-0" aria-hidden="true"><rect width="28" height="20" rx="5.5" fill="#f03" /><path d="M11.2 5.7v8.6l7.4-4.3z" fill="#fff" /></svg>{{ lang.t('vdSubscribe') }}
          </a>
        </div>
        <h1 class="mt-0 mb-3 flex items-center gap-2 text-lg leading-7 font-semibold">
          {{ lang.t('videos') }}
          <span class="font-[Inter] text-sm font-normal text-muted-color">{{ videos.length }}</span>
        </h1>
        <div class="relative isolate">
          @if (rows()[index()]; as row) {
            <span aria-hidden="true" class="absolute inset-x-0 top-0 -z-10 rounded-lg bg-primary-50 transition-[translate,height] duration-300 ease-out-soft before:absolute before:top-[15%] before:left-0 before:h-[70%] before:w-[3px] before:rounded-full before:bg-primary dark:bg-primary-500/10" [style.height.px]="row.height" [style.translate]="'0 ' + row.top + 'px'"></span>
          }
          <ul #list class="m-0 grid list-none gap-0.5 p-0">
            @for (v of videos; track v.id; let i = $index) {
              <li class="animate-fade-up stagger" [style.--i]="i">
                <button type="button" class="group flex h-full w-full cursor-pointer items-center gap-3 rounded-lg border-0 bg-transparent p-1.5 pl-3 text-left text-color transition-colors duration-200 not-aria-[current=true]:hover:bg-surface-50 dark:not-aria-[current=true]:hover:bg-surface-800/60" [attr.aria-current]="i === index()" [title]="v.title[lang.lang()] + '\n' + v.text[lang.lang()]" [attr.aria-label]="lang.t('vdPlay') + ': ' + v.title[lang.lang()]" (click)="play(v)">
                  <span class="relative aspect-video w-32 shrink-0 overflow-hidden rounded-md bg-surface-200 after:absolute after:inset-0 after:rounded-md after:border after:border-black/10 dark:bg-surface-800 dark:after:border-white/10">
                    <img [src]="picture(v)" alt="" width="128" height="72" class="size-full object-cover" />
                    @if (i === index() && playing()) {
                      <!-- on the picture, so the row keeps its height -->
                      <span class="absolute inset-0 flex animate-fade-in flex-col items-center justify-center gap-1 bg-black/65 text-xs leading-4 font-medium text-white">
                        <i class="pi pi-play-circle animate-pop text-xl! text-lime-300" aria-hidden="true"></i>{{ lang.t('vdNow') }}
                      </span>
                    } @else {
                      <span class="absolute right-1 bottom-1 rounded bg-black/75 px-1 font-[Inter] text-[0.6875rem] leading-4 text-white tabular-nums">{{ v.length }}</span>
                    }
                  </span>
                  <span class="min-w-0">
                    <span [class]="'line-clamp-2 text-sm leading-5 font-medium transition-colors duration-200 group-hover:text-primary ' + (i === index() ? 'text-primary-700 dark:text-primary-400' : '')">{{ v.title[lang.lang()] }}</span>
                    <span class="mt-0.5 line-clamp-1 text-xs leading-5 text-muted-color">{{ v.text[lang.lang()] }}</span>
                  </span>
                </button>
              </li>
            }
          </ul>
        </div>
      </aside>
    </div>
  `,
})
export class Videos {
  protected readonly lang = inject(LangService);
  protected readonly stats = inject(StatsService);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly player = viewChild.required<ElementRef<HTMLElement>>('player');
  private readonly list = viewChild.required<ElementRef<HTMLElement>>('list');

  protected readonly videos = VIDEOS;
  protected readonly channel = CHANNEL;
  protected readonly current = signal(VIDEOS[0]);
  protected readonly index = computed(() => VIDEOS.indexOf(this.current()));
  protected readonly playing = signal(false);
  /** Where each row of the list is, for the mark (empty until the page runs in the browser) */
  protected readonly rows = signal<{ top: number; height: number }[]>([]);
  /** The address is trusted: the id comes from videos.ts only. nocookie: YouTube sets no cookie before the video plays. */
  protected readonly embed = computed(() =>
    this.sanitizer.bypassSecurityTrustResourceUrl(`https://www.youtube-nocookie.com/embed/${this.current().id}?autoplay=1&rel=0&playsinline=1`),
  );

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const items = Array.from(this.list().nativeElement.children) as HTMLElement[];
      // the rows change with the screen's width, the language and the font
      const observer = new ResizeObserver(() => this.rows.set(items.map((li) => ({ top: li.offsetTop, height: li.offsetHeight }))));
      items.forEach((li) => observer.observe(li));
      destroyRef.onDestroy(() => observer.disconnect());
    });
    const title = inject(Title);
    const meta = inject(Meta);
    effect(() => {
      title.setTitle(`${this.lang.t('videos')} | ${this.lang.t('siteTitle')}`);
      meta.updateTag({ name: 'description', content: this.lang.t('videosText') });
    });
  }

  protected picture(v: Video): string {
    return `img/videos/${v.slug}.jpg`;
  }

  protected play(v: Video): void {
    if (this.playing() && v === this.current()) return;
    this.current.set(v);
    this.playing.set(true);
    this.stats.event('video-' + v.slug);
    // chosen from the list under the player (a phone): back up to the player, if it is out of view
    this.player().nativeElement.scrollIntoView({ block: 'nearest', behavior: lessMotion() ? 'auto' : 'smooth' });
  }
}
