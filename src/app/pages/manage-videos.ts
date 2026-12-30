import { Component, DestroyRef, afterNextRender, computed, effect, inject, linkedSignal, signal } from '@angular/core';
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
  noKey: { en: 'No key yet?', km: 'មិនទាន់មាន key មែនទេ?' },
  getKey: { en: 'Create a key on GitHub', km: 'បង្កើត key នៅលើ GitHub' },
  remember: { en: 'Remember on this device', km: 'ចងចាំលើឧបករណ៍នេះ' },
  signIn: { en: 'Continue', km: 'បន្ត' },
  signOut: { en: 'Forget key', km: 'បំភ្លេច key' },
  add: { en: 'Add video', km: 'បន្ថែមវីដេអូ' },
  edit: { en: 'Edit video', km: 'កែវីដេអូ' },
  remove: { en: 'Remove video', km: 'ដកវីដេអូចេញ' },
  removeAsk: { en: 'Are you sure you want to remove this video?', km: 'តើអ្នកប្រាកដថាចង់ដកវីដេអូនេះចេញមែនទេ?' },
  warning: { en: 'Warning:', km: 'ប្រយ័ត្ន៖' },
  warnKeep: { en: 'It leaves the Video guides page, unless it is in your playlist. The title, descriptions and guide page you wrote for it are deleted. It stays on YouTube.', km: 'វាចេញពីទំព័រវីដេអូណែនាំ លើកលែងតែវានៅក្នុង playlist របស់អ្នក។ ចំណងជើង ការពិពណ៌នា និងទំព័រណែនាំដែលអ្នកបានសរសេរ នឹងត្រូវលុប។ វានៅតែមានលើ YouTube។' },
  warnWords: { en: 'The title, descriptions and guide page you wrote for it are deleted. The video stays on the page while it is in your playlist.', km: 'ចំណងជើង ការពិពណ៌នា និងទំព័រណែនាំដែលអ្នកបានសរសេរ នឹងត្រូវលុប។ វីដេអូនៅលើទំព័រដដែល ពេលវានៅក្នុង playlist របស់អ្នក។' },
  alwaysOn: { en: 'Always on the page', km: 'នៅលើទំព័រជានិច្ច' },
  watch: { en: 'Watch', km: 'មើល' },
  typeBefore: { en: 'To remove it, type', km: 'ដើម្បីដកចេញ សូមវាយ' },
  typeAfter: { en: 'below', km: 'ខាងក្រោម' },
  removeYes: { en: 'Yes, remove video', km: 'បាទ/ចាស ដកចេញ' },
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
  find: { en: 'Find a guide page', km: 'ស្វែងរកទំព័រណែនាំ' },
  length: { en: 'Length', km: 'រយៈពេល' },
  lengthBad: { en: 'Write it as 1:45.', km: 'សរសេរជា 1:45។' },
  optional: { en: 'optional', km: 'មិនចាំបាច់' },
  save: { en: 'Save', km: 'រក្សាទុក' },
  cancel: { en: 'Cancel', km: 'បោះបង់' },
  saved: { en: 'Saved. The Video guides page updates in about 2 minutes.', km: 'បានរក្សាទុក។ ទំព័រវីដេអូណែនាំនឹងធ្វើបច្ចុប្បន្នភាពក្នុងរយៈពេលប្រហែល 2 នាទី។' },
  inPlaylist: { en: 'While in the playlist', km: 'ពេលនៅក្នុង playlist' },
  video: { en: 'Video', km: 'វីដេអូ' },
  status: { en: 'Status', km: 'ស្ថានភាព' },
  actions: { en: 'Actions', km: 'សកម្មភាព' },
  empty: { en: 'No videos yet.', km: 'មិនទាន់មានវីដេអូទេ។' },
  reload: { en: 'Try again', km: 'ព្យាយាមម្តងទៀត' },
  errTitle: { en: 'Something went wrong', km: 'មានបញ្ហា' },
  ok: { en: 'OK', km: 'យល់ព្រម' },
  errKey: { en: 'GitHub does not accept this key. It may be wrong or expired.', km: 'GitHub មិនទទួល key នេះទេ។ វាអាចខុស ឬផុតកំណត់។' },
  errRights: { en: 'This key can only read, not save. On GitHub, give it access to simplify.knowledgebase with Contents: Read and write.', km: 'Key នេះអាចអានបាន តែមិនអាចរក្សាទុកបានទេ។ នៅលើ GitHub សូមឲ្យវាចូលប្រើ simplify.knowledgebase ជាមួយ Contents: Read and write។' },
  errOther: { en: 'Could not reach GitHub. Nothing was changed. Try again.', km: 'មិនអាចភ្ជាប់ទៅ GitHub បានទេ។ គ្មានអ្វីត្រូវបានកែទេ។ សូមព្យាយាមម្តងទៀត។' },
} as const;

