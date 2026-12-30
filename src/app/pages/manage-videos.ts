import { Component, DestroyRef, afterNextRender, computed, effect, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { Button } from 'primeng/button';
import { Dialog } from 'primeng/dialog';
import { InputText } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { ContentService } from '../core/content.service';
import { LangService } from '../core/lang.service';
import { StoreError, VideoStore } from '../core/video-store';
import type { OwnVideo } from '../core/videos';
import { YOUTUBE } from '../core/youtube';

const T = {
  title: { en: 'Manage videos', km: 'គ្រប់គ្រងវីដេអូ' },
  text: { en: 'Videos you add here always stay on the Video guides page, after the ones in your YouTube playlist.', km: 'វីដេអូដែលអ្នកបន្ថែមនៅទីនេះ នៅលើទំព័រវីដេអូណែនាំជានិច្ច បន្ទាប់ពីវីដេអូក្នុង YouTube playlist របស់អ្នក។' },
  key: { en: 'GitHub key', km: 'GitHub key' },
  keyText: { en: 'Only the owner of this site can save videos. The key is sent to GitHub only.', km: 'មានតែម្ចាស់គេហទំព័រនេះទេ ដែលអាចរក្សាទុកវីដេអូ។ Key ផ្ញើទៅ GitHub តែប៉ុណ្ណោះ។' },
  getKey: { en: 'Create a key on GitHub', km: 'បង្កើត key នៅលើ GitHub' },
  keyHow: { en: 'Repository access: only simplify.knowledgebase. Permissions: Contents, Read and write.', km: 'Repository access៖ តែ simplify.knowledgebase ប៉ុណ្ណោះ។ Permissions៖ Contents, Read and write។' },
  remember: { en: 'Remember on this device', km: 'ចងចាំលើឧបករណ៍នេះ' },
  signIn: { en: 'Continue', km: 'បន្ត' },
  signOut: { en: 'Forget key', km: 'បំភ្លេច key' },
  add: { en: 'Add video', km: 'បន្ថែមវីដេអូ' },
  edit: { en: 'Edit video', km: 'កែវីដេអូ' },
  remove: { en: 'Remove video', km: 'ដកវីដេអូចេញ' },
  removeText: { en: 'It leaves the Video guides page, unless it is in your playlist. It stays on YouTube.', km: 'វាចេញពីទំព័រវីដេអូណែនាំ លើកលែងតែវានៅក្នុង playlist របស់អ្នក។ វានៅតែមានលើ YouTube។' },
  link: { en: 'YouTube link', km: 'តំណ YouTube' },
  linkBad: { en: 'This is not a YouTube video link.', km: 'នេះមិនមែនជាតំណវីដេអូ YouTube ទេ។' },
  linkTwice: { en: 'This video is in the list already.', km: 'វីដេអូនេះមានក្នុងបញ្ជីរួចហើយ។' },
  titleEn: { en: 'English title', km: 'ចំណងជើងអង់គ្លេស' },
  titleHint: { en: 'Used when the title on YouTube has no English.', km: 'ប្រើពេលចំណងជើងលើ YouTube គ្មានភាសាអង់គ្លេស។' },
  textEn: { en: 'Short description (English)', km: 'ការពិពណ៌នាខ្លី (អង់គ្លេស)' },
  textKm: { en: 'Short description (Khmer)', km: 'ការពិពណ៌នាខ្លី (ខ្មែរ)' },
  secret: { en: 'Do not put a login or password here: everyone can read it.', km: 'កុំដាក់គណនី ឬលេខសម្ងាត់នៅទីនេះ៖ អ្នកគ្រប់គ្នាអាចអានបាន។' },
  guide: { en: 'Guide page', km: 'ទំព័រណែនាំ' },
  guideNone: { en: 'No guide button', km: 'គ្មានប៊ូតុងការណែនាំ' },
  length: { en: 'Length', km: 'រយៈពេល' },
  lengthBad: { en: 'Write it as 1:45.', km: 'សរសេរជា 1:45។' },
  optional: { en: 'optional', km: 'មិនចាំបាច់' },
  save: { en: 'Save', km: 'រក្សាទុក' },
  cancel: { en: 'Cancel', km: 'បោះបង់' },
  saved: { en: 'Saved. The Video guides page updates in about 2 minutes.', km: 'បានរក្សាទុក។ ទំព័រវីដេអូណែនាំនឹងធ្វើបច្ចុប្បន្នភាពក្នុងរយៈពេលប្រហែល 2 នាទី។' },
  inPlaylist: { en: 'Only while it is in the playlist', km: 'តែពេលវានៅក្នុង playlist' },
  empty: { en: 'No videos yet.', km: 'មិនទាន់មានវីដេអូទេ។' },
  reload: { en: 'Try again', km: 'ព្យាយាមម្តងទៀត' },
  errKey: { en: 'GitHub does not accept this key. It may be wrong or expired.', km: 'GitHub មិនទទួល key នេះទេ។ វាអាចខុស ឬផុតកំណត់។' },
  errRights: { en: 'This key may not change the site. It needs Contents: Read and write.', km: 'Key នេះមិនអាចកែគេហទំព័របានទេ។ វាត្រូវការ Contents: Read and write។' },
  errOther: { en: 'Could not reach GitHub. Nothing was changed. Try again.', km: 'មិនអាចភ្ជាប់ទៅ GitHub បានទេ។ គ្មានអ្វីត្រូវបានកែទេ។ សូមព្យាយាមម្តងទៀត។' },
} as const;

const EMPTY = { link: '', en: '', textEn: '', textKm: '', guide: '', length: '' };

/** The id in any address of a YouTube video, or the id itself. */
function videoId(link: string): string | null {
  const text = link.trim();
  if (/^[\w-]{11}$/.test(text)) return text;
  return /^(?:https?:\/\/)?(?:www\.|m\.)?(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#\s]*&)?v=|shorts\/|live\/|embed\/))([\w-]{11})(?![\w-])/i.exec(text)?.[1] ?? null;
}

/**
 * MANAGE VIDEOS (/manage-videos): for the owner of the site, not linked anywhere and not for search engines. With a
 * GitHub key, videos are added, changed and removed in a dialog; VideoStore keeps them in the project on GitHub.
 */
@Component({
  selector: 'app-manage-videos',
  imports: [FormsModule, RouterLink, Button, Dialog, InputText, Select],
  template: `
    <div class="page-in mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <div class="flex animate-fade-up flex-wrap items-center gap-3">
        <h1 class="m-0 min-w-0 flex-1 text-2xl font-bold">{{ t('title') }}</h1>
        @if (ready() && store.key()) {
          <p-button [buttonProps]="{ autofocus: false }" size="small" severity="secondary" [text]="true" [label]="t('signOut')" (onClick)="signOut()" />
          @if (videos()) {
            <p-button [buttonProps]="{ autofocus: false }" size="small" icon="pi pi-plus" [label]="t('add')" (onClick)="open()" />
          }
        }
      </div>
      <p class="mt-2 mb-6 animate-fade-up text-pretty text-muted-color">{{ t('text') }}</p>

      @if (done()) {
        <p class="mt-0 mb-4 flex animate-fade-up flex-wrap items-center gap-x-2 rounded-lg bg-primary-50 px-3 py-2 text-sm dark:bg-primary-500/10" role="status">
          <i class="pi pi-check-circle animate-pop text-primary" aria-hidden="true"></i>{{ t('saved') }}
          <a [routerLink]="lang.link('videos')" class="font-medium text-primary">{{ lang.t('videos') }}</a>
        </p>
      }
      @if (error() && !dialog()) {
        <p class="mt-0 mb-4 flex animate-fade-up flex-wrap items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-300" role="alert">
          <i class="pi pi-exclamation-circle" aria-hidden="true"></i><span class="flex-1">{{ t(error()!) }}</span>
          @if (store.key()) {
            <p-button [buttonProps]="{ autofocus: false }" size="small" severity="secondary" [text]="true" [label]="t('reload')" [loading]="busy()" (onClick)="load()" />
          }
        </p>
      }

      @if (ready() && !store.key()) {
        <!-- THE KEY -->
        <form class="grid max-w-md animate-fade-up gap-3" (ngSubmit)="signIn()">
          <label for="mv-key" class="text-sm font-medium">{{ t('key') }}</label>
          <input pInputText id="mv-key" name="key" type="password" autocomplete="off" spellcheck="false" [(ngModel)]="keyText" />
          <p class="m-0 text-sm text-pretty text-muted-color">{{ t('keyText') }}</p>
          <label class="flex items-center gap-2 text-sm"><input type="checkbox" name="remember" class="size-4 accent-primary" [(ngModel)]="remember" />{{ t('remember') }}</label>
          <div><p-button [buttonProps]="{ autofocus: false }" type="submit" size="small" [label]="t('signIn')" [disabled]="!keyText().trim()" /></div>
          <p class="mt-3 mb-0 border-t border-surface-200 pt-4 text-sm text-pretty text-muted-color dark:border-surface-800">
            <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener" class="font-medium text-primary">{{ t('getKey') }}</a><br />{{ t('keyHow') }}
          </p>
        </form>
      } @else if (videos(); as list) {
        <!-- THE LIST -->
        <ul class="m-0 grid list-none gap-1 p-0">
          @for (v of list; track v.id; let i = $index) {
            <li class="stagger flex animate-fade-up items-center gap-3 rounded-lg p-1.5 transition-colors duration-200 hover:bg-surface-50 dark:hover:bg-surface-800/60" [style.--i]="i">
              <img [src]="'https://i.ytimg.com/vi/' + v.id + '/mqdefault.jpg'" alt="" width="96" height="54" class="aspect-video w-24 shrink-0 rounded-md bg-surface-200 object-cover dark:bg-surface-800" />
              <span class="min-w-0 flex-1">
                <span class="line-clamp-2 text-sm leading-5 font-medium">{{ name(v) }}</span>
                @if (!v.keep) {
                  <span class="block text-xs leading-5 text-muted-color">{{ t('inPlaylist') }}</span>
                }
              </span>
              <p-button [buttonProps]="{ autofocus: false }" icon="pi pi-pencil" size="small" severity="secondary" [text]="true" [ariaLabel]="t('edit') + ': ' + name(v)" (onClick)="open(v)" />
              <p-button [buttonProps]="{ autofocus: false }" icon="pi pi-trash" size="small" severity="danger" [text]="true" [ariaLabel]="t('remove') + ': ' + name(v)" (onClick)="askRemove(v)" />
            </li>
          } @empty {
            <li class="text-muted-color">{{ t('empty') }}</li>
          }
        </ul>
      } @else if (busy()) {
        <div class="grid gap-3" aria-busy="true">
          @for (i of [0, 1, 2, 3]; track i) {
            <div class="flex items-center gap-3 p-1.5"><span class="aspect-video w-24 rounded-md bg-surface-100 dark:bg-surface-800"></span><span class="h-4 w-1/2 rounded bg-surface-100 dark:bg-surface-800"></span></div>
          }
        </div>
      }
    </div>

    <!-- ADD / EDIT -->
    <p-dialog [visible]="dialog() === 'form'" (visibleChange)="close()" [modal]="true" [draggable]="false" [resizable]="false" [closable]="!busy()" [closeOnEscape]="!busy()" [header]="t(editing() ? 'edit' : 'add')" [style]="{ width: '32rem', maxWidth: 'calc(100vw - 2rem)' }">
      <form id="mv-form" class="grid gap-4" (ngSubmit)="save()">
        <div class="grid gap-1.5">
          <label for="mv-link" class="text-sm font-medium">{{ t('link') }}</label>
          <input pInputText id="mv-link" name="link" autocomplete="off" placeholder="https://youtu.be/..." [ngModel]="form().link" (ngModelChange)="set('link', $event)" [disabled]="!!editing()" [attr.aria-describedby]="linkError() ? 'mv-link-error' : null" />
          @if (linkError(); as e) {
            <small id="mv-link-error" class="text-red-600 dark:text-red-400">{{ t(e) }}</small>
          } @else if (id()) {
            <img [src]="'https://i.ytimg.com/vi/' + id() + '/mqdefault.jpg'" alt="" width="160" height="90" class="aspect-video w-40 animate-fade-in rounded-md bg-surface-100 object-cover dark:bg-surface-800" />
          }
        </div>
        <div class="grid gap-1.5">
          <label for="mv-en" class="text-sm font-medium">{{ t('titleEn') }} <span class="font-normal text-muted-color">({{ t('optional') }})</span></label>
          <input pInputText id="mv-en" name="en" maxlength="120" autocomplete="off" [ngModel]="form().en" (ngModelChange)="set('en', $event)" />
          <small class="text-muted-color">{{ t('titleHint') }}</small>
        </div>
        <div class="grid gap-1.5">
          <label for="mv-text-en" class="text-sm font-medium">{{ t('textEn') }} <span class="font-normal text-muted-color">({{ t('optional') }})</span></label>
          <input pInputText id="mv-text-en" name="textEn" maxlength="200" autocomplete="off" [ngModel]="form().textEn" (ngModelChange)="set('textEn', $event)" />
        </div>
        <div class="grid gap-1.5">
          <label for="mv-text-km" class="text-sm font-medium">{{ t('textKm') }} <span class="font-normal text-muted-color">({{ t('optional') }})</span></label>
          <input pInputText id="mv-text-km" name="textKm" lang="km" maxlength="200" autocomplete="off" [ngModel]="form().textKm" (ngModelChange)="set('textKm', $event)" />
          @if (secret()) {
            <small class="text-red-600 dark:text-red-400" role="alert">{{ t('secret') }}</small>
          }
        </div>
        <div class="grid gap-4 sm:grid-cols-[minmax(0,1fr)_7rem]">
          <div class="grid gap-1.5">
            <label for="mv-guide" class="text-sm font-medium">{{ t('guide') }}</label>
            <p-select inputId="mv-guide" name="guide" [options]="guides()" optionLabel="label" optionValue="value" [filter]="true" appendTo="body" styleClass="w-full" [ngModel]="form().guide" (ngModelChange)="set('guide', $event)" />
          </div>
          <div class="grid content-start gap-1.5">
            <label for="mv-length" class="text-sm font-medium">{{ t('length') }}</label>
            <input pInputText id="mv-length" name="length" inputmode="numeric" placeholder="1:45" autocomplete="off" class="w-full" [ngModel]="form().length" (ngModelChange)="set('length', $event)" />
            @if (lengthBad()) {
              <small class="text-red-600 dark:text-red-400">{{ t('lengthBad') }}</small>
            }
          </div>
        </div>
        @if (error(); as e) {
          <p class="m-0 text-sm text-red-600 dark:text-red-400" role="alert">{{ t(e) }}</p>
        }
        <div class="flex justify-end gap-2">
          <p-button [buttonProps]="{ autofocus: false }" type="button" size="small" severity="secondary" [text]="true" [label]="t('cancel')" [disabled]="busy()" (onClick)="close()" />
          <p-button [buttonProps]="{ autofocus: false }" type="submit" size="small" icon="pi pi-check" [label]="t('save')" [loading]="busy()" [disabled]="!valid()" />
        </div>
      </form>
    </p-dialog>

    <!-- REMOVE -->
    <p-dialog [visible]="dialog() === 'remove'" (visibleChange)="close()" [modal]="true" [draggable]="false" [resizable]="false" [closable]="!busy()" [closeOnEscape]="!busy()" [header]="t('remove')" [style]="{ width: '26rem', maxWidth: 'calc(100vw - 2rem)' }">
      @if (editing(); as v) {
        <p class="mt-0 mb-2 font-medium">{{ name(v) }}</p>
      }
      <p class="mt-0 mb-4 text-sm text-pretty text-muted-color">{{ t('removeText') }}</p>
      @if (error(); as e) {
        <p class="mt-0 mb-4 text-sm text-red-600 dark:text-red-400" role="alert">{{ t(e) }}</p>
      }
      <div class="flex justify-end gap-2">
        <p-button [buttonProps]="{ autofocus: false }" size="small" severity="secondary" [text]="true" [label]="t('cancel')" [disabled]="busy()" (onClick)="close()" />
        <p-button [buttonProps]="{ autofocus: false }" size="small" severity="danger" icon="pi pi-trash" [label]="t('remove')" [loading]="busy()" (onClick)="remove()" />
      </div>
    </p-dialog>
  `,
})
export class ManageVideos {
  protected readonly lang = inject(LangService);
  protected readonly store = inject(VideoStore);
  private readonly content = inject(ContentService);

  /** in the browser: the saved page does not know if there is a key */
  protected readonly ready = signal(false);
  protected readonly videos = signal<OwnVideo[] | null>(null);
  protected readonly busy = signal(false);
  protected readonly done = signal(false);
  protected readonly error = signal<'errKey' | 'errRights' | 'errOther' | null>(null);
  protected readonly dialog = signal<'form' | 'remove' | null>(null);
  protected readonly editing = signal<OwnVideo | null>(null);
  protected readonly form = signal({ ...EMPTY });
  protected readonly keyText = signal('');
  protected readonly remember = signal(false);

  protected readonly id = computed(() => videoId(this.form().link));
  protected readonly linkError = computed(() => {
    if (this.editing() || !this.form().link.trim()) return null;
    if (!this.id()) return 'linkBad';
    return this.videos()?.some((v) => v.id === this.id()) ? 'linkTwice' : null;
  });
  protected readonly secret = computed(() => /password|\bPW\b|លេខសម្ងាត់/i.test(`${this.form().en} ${this.form().textEn} ${this.form().textKm}`));
  protected readonly lengthBad = computed(() => !/^(\d{1,2}(:\d\d){1,2})?$/.test(this.form().length.trim()));
  protected readonly valid = computed(() => !!this.id() && !this.linkError() && !this.secret() && !this.lengthBad());

  /** The guide's pages, in the page's language; the address is kept without the language. */
  protected readonly guides = computed(() => [
    { label: this.t('guideNone'), value: '' },
    ...this.content.nav(this.lang.lang()).flatMap((s) => [...(s.route ? [{ title: s.title, route: s.route }] : []), ...s.items.map((i) => ({ title: `${s.title} › ${i.title}`, route: i.route }))]).map((p) => ({ label: p.title, value: p.route.replace(/^km\//, '') })),
  ]);

  constructor() {
    const title = inject(Title);
    const meta = inject(Meta);
    effect(() => title.setTitle(`${this.t('title')} | ${this.lang.t('siteTitle')}`));
    meta.updateTag({ name: 'robots', content: 'noindex, nofollow' });
    inject(DestroyRef).onDestroy(() => meta.removeTag("name='robots'"));
    afterNextRender(() => {
      this.ready.set(true);
      if (this.store.key()) void this.load();
    });
  }

  protected t(key: keyof typeof T): string {
    return T[key][this.lang.lang()];
  }

  protected name(v: OwnVideo): string {
    return (this.lang.lang() === 'km' ? YOUTUBE[v.id]?.title : v.en) || YOUTUBE[v.id]?.title || v.en || v.id;
  }

  protected set(field: keyof typeof EMPTY, value: string | null): void {
    this.form.update((f) => ({ ...f, [field]: value ?? '' }));
  }

  protected signIn(): void {
    const key = this.keyText().trim();
    if (!key) return;
    this.store.signIn(key, this.remember());
    this.keyText.set('');
    void this.load();
  }

  protected signOut(): void {
    this.store.signOut();
    this.videos.set(null);
    this.error.set(null);
    this.done.set(false);
  }

  protected load(): Promise<void> {
    return this.run(async () => this.videos.set(await this.store.load()));
  }

  protected open(v?: OwnVideo): void {
    this.editing.set(v ?? null);
    this.form.set(v ? { link: `https://youtu.be/${v.id}`, en: v.en ?? '', textEn: v.text?.en ?? '', textKm: v.text?.km ?? '', guide: v.guide ?? '', length: v.length ?? '' } : { ...EMPTY });
    this.show('form');
  }

  protected askRemove(v: OwnVideo): void {
    this.editing.set(v);
    this.show('remove');
  }

  protected close(): void {
    if (this.busy()) return;
    this.dialog.set(null);
    this.error.set(null);
  }

  protected save(): Promise<void> | void {
    const id = this.id();
    if (!id || !this.valid() || this.busy()) return;
    const f = this.form();
    const clean = (text: string) => text.trim().replace(/\s+/g, ' ') || undefined;
    const written = { length: clean(f.length), en: clean(f.en), text: { en: clean(f.textEn), km: clean(f.textKm) }, guide: f.guide || undefined };
    const isNew = !this.editing();
    return this.write(
      (list) => (list.some((v) => v.id === id) ? list.map((v) => (v.id === id ? { ...v, ...written } : v)) : [...list, { id, keep: true, ...written }]),
      `Video guides: ${isNew ? 'add' : 'change'} ${id}`,
    );
  }

  protected remove(): Promise<void> | void {
    const id = this.editing()?.id;
    if (id && !this.busy()) return this.write((list) => list.filter((v) => v.id !== id), `Video guides: remove ${id}`);
  }

  private write(change: (list: OwnVideo[]) => OwnVideo[], message: string): Promise<void> {
    return this.run(async () => {
      this.videos.set(await this.store.save(change, message));
      this.dialog.set(null);
      this.done.set(true);
    });
  }

  private show(dialog: 'form' | 'remove'): void {
    this.error.set(null);
    this.done.set(false);
    this.dialog.set(dialog);
  }

  private async run(work: () => Promise<void>): Promise<void> {
    this.busy.set(true);
    this.error.set(null);
    try {
      await work();
    } catch (e) {
      const error = e as StoreError;
      this.error.set(error === 'key' ? 'errKey' : error === 'rights' ? 'errRights' : 'errOther');
      // a wrong key is asked again
      if (error === 'key' && !this.dialog()) this.store.signOut();
    } finally {
      this.busy.set(false);
    }
  }
}
