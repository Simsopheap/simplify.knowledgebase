import { Component, computed, effect, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { ContentService } from '../core/content.service';
import { LangService } from '../core/lang.service';

/** WHAT'S NEW: every release post, newest first. */
@Component({
  selector: 'app-whats-new',
  imports: [RouterLink],
  template: `
    <div class="mx-auto max-w-3xl px-4 py-10 sm:px-8">
      <h1 class="mt-0 mb-2 text-4xl font-bold tracking-tight">{{ lang.t('whatsNewTitle') }}</h1>
      <p class="mt-0 mb-8 text-lg text-muted-color">{{ lang.t('whatsNewText') }}</p>
      @for (post of posts(); track post.slug; let i = $index) {
        <a [routerLink]="'/' + post.route" class="card-link mb-4 block animate-fade-up stagger" [style.--i]="i">
          <p class="m-0 text-sm text-muted-color">{{ post.date }}</p>
          <h2 class="mt-1 mb-1 text-xl font-semibold">{{ post.title }}</h2>
          @if (post.description) {
            <p class="m-0 text-muted-color">{{ post.description }}</p>
          }
          <span class="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-primary">{{ lang.t('readMore') }} <i class="pi pi-arrow-right text-xs"></i></span>
        </a>
      }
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