/** GitHub's form for a new key, filled in but for the repository, which a link cannot choose. */
const NEW_KEY = 'https://github.com/settings/personal-access-tokens/new?name=Simplify%20Help%20videos&target_name=simsopheap&expires_in=90&contents=write';

/** How to make a key; every second part is a name on GitHub's page, in bold. */
const STEPS = {
  en: [
    ['Open the link below. The name, expiry and permission are filled in.'],
    ['Under ', 'Repository access', ', choose ', 'Only select repositories', ', then ', 'simplify.knowledgebase', '.'],
    ['Press ', 'Generate token', ', copy the key and paste it above.'],
  ],
  km: [
    ['បើកតំណខាងក្រោម។ ឈ្មោះ ថ្ងៃផុតកំណត់ និងសិទ្ធិ ត្រូវបានបំពេញរួចហើយ។'],
    ['ត្រង់ ', 'Repository access', ' ជ្រើស ', 'Only select repositories', ' រួចជ្រើស ', 'simplify.knowledgebase', '។'],
    ['ចុច ', 'Generate token', ' ចម្លង key រួចបិទភ្ជាប់នៅខាងលើ។'],
  ],
};

const EMPTY = { link: '', en: '', textEn: '', textKm: '', guide: '', length: '' };

/** The id in any address of a YouTube video, or the id itself. */
function videoId(link: string): string | null {
  const text = link.trim();
  if (/^[\w-]{11}$/.test(text)) return text;
  return /^(?:https?:\/\/)?(?:www\.|m\.)?(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#\s]*&)?v=|shorts\/|live\/|embed\/))([\w-]{11})(?![\w-])/i.exec(text)?.[1] ?? null;
}

/**
 * MANAGE VIDEOS (/adminapp): for the owner of the site, not linked anywhere and not for search engines. With a
 * GitHub key, videos are added, changed and removed in a dialog; VideoStore keeps them in the project on GitHub.
 */
@Component({
  selector: 'app-manage-videos',
  imports: [FormsModule, RouterLink, Button, Dialog, InputText, Select],
  template: `
    <!-- The page scrolls, not the table: the title, its text and the table's header stay at the top, as in the plan comparison.
         Each starts where it sticks (no space above the title, its own padding instead), so nothing moves when the page scrolls.
         Phones: only the title with its buttons; held sideways, nothing, to leave room for the rows. -->
    <div class="page-in mx-auto max-w-6xl px-4 pb-6 sm:px-8">
      <div class="z-20 flex h-17 animate-fade-up items-center gap-3 bg-surface-0 pt-3 [@media(min-height:500px)]:sticky [@media(min-height:500px)]:top-0 dark:bg-surface-900">
        <h1 class="m-0 flex min-w-0 flex-1 items-center gap-2 text-xl font-bold">
          {{ t('title') }}
          @if (videos(); as list) {
            <span class="animate-pop rounded-full bg-surface-100 px-2 text-xs max-sm:hidden leading-5 font-medium text-muted-color dark:bg-surface-800">{{ list.length }}</span>
          }
        </h1>
        @if (ready() && store.key()) {
          <p-button [buttonProps]="{ autofocus: false }" size="small" severity="secondary" [text]="true" [label]="t('signOut')" (onClick)="signOut()" />
          @if (videos()) {
            <p-button [buttonProps]="{ autofocus: false }" size="small" icon="pi pi-plus" [label]="t('add')" (onClick)="open()" />
          }
        }
      </div>
      <p class="m-0 mb-4 animate-fade-up bg-surface-0 text-sm text-pretty text-muted-color md:-mb-px md:h-[calc(2.25rem+1px)] md:truncate md:[@media(min-height:500px)]:sticky md:[@media(min-height:500px)]:top-17 md:[@media(min-height:500px)]:z-20 dark:bg-surface-900">{{ t('text') }}</p>

      @if (done()) {
        <p class="mt-0 mb-4 flex animate-fade-up flex-wrap items-center gap-x-2 rounded-lg bg-primary-50 px-3 py-2 text-sm dark:bg-primary-500/10" role="status">
          <i class="pi pi-check-circle animate-pop text-primary" aria-hidden="true"></i>{{ t('saved') }}
          <a [routerLink]="lang.link('videos')" class="font-medium text-primary">{{ lang.t('videos') }}</a>
        </p>
      }

      @if (ready() && !store.key()) {
        <!-- THE KEY -->
        <form class="grid max-w-md animate-fade-up gap-3" (ngSubmit)="signIn()">
          <label for="mv-key" class="text-sm font-medium">{{ t('key') }}</label>
          <span class="relative block">
            <i class="pi pi-key pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm! text-primary" aria-hidden="true"></i>
            <input pInputText placeholder="github_pat_..." class="w-full pl-9! h-10! py-0! md:text-sm!" id="mv-key" name="key" type="password" autocomplete="off" spellcheck="false" [(ngModel)]="keyText" />
          </span>
          <p class="m-0 text-sm text-pretty text-muted-color">{{ t('keyText') }}</p>
          <label class="flex items-center gap-2 text-sm"><input type="checkbox" name="remember" class="size-4 accent-primary" [(ngModel)]="remember" />{{ t('remember') }}</label>
          <div><p-button [buttonProps]="{ autofocus: false }" type="submit" size="small" icon="pi pi-arrow-right" iconPos="right" [label]="t('signIn')" [disabled]="!keyText().trim()" /></div>
          <section class="mt-3 grid gap-3 border-t border-surface-200 pt-4 text-sm dark:border-surface-800" aria-labelledby="mv-steps">
            <h2 id="mv-steps" class="m-0 text-sm font-medium">{{ t('noKey') }}</h2>
            <ol class="m-0 grid list-none gap-2.5 p-0">
              @for (step of steps(); track $index; let i = $index) {
                <li class="stagger flex animate-fade-up gap-2.5 leading-5 text-muted-color" [style.--i]="i">
                  <span class="grid size-5 shrink-0 place-items-center rounded-full bg-primary-50 text-xs font-semibold text-primary dark:bg-primary-500/10" aria-hidden="true">{{ i + 1 }}</span>
                  <span class="min-w-0 text-pretty">@for (part of step; track $index) {@if ($odd) {<strong class="font-medium text-color">{{ part }}</strong>} @else {{{ part }}}}</span>
                </li>
              }
            </ol>
            <a [href]="newKey" target="_blank" rel="noopener" class="inline-flex w-fit items-center gap-2 rounded-lg border border-surface-200 px-3 py-2 font-medium text-color no-underline transition-colors duration-200 hover:bg-surface-50 dark:border-surface-700 dark:hover:bg-surface-800"><i class="pi pi-github" aria-hidden="true"></i>{{ t('getKey') }}<i class="pi pi-external-link text-xs! text-muted-color" aria-hidden="true"></i></a>
          </section>
        </form>
      } @else if (videos(); as list) {
        <!-- THE LIST: a table; on phones the video, its status and the two buttons -->
        <div class="animate-fade-up">
          <table class="w-full table-fixed border-separate border-spacing-0 text-left text-sm" [attr.aria-label]="t('title')">
            <thead class="z-10 md:[@media(min-height:500px)]:sticky md:[@media(min-height:500px)]:top-26">
              <tr>
                <th scope="col" [class]="th">{{ t('video') }}</th>
                <th scope="col" [class]="th + ' w-56 max-lg:hidden'">{{ t('guide') }}</th>
                <th scope="col" [class]="th + ' w-20 text-right max-md:hidden'">{{ t('length') }}</th>
                <th scope="col" [class]="th + ' w-48 max-md:hidden'">{{ t('status') }}</th>
                <th scope="col" [class]="th + ' w-24'"><span class="sr-only">{{ t('actions') }}</span></th>
              </tr>
            </thead>
            <tbody>
              @for (v of list; track v.id; let i = $index) {
                <tr class="stagger animate-fade-up transition-colors duration-200 hover:bg-surface-50 dark:hover:bg-surface-800/60" [style.--i]="i">
                  <td class="px-3 py-2 max-md:h-19">
                    <span class="flex items-center gap-3">
                      <img [src]="'https://i.ytimg.com/vi/' + v.id + '/mqdefault.jpg'" alt="" width="80" height="45" class="aspect-video w-20 shrink-0 rounded-md bg-surface-200 object-cover dark:bg-surface-800" />
                      <span class="min-w-0 flex-1">
                        <span class="line-clamp-2 leading-5 font-medium" [title]="name(v)">{{ name(v) }}</span>
                        <span class="block truncate text-xs leading-5 text-muted-color md:hidden">{{ t(v.keep ? 'alwaysOn' : 'inPlaylist') }}</span>
                      </span>
                    </span>
                  </td>
                  <td class="truncate px-3 py-2 text-muted-color max-lg:hidden" [title]="guideName(v)">{{ guideName(v) || '-' }}</td>
                  <td class="px-3 py-2 text-right text-muted-color tabular-nums max-md:hidden">{{ v.length || lengthOf(v) || '-' }}</td>
                  <td class="px-3 py-2 max-md:hidden">
                    <span class="flex items-center gap-2 text-muted-color"><span class="size-2 shrink-0 rounded-full" [class]="v.keep ? 'bg-primary' : 'bg-surface-300 dark:bg-surface-600'" aria-hidden="true"></span><span class="truncate">{{ t(v.keep ? 'alwaysOn' : 'inPlaylist') }}</span></span>
                  </td>
                  <td class="px-2 py-2 text-right whitespace-nowrap">
                    <p-button [buttonProps]="{ autofocus: false }" icon="pi pi-pencil" size="small" severity="secondary" [text]="true" [ariaLabel]="t('edit') + ': ' + name(v)" (onClick)="open(v)" />
                    <p-button [buttonProps]="{ autofocus: false }" icon="pi pi-trash" size="small" severity="danger" [text]="true" [ariaLabel]="t('remove') + ': ' + name(v)" (onClick)="askRemove(v)" />
                  </td>
                </tr>
              } @empty {
                <tr><td colspan="5" class="px-3 py-8 text-center text-muted-color">{{ t('empty') }}</td></tr>
              }
            </tbody>
          </table>
        </div>
      } @else if (ready() && !busy()) {
        <p-button [buttonProps]="{ autofocus: false }" size="small" severity="secondary" icon="pi pi-refresh" [label]="t('reload')" (onClick)="load()" />
      } @else if (busy()) {
        <div class="grid gap-3" aria-busy="true">
          @for (i of [0, 1, 2, 3]; track i) {
            <div class="flex items-center gap-3 p-1.5"><span class="aspect-video w-24 rounded-md bg-surface-100 dark:bg-surface-800"></span><span class="h-4 w-1/2 rounded bg-surface-100 dark:bg-surface-800"></span></div>
          }
        </div>
      }
    </div>

    <!-- ADD / EDIT -->
    <p-dialog [dt]="compact" [contentStyle]="fixedEnds" [closeButtonProps]="closeButton" [visible]="dialog() === 'form'" (visibleChange)="close()" [modal]="true" [draggable]="false" [resizable]="false" [closable]="!busy()" [closeOnEscape]="!busy()" [header]="t(editing() ? 'edit' : 'add')" [style]="{ width: '32rem', maxWidth: 'calc(100vw - 2rem)' }">
      <form id="mv-form" class="flex min-h-0 flex-col" (ngSubmit)="save()">
        <div class="grid min-h-0 grid-cols-1 gap-3 overflow-y-auto overscroll-contain px-3 pt-0.5 pb-1">
        <div class="grid gap-1.5">
          <label for="mv-link" class="text-sm font-medium">{{ t('link') }}</label>
          <input pInputText class="h-10! py-0! md:text-sm!" id="mv-link" name="link" autocomplete="off" placeholder="https://youtu.be/..." [ngModel]="form().link" (ngModelChange)="set('link', $event)" [disabled]="!!editing()" [attr.aria-describedby]="linkError() ? 'mv-link-error' : null" />
          @if (linkError(); as e) {
            <small id="mv-link-error" class="text-red-600 dark:text-red-400">{{ t(e) }}</small>
          } @else if (id()) {
            <img [src]="'https://i.ytimg.com/vi/' + id() + '/mqdefault.jpg'" alt="" width="160" height="90" class="aspect-video w-40 animate-fade-in rounded-md bg-surface-100 object-cover dark:bg-surface-800" />
          }
        </div>
        <div class="grid gap-1.5">
          <label for="mv-en" class="text-sm font-medium">{{ t('titleEn') }} <span class="font-normal text-muted-color">({{ t('optional') }})</span></label>
          <input pInputText class="h-10! py-0! md:text-sm!" id="mv-en" name="en" maxlength="120" autocomplete="off" [ngModel]="form().en" (ngModelChange)="set('en', $event)" />
          <small class="text-muted-color">{{ t('titleHint') }}</small>
        </div>
        <div class="grid gap-1.5">
          <label for="mv-text-en" class="text-sm font-medium">{{ t('textEn') }} <span class="font-normal text-muted-color">({{ t('optional') }})</span></label>
          <input pInputText class="h-10! py-0! md:text-sm!" id="mv-text-en" name="textEn" maxlength="200" autocomplete="off" [ngModel]="form().textEn" (ngModelChange)="set('textEn', $event)" />
        </div>
        <div class="grid gap-1.5">
          <label for="mv-text-km" class="text-sm font-medium">{{ t('textKm') }} <span class="font-normal text-muted-color">({{ t('optional') }})</span></label>
          <input pInputText class="h-10! py-0! md:text-sm!" id="mv-text-km" name="textKm" lang="km" maxlength="200" autocomplete="off" [ngModel]="form().textKm" (ngModelChange)="set('textKm', $event)" />
          @if (secret()) {
            <small class="text-red-600 dark:text-red-400" role="alert">{{ t('secret') }}</small>
          }
        </div>
        <div class="grid gap-3 sm:grid-cols-[minmax(0,1fr)_7rem]">
          <div class="grid gap-1.5">
            <label for="mv-guide" class="text-sm font-medium">{{ t('guide') }}</label>
            <p-select [dt]="listSizes" scrollHeight="14rem" [filterPlaceholder]="t('find')" panelStyleClass="w-0 min-w-full overflow-hidden md:text-sm [&_.p-select-filter]:h-10! [&_.p-select-filter]:py-0! md:[&_.p-select-filter]:text-sm! [&_.p-select-option]:block! [&_.p-select-option]:truncate! [&_.p-select-option]:leading-5!" inputId="mv-guide" name="guide" [options]="guides()" optionLabel="label" optionValue="value" [filter]="true" appendTo="body" styleClass="h-10 w-full items-center md:[&_.p-select-label]:text-sm!" [ngModel]="form().guide" (ngModelChange)="set('guide', $event)" />
          </div>
          <div class="grid content-start gap-1.5">
            <label for="mv-length" class="text-sm font-medium">{{ t('length') }}</label>
            <input pInputText id="mv-length" name="length" inputmode="numeric" placeholder="1:45" autocomplete="off" class="w-full h-10! py-0! md:text-sm!" [ngModel]="form().length" (ngModelChange)="set('length', $event)" />
            @if (lengthBad()) {
              <small class="text-red-600 dark:text-red-400">{{ t('lengthBad') }}</small>
            }
          </div>
        </div>
        </div>
        <div class="flex shrink-0 justify-end gap-2 p-3">
          <p-button [buttonProps]="{ autofocus: false }" type="button" size="small" severity="secondary" [text]="true" icon="pi pi-times" [label]="t('cancel')" [disabled]="busy()" (onClick)="close()" />
          <p-button [buttonProps]="{ autofocus: false }" type="submit" size="small" icon="pi pi-check" [label]="t('save')" [loading]="busy()" [disabled]="!valid()" />
        </div>
      </form>
    </p-dialog>

    <!-- REMOVE -->
    <p-dialog [dt]="compact" [contentStyle]="fixedEnds" [closeButtonProps]="closeButton" [visible]="dialog() === 'remove'" (visibleChange)="close()" [modal]="true" [draggable]="false" [resizable]="false" [closable]="!busy()" [closeOnEscape]="!busy()" [header]="t('remove')" [style]="{ width: '26rem', maxWidth: 'calc(100vw - 2rem)' }">
      @if (editing(); as v) {
        <form class="flex min-h-0 flex-col" (ngSubmit)="remove()">
          <div class="grid min-h-0 grid-cols-1 gap-3 overflow-y-auto overscroll-contain px-3 pt-0.5 pb-1">
          <p class="m-0 text-sm text-muted-color">{{ t('removeAsk') }}</p>
          <div class="flex gap-3 rounded-xl border border-red-200 bg-red-50/60 p-3 dark:border-red-500/30 dark:bg-red-500/10">
            <span class="w-0.5 shrink-0 rounded-full bg-red-500" aria-hidden="true"></span>
            <p class="m-0 text-sm text-pretty text-muted-color"><strong class="font-semibold text-color">{{ t('warning') }}</strong> {{ t(v.keep ? 'warnKeep' : 'warnWords') }}</p>
          </div>
          <div class="flex items-center gap-3 rounded-xl border border-surface-200 p-2 dark:border-surface-700">
            <img [src]="'https://i.ytimg.com/vi/' + v.id + '/mqdefault.jpg'" alt="" width="64" height="36" class="aspect-video w-16 shrink-0 rounded-md bg-surface-200 object-cover dark:bg-surface-800" />
            <span class="min-w-0 flex-1">
              <span class="block truncate text-sm leading-5 font-medium" [title]="name(v)">{{ name(v) }}</span>
              <span class="block truncate text-xs leading-5 text-muted-color">{{ t(v.keep ? 'alwaysOn' : 'inPlaylist') }}</span>
            </span>
            <a [href]="'https://youtu.be/' + v.id" target="_blank" rel="noopener" class="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-surface-200 px-2.5 py-1.5 text-sm font-medium text-color no-underline transition-colors duration-200 hover:bg-surface-50 dark:border-surface-700 dark:hover:bg-surface-800"><i class="pi pi-external-link text-xs!" aria-hidden="true"></i>{{ t('watch') }}</a>
          </div>
          <div class="grid gap-1.5">
            <label for="mv-confirm" class="text-sm text-muted-color">{{ t('typeBefore') }} <strong class="font-semibold text-color">{{ word }}</strong> {{ t('typeAfter') }}</label>
            <span class="relative block">
              <i class="pi pi-trash pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm! text-red-500" aria-hidden="true"></i>
              <input pInputText id="mv-confirm" name="confirm" autocomplete="off" autocapitalize="off" spellcheck="false" class="w-full pl-9! h-10! py-0! md:text-sm!" [placeholder]="word" [(ngModel)]="typed" />
            </span>
          </div>
          </div>
          <div class="flex shrink-0 justify-end gap-2 p-3">
            <p-button [buttonProps]="{ autofocus: false }" type="button" size="small" severity="secondary" [text]="true" icon="pi pi-times" [label]="t('cancel')" [disabled]="busy()" (onClick)="close()" />
            <p-button [buttonProps]="{ autofocus: false }" type="submit" size="small" severity="danger" icon="pi pi-trash" [label]="t('removeYes')" [disabled]="!confirmed()" [loading]="busy()" />
          </div>
        </form>
      }
    </p-dialog>

    <!-- EVERY ERROR FROM GITHUB, over the page or over the open dialog -->
    <p-dialog [dt]="compact" [contentStyle]="fixedEnds" [closeButtonProps]="closeButton" role="alertdialog" [visible]="!!error()" (visibleChange)="error.set(null)" [modal]="true" [draggable]="false" [resizable]="false" [header]="t('errTitle')" [style]="{ width: '24rem', maxWidth: 'calc(100vw - 2rem)' }">
      @if (lastError(); as e) {
        <div class="grid grid-cols-1 overflow-y-auto px-3 pt-0.5 pb-1">
          <div class="flex gap-3 rounded-xl border border-red-200 bg-red-50/60 p-3 dark:border-red-500/30 dark:bg-red-500/10">
            <span class="w-0.5 shrink-0 rounded-full bg-red-500" aria-hidden="true"></span>
            <p id="mv-error" class="m-0 text-sm text-pretty text-muted-color">{{ t(e) }}</p>
          </div>
        </div>
        <div class="flex shrink-0 justify-end gap-2 p-3">
          @if (!dialog() && store.key()) {
            <p-button [buttonProps]="{ autofocus: false }" size="small" severity="secondary" [text]="true" icon="pi pi-times" [label]="t('cancel')" (onClick)="error.set(null)" />
            <p-button [buttonProps]="{ autofocus: false }" size="small" icon="pi pi-refresh" [label]="t('reload')" (onClick)="load()" />
          } @else {
            <p-button [buttonProps]="{ autofocus: false }" size="small" icon="pi pi-check" [label]="t('ok')" (onClick)="error.set(null)" />
          }
        </div>
      }
    </p-dialog>
  `,
})
export class ManageVideos {
  protected readonly lang = inject(LangService);
  protected readonly store = inject(VideoStore);
  private readonly content = inject(ContentService);

  /** the bar of the plan comparison: its green is a layer on the page's colour, so no row shows behind the round corners; the 0.5rem under it stays free of rows too */
  protected readonly th =
    'relative isolate bg-surface-0 px-3 pt-3 pb-5 font-semibold before:absolute before:inset-x-0 before:top-0.5 before:bottom-2 before:-z-10 before:border-y-4 before:border-double before:border-primary-200 before:bg-primary-50 first:before:rounded-l-xl first:before:border-l-4 last:before:rounded-r-xl last:before:border-r-4 dark:bg-surface-900 dark:before:border-primary-500/35 dark:before:bg-primary-500/10';

  protected readonly newKey = NEW_KEY;
  protected readonly steps = computed(() => STEPS[this.lang.lang()]);

  /** both dialogs: one small space on every side */
  protected readonly compact = { header: { padding: '0.5rem 0.5rem 0.5rem 0.75rem' }, title: { fontSize: '1rem' }, content: { padding: '0' } };
  /** the open list of guide pages: the same 0.5rem on every side, and text in line with the search box */
  protected readonly listSizes = { list: { padding: '0 0.5rem 0.5rem', gap: '0.125rem', header: { padding: '0.5rem' } }, option: { padding: '0.5rem 0.75rem' } };
  /** the title and the buttons stay in place, only the fields between them scroll */
  protected readonly fixedEnds = { display: 'flex', flexDirection: 'column', overflow: 'hidden' };
  protected readonly closeButton = { severity: 'secondary' as const, text: true, rounded: true, size: 'small' as const };

  /** in the browser: the saved page does not know if there is a key */
  protected readonly ready = signal(false);
  protected readonly videos = signal<OwnVideo[] | null>(null);
  protected readonly busy = signal(false);
  protected readonly done = signal(false);
  protected readonly error = signal<'errKey' | 'errRights' | 'errOther' | null>(null);
  /** the words stay while the error dialog fades out */
  protected readonly lastError = linkedSignal<'errKey' | 'errRights' | 'errOther' | null, 'errKey' | 'errRights' | 'errOther' | null>({ source: this.error, computation: (e, before) => e ?? before?.value ?? null });
  protected readonly dialog = signal<'form' | 'remove' | null>(null);
  protected readonly editing = signal<OwnVideo | null>(null);
  protected readonly form = signal({ ...EMPTY });
  protected readonly keyText = signal('');
  protected readonly remember = signal(true);

  /** typed by hand before a video is removed */
  protected readonly word = 'remove';
  protected readonly typed = signal('');
  protected readonly confirmed = computed(() => this.typed().trim().toLowerCase() === this.word);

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

  protected guideName(v: OwnVideo): string {
    const guide = v.guide || YOUTUBE[v.id]?.guide;
    return (guide && this.guides().find((g) => g.value === guide)?.label) || '';
  }

  protected lengthOf(v: OwnVideo): string | undefined {
    return YOUTUBE[v.id]?.length;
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
    this.typed.set('');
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
    if (id && this.confirmed() && !this.busy()) return this.write((list) => list.filter((v) => v.id !== id), `Video guides: remove ${id}`);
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
      // a key that is wrong, or may not save, does not open the page
      if ((error === 'key' || error === 'rights') && !this.dialog()) this.store.signOut();
    } finally {
      this.busy.set(false);
    }
  }
}
