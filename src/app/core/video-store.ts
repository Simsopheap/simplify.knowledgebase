import { Injectable, inject, signal, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import type { OwnVideo } from './videos';

const API = 'https://api.github.com/repos/simsopheap/simplify.knowledgebase';
const FILE = 'content/videos.json';
const KEY = 'skb-github-key';

/** key: refused by GitHub; rights: the key may not write; other: no connection, or anything else */
export type StoreError = 'key' | 'rights' | 'other';

/**
 * WHERE /adminapp KEEPS ITS VIDEOS: content/videos.json in this project on GitHub, on the branch `release`, so each
 * save publishes the site. The owner's GitHub key goes to api.github.com only. It is kept until the tab is closed, or in
 * this browser when "Remember" is on.
 */
@Injectable({ providedIn: 'root' })
export class VideoStore {
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  readonly key = signal(this.browser ? (sessionStorage.getItem(KEY) ?? localStorage.getItem(KEY) ?? '') : '');

  signIn(key: string, remember: boolean): void {
    // one place only, so an older key is never used by mistake
    this.signOut();
    (remember ? localStorage : sessionStorage).setItem(KEY, key);
    this.key.set(key);
  }

  signOut(): void {
    sessionStorage.removeItem(KEY);
    localStorage.removeItem(KEY);
    this.key.set('');
  }

  /**
   * Any key can read this public project, so the right to save is asked first: GitHub stores one empty blob, which is in
   * no commit and changes nothing.
   */
  async load(): Promise<OwnVideo[]> {
    this.check(await this.ask('/git/blobs', 'POST', { content: '', encoding: 'utf-8' }));
    return (await this.read()).videos;
  }

  /** The change is made to the list as it is on GitHub now, so nothing saved elsewhere is lost. */
  async save(change: (videos: OwnVideo[]) => OwnVideo[], message: string): Promise<OwnVideo[]> {
    for (let again = true; ; again = false) {
      const { videos, sha } = await this.read();
      const next = change(videos);
      const res = await this.ask(`/contents/${FILE}`, 'PUT', { message, branch: 'release', sha, content: encode(JSON.stringify(next, null, 2) + '\n') });
      // saved by someone else in between: once more, on their list
      if (res.status === 409 && again) continue;
      this.check(res);
      await this.updateDev((await res.json()).commit.sha);
      return next;
    }
  }

  /** `dev` gets the same commit, so the next `dev` to `release` goes through. The video is saved already: a failure here does not matter to it. */
  private async updateDev(sha: string): Promise<void> {
    try {
      const res = await this.ask('/git/refs/heads/dev', 'PATCH', { sha, force: false });
      // `dev` has work of its own: a merge
      if (!res.ok) await this.ask('/merges', 'POST', { base: 'dev', head: sha, commit_message: 'Merge the saved videos into dev' });
    } catch {
      /* merged by hand with the next change */
    }
  }

  private async read(): Promise<{ videos: OwnVideo[]; sha: string }> {
    const res = this.check(await this.ask(`/contents/${FILE}?ref=release`));
    const { content, sha } = await res.json();
    return { videos: JSON.parse(decode(content)), sha };
  }

  private async ask(path: string, method = 'GET', body?: unknown): Promise<Response> {
    try {
      return await fetch(API + path, {
        method,
        cache: 'no-store',
        headers: { accept: 'application/vnd.github+json', authorization: `Bearer ${this.key()}` },
        body: body && JSON.stringify(body),
      });
    } catch {
      throw 'other' satisfies StoreError;
    }
  }

  private check(res: Response): Response {
    if (res.ok) return res;
    // GitHub answers 404 on a write the key has no right to
    throw (res.status === 401 ? 'key' : res.status === 403 || res.status === 404 ? 'rights' : 'other') satisfies StoreError;
  }
}

function encode(text: string): string {
  return btoa(Array.from(new TextEncoder().encode(text), (b) => String.fromCharCode(b)).join(''));
}

function decode(base64: string): string {
  return new TextDecoder().decode(Uint8Array.from(atob(base64), (c) => c.charCodeAt(0)));
}
