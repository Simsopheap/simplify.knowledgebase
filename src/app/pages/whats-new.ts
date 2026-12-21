import { Component, computed, effect, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { ContentService } from '../core/content.service';
import { LangService } from '../core/lang.service';
import { DateChip } from './date-chip';

/** WHAT'S NEW: every release post, newest first. */
@Component({
  selector: 'app-whats-new',
  imports: [RouterLink, DateChip],
  template: `
    <div class="page-in mx-auto max-w-4xl px-4 py-10 sm:px-8">
      <h1 class="mt-0 mb-2 text-3xl font-bold sm:text-4xl tracking-tight">{{ lang.t('whatsNewTitle') }}</h1>
      <p class="mt-0 mb-8 text-lg text-muted-color">{{ lang.t('whatsNewText') }}</p>
      <!-- a changelog: the date on the left, a timeline with a dot per release, the card on the right
           (phones: the date above its card, no line) -->
      <ol class="relative m-0 list-none p-0 sm:before:absolute sm:before:top-3 sm:before:bottom-3 sm:before:left-[8.5rem] sm:before:w-px sm:before:bg-surface-200 dark:sm:before:bg-surface-700">
        @for (post of posts(); track post.slug; let i = $index) {
          <li class="relative grid gap-1.5 pb-5 sm:grid-cols-[7rem_1fr] sm:gap-12 animate-fade-up stagger" [style.--i]="i">
            <div class="sm:pt-[1.35rem] sm:text-right"><app-date-chip [date]="post.date" /></div>
            <div class="relative">
              <span class="absolute top-[1.6rem] -left-[calc(1.5rem+5px)] hidden size-2.5 rounded-full bg-primary ring-4 ring-[var(--p-content-background)] sm:block"></span>
              <a [routerLink]="'/' + post.route" class="card-link card-pattern block">
                <h2 class="mt-0 mb-1 text-xl font-semibold">{{ post.title }}</h2>
                @if (post.description) {
                  <p class="m-0 text-muted-color">{{ post.description }}</p>
                }
                <span class="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-primary">{{ lang.t('readMore') }} <i class="pi pi-arrow-right text-xs"></i></span>
              </a>
            </div>
          </li>
        }
      </ol>
    </div>
  `,
})
export class WhatsNew {
  protected readonly lang = inject(LangService);
  private readonly content = inject(ContentService);
  protected readonly posts = computed(() => this.content.blog(this.lang.lang()));

  constructor() {
    const title = inject(Title);
    const meta = inject(Meta);
    effect(() => {
      title.setTitle(`${this.lang.t('whatsNew')} | ${this.lang.t('siteTitle')}`);
      meta.updateTag({ name: 'description', content: this.lang.t('whatsNewText') });
    });
  }
}
