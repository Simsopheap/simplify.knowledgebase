import { Component, ElementRef, Injector, afterNextRender, inject, signal, viewChild } from '@angular/core';
import { NavigationStart, Router } from '@angular/router';
import { LangService } from '../core/lang.service';
import { lessMotion } from '../core/motion';

interface Shot {
  src: string;
  /** the name it is saved under */
  file: string;
  alt: string;
}

/** How far a picture can be zoomed: times its "fit to screen" size, and at least twice its own size. */
const MAX_FIT = 6;
const STEP = 1.4;

/**
 * SCREENSHOT VIEWER: a click on a screenshot in a page opens it here, over the page, as large as the screen allows
 * (its own shape kept). Zoom with the buttons, + / - / 0, Ctrl + wheel, a trackpad or two-finger pinch, or a click on
 * the picture (a click again fits it back); a zoomed picture scrolls, or pans with a mouse drag.
 * Esc, the close button or a click beside the picture closes it. Ctrl + click on a screenshot still opens a new tab.
 */
@Component({
  selector: 'app-shot-viewer',
  host: { '(document:click)': 'onDocClick($event)', '(document:keydown)': 'onKey($event)', '(window:resize)': 'onResize()' },
  template: `
    @if (shot(); as s) {
      <div #dialog class="sv-mask" role="dialog" aria-modal="true" [attr.aria-label]="s.alt || lang.t('screenshot')">
        <div class="sv-bar">
          <p class="sv-caption sv-caption-top" [title]="s.alt">{{ s.alt }}</p>
          <div class="sv-tools">
            <button type="button" class="sv-btn" [disabled]="zoom() <= 1.001" [attr.aria-label]="lang.t('svZoomOut')" [title]="lang.t('svZoomOut') + ' (-)'" (click)="step(-1)">
              <i class="pi pi-search-minus"></i>
            </button>
            <button type="button" class="sv-level" [attr.aria-label]="lang.t('svFit')" [title]="lang.t('svFit') + ' (0)'" (click)="zoomTo(1)">{{ percent() }}%</button>
            <button type="button" class="sv-btn" [disabled]="zoom() >= max() - 0.001" [attr.aria-label]="lang.t('svZoomIn')" [title]="lang.t('svZoomIn') + ' (+)'" (click)="step(1)">
              <i class="pi pi-search-plus"></i>
            </button>
            <span class="sv-sep" aria-hidden="true"></span>
            <a class="sv-btn sv-download" [href]="s.src" [attr.download]="s.file" [attr.aria-label]="lang.t('svDownload')" [title]="lang.t('svDownload')">
              <i class="pi pi-download"></i>
            </a>
            <a class="sv-btn sv-open" [href]="s.src" target="_blank" rel="noopener" [attr.aria-label]="lang.t('svOpen')" [title]="lang.t('svOpen')">
              <i class="pi pi-external-link"></i>
            </a>
            <button #closeBtn type="button" class="sv-btn sv-close" [attr.aria-label]="lang.t('svClose')" [title]="lang.t('svClose') + ' (Esc)'" (click)="close()">
              <i class="pi pi-times"></i>
            </button>
          </div>
        </div>
        <div
          #stage
          class="sv-stage"
          [class.sv-zoomed]="zoom() > 1.001"
          [class.sv-dragging]="dragging()"
          (click)="onStageClick($event)"
          (wheel)="onWheel($event)"
          (pointerdown)="onDown($event)"
          (pointermove)="onMove($event)"
          (pointerup)="onUp($event)"
          (pointercancel)="onUp($event)"
        >
          <div #canvas class="sv-canvas">
            <img #img class="sv-img" [src]="s.src" [alt]="s.alt" draggable="false" (load)="onLoad()" />
          </div>
        </div>
        @if (s.alt) {
          <p class="sv-caption sv-caption-bottom">{{ s.alt }}</p>
        }
      </div>
    }
  `,
  styles: `
    .sv-mask {
      position: fixed;
      inset: 0;
      z-index: 1100;
      display: flex;
      flex-direction: column;
      background: rgb(9 12 18 / 0.97);
      color: #fff;
      animation: sv-fade 0.18s ease-out;
    }
    .sv-bar {
      display: flex;
      flex-shrink: 0;
      align-items: center;
      gap: 0.75rem;
      height: 3.5rem;
      padding: 0 0.5rem 0 1rem;
    }
    .sv-caption {
      margin: 0;
      font-size: 0.9rem;
      line-height: 1.4;
      color: rgb(255 255 255 / 0.85);
    }
    .sv-caption-top {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .sv-caption-bottom {
      display: none;
      flex-shrink: 0;
      padding: 0.625rem 1rem calc(0.75rem + env(safe-area-inset-bottom));
      text-align: center;
    }
    .sv-tools {
      display: flex;
      flex-shrink: 0;
      align-items: center;
      gap: 0.25rem;
      margin-left: auto;
    }
    .sv-btn,
    .sv-level {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      height: 2.5rem;
      border: 0;
      border-radius: 9999px;
      background: transparent;
      color: rgb(255 255 255 / 0.9);
      font: inherit;
      text-decoration: none;
      cursor: pointer;
      transition:
        background-color 0.15s,
        color 0.15s;
    }
    .sv-btn {
      width: 2.5rem;
    }
    .sv-btn i {
      font-size: 1rem;
    }
    .sv-level {
      min-width: 3.75rem;
      padding: 0 0.5rem;
      font-size: 0.8rem;
      font-variant-numeric: tabular-nums;
    }
    .sv-btn:hover:not(:disabled),
    .sv-level:hover {
      background: rgb(255 255 255 / 0.12);
      color: #fff;
    }
    .sv-btn:disabled {
      opacity: 0.35;
      cursor: default;
    }
    .sv-btn:focus-visible,
    .sv-level:focus-visible {
      outline: 2px solid var(--p-primary-color);
      outline-offset: 2px;
    }
    .sv-close {
      background: rgb(255 255 255 / 0.1);
    }
    .sv-sep {
      width: 1px;
      height: 1.25rem;
      margin: 0 0.25rem;
      background: rgb(255 255 255 / 0.2);
    }
    .sv-stage {
      position: relative;
      flex: 1;
      min-height: 0;
      overflow: auto;
      overscroll-behavior: contain;
      /* the page never pinches: two fingers zoom the picture */
      touch-action: pan-x pan-y;
      scrollbar-width: thin;
      scrollbar-color: rgb(255 255 255 / 0.3) transparent;
    }
    .sv-canvas {
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .sv-img {
      display: block;
      max-width: none;
      border-radius: 0.375rem;
      box-shadow: 0 24px 64px -16px rgb(0 0 0 / 0.6);
      background: #fff;
      cursor: zoom-in;
      user-select: none;
      animation: sv-pop 0.22s cubic-bezier(0.2, 0.8, 0.2, 1);
    }
    .sv-zoomed .sv-img {
      cursor: grab;
    }
    .sv-dragging .sv-img {
      cursor: grabbing;
    }
    @keyframes sv-fade {
      from {
        opacity: 0;
      }
    }
    @keyframes sv-pop {
      from {
        opacity: 0;
        transform: scale(0.96);
      }
    }
    @media (prefers-reduced-motion: reduce) and (min-width: 768px) and (min-height: 500px) {
      .sv-mask,
      .sv-img {
        animation: none;
      }
    }
    /* a phone: the words go under the picture, the buttons keep the top */
    @media (max-width: 639px) {
      .sv-bar {
        padding: 0 0.25rem 0 0.5rem;
      }
      .sv-caption-top,
      .sv-open,
      .sv-sep {
        display: none;
      }
      .sv-caption-bottom {
        display: block;
      }
    }
  `,
})
export class ShotViewer {
  protected readonly lang = inject(LangService);
  private readonly injector = inject(Injector);

  protected readonly shot = signal<Shot | null>(null);
  /** 1 = fit to the screen */
  protected readonly zoom = signal(1);
  protected readonly max = signal(MAX_FIT);
  /** the picture's size against its own pixels, for the button between - and + */
  protected readonly percent = signal(100);
  protected readonly dragging = signal(false);

  private readonly stageRef = viewChild<ElementRef<HTMLElement>>('stage');
  private readonly canvasRef = viewChild<ElementRef<HTMLElement>>('canvas');
  private readonly imgRef = viewChild<ElementRef<HTMLImageElement>>('img');
  private readonly dialogRef = viewChild<ElementRef<HTMLElement>>('dialog');
  private readonly closeRef = viewChild<ElementRef<HTMLElement>>('closeBtn');

  /** the picture's own size, the scale that fits it, its drawn size now */
  private nat = { w: 0, h: 0 };
  private fit = 1;
  private z = 1;
  private size = { w: 0, h: 0 };
  private anim = 0;
  private opener: HTMLElement | null = null;

  /** pointers down on the stage: a mouse drag pans, two fingers pinch */
  private readonly pointers = new Map<number, { x: number; y: number }>();
  private drag: { x: number; y: number; left: number; top: number; moved: boolean } | null = null;
  private pinch: { dist: number; zoom: number } | null = null;
  private moved = false;

  constructor() {
    // Back / a link: the viewer goes with the page
    inject(Router).events.subscribe((e) => {
      if (e instanceof NavigationStart && this.shot()) this.close(false);
    });
  }

  /** A screenshot in a page: open it here (Ctrl / Shift / middle click keep the browser's new tab). */
  protected onDocClick(e: MouseEvent): void {
    if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const target = e.target as HTMLElement | null;
    const save = target?.closest?.<HTMLAnchorElement>('a.shot-download, a.sv-download');
    if (save) {
      e.preventDefault();
      void this.savePng(save.href, save.download);
      return;
    }
    const a = target?.closest?.<HTMLAnchorElement>('a.shot-link');
    if (!a) return;
    const img = a.querySelector('img');
    e.preventDefault();
    this.opener = a;
    this.nat = { w: img?.naturalWidth || 0, h: img?.naturalHeight || 0 };
    this.z = 1;
    this.zoom.set(1);
    const file = a.parentElement?.querySelector<HTMLAnchorElement>('a.shot-download')?.download ?? '';
    this.shot.set({ src: a.href, file, alt: img?.alt || a.title || '' });
    afterNextRender(
      () => {
        this.closeRef()?.nativeElement.focus({ preventScroll: true });
        if (this.nat.w) this.layout();
      },
      { injector: this.injector },
    );
  }

  /** Save a screenshot as a .png, made here from the site's .webp; the .webp itself when that fails. */
  private async savePng(src: string, file: string): Promise<void> {
    const link = document.createElement('a');
    link.href = src;
    link.download = file;
    try {
      const img = new Image();
      img.src = src;
      await img.decode();
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      canvas.getContext('2d')!.drawImage(img, 0, 0);
      const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, 'image/png'));
      if (blob) {
        link.href = URL.createObjectURL(blob);
        link.download = file.replace(/\.webp$/, '.png');
        setTimeout(() => URL.revokeObjectURL(link.href), 60_000);
      }
    } catch {
      // the link still points to the .webp
    }
    link.click();
  }

  protected onLoad(): void {
    const img = this.imgRef()?.nativeElement;
    if (!img || (img.naturalWidth === this.nat.w && img.naturalHeight === this.nat.h && this.size.w)) return;
    this.nat = { w: img.naturalWidth, h: img.naturalHeight };
    this.layout();
  }

  protected close(restoreFocus = true): void {
    cancelAnimationFrame(this.anim);
    this.shot.set(null);
    this.size = { w: 0, h: 0 };
    this.pointers.clear();
    this.drag = this.pinch = null;
    this.dragging.set(false);
    if (restoreFocus) this.opener?.focus({ preventScroll: true });
    this.opener = null;
  }

  protected onKey(e: KeyboardEvent): void {
    if (!this.shot()) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      this.close();
    } else if ((e.key === '+' || e.key === '=') && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      this.step(1);
    } else if (e.key === '-' && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      this.step(-1);
    } else if (e.key === '0' && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      this.zoomTo(1);
    } else if (e.key === 'Tab') {
      // the focus stays in the viewer
      const items = Array.from(this.dialogRef()?.nativeElement.querySelectorAll<HTMLElement>('button:not(:disabled), a[href]') ?? []).filter(
        (el) => el.offsetParent !== null,
      );
      if (!items.length) return;
      const i = items.indexOf(document.activeElement as HTMLElement);
      const next = e.shiftKey ? (i <= 0 ? items.length - 1 : i - 1) : i === items.length - 1 ? 0 : i + 1;
      e.preventDefault();
      items[next].focus();
    }
  }

  protected onResize(): void {
    if (this.shot()) this.layout(true);
  }

  /** The scale that fits the stage (a little margin around), and the picture drawn at the zoom it had. */
  private layout(keep = false): void {
    const stage = this.stageRef()?.nativeElement;
    if (!stage || !this.nat.w || !this.nat.h) return;
    const pad = stage.clientWidth < 640 ? 12 : 32;
    const old = this.fit;
    this.fit = Math.max(0.05, Math.min((stage.clientWidth - 2 * pad) / this.nat.w, (stage.clientHeight - 2 * pad) / this.nat.h));
    // up to MAX_FIT times the fit, and at least twice the picture's own pixels
    this.max.set(Math.max(MAX_FIT, 2 / this.fit));
    const z = keep ? Math.min(this.max(), (this.z * old) / this.fit) : 1;
    this.apply(keep ? Math.max(1, z) : 1, stage.clientWidth / 2, stage.clientHeight / 2);
  }

  /** Draw the picture at zoom z, keeping the point (x, y) of the stage over the same spot of the picture. */
  private apply(z: number, x: number, y: number): void {
    const stage = this.stageRef()?.nativeElement;
    const canvas = this.canvasRef()?.nativeElement;
    const img = this.imgRef()?.nativeElement;
    if (!stage || !canvas || !img) return;
    const sw = stage.clientWidth;
    const sh = stage.clientHeight;
    const w0 = this.size.w || 1;
    const h0 = this.size.h || 1;
    const clamp = (v: number) => Math.min(1, Math.max(0, v));
    const fx = clamp((stage.scrollLeft + x - Math.max(0, (sw - w0) / 2)) / w0);
    const fy = clamp((stage.scrollTop + y - Math.max(0, (sh - h0) / 2)) / h0);

    this.z = Math.min(this.max(), Math.max(1, z));
    const w = Math.round(this.nat.w * this.fit * this.z);
    const h = Math.round(this.nat.h * this.fit * this.z);
    img.style.width = w + 'px';
    img.style.height = h + 'px';
    canvas.style.width = Math.max(sw, w) + 'px';
    canvas.style.height = Math.max(sh, h) + 'px';
    this.size = { w, h };
    stage.scrollLeft = Math.max(0, (sw - w) / 2) + fx * w - x;
    stage.scrollTop = Math.max(0, (sh - h) / 2) + fy * h - y;
    this.zoom.set(this.z);
    this.percent.set(Math.round(this.fit * this.z * 100));
  }

  /** Zoom smoothly to z, around a point of the stage (its middle when none). */
  zoomTo(z: number, x?: number, y?: number): void {
    const stage = this.stageRef()?.nativeElement;
    if (!stage) return;
    const px = x ?? stage.clientWidth / 2;
    const py = y ?? stage.clientHeight / 2;
    cancelAnimationFrame(this.anim);
    const from = this.z;
    const to = Math.min(this.max(), Math.max(1, z));
    if (lessMotion()) return this.apply(to, px, py);
    const start = performance.now();
    const frame = (now: number) => {
      const t = Math.min(1, (now - start) / 220);
      const ease = 1 - Math.pow(1 - t, 3);
      // the same speed at every size: move in steps of a multiple, not a sum
      this.apply(from * Math.pow(to / from, ease), px, py);
      if (t < 1) this.anim = requestAnimationFrame(frame);
    };
    this.anim = requestAnimationFrame(frame);
  }

  protected step(dir: 1 | -1): void {
    const z = dir > 0 ? this.z * STEP : this.z / STEP;
    this.zoomTo(z < 1.05 ? 1 : z);
  }

  private point(e: { clientX: number; clientY: number }): { x: number; y: number } {
    const r = this.stageRef()!.nativeElement.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  /** Ctrl + wheel and a trackpad pinch zoom; a plain wheel scrolls. */
  protected onWheel(e: WheelEvent): void {
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    cancelAnimationFrame(this.anim);
    const p = this.point(e);
    this.apply(this.z * Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.0025)), p.x, p.y);
  }

  protected onDown(e: PointerEvent): void {
    const stage = this.stageRef()!.nativeElement;
    this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    this.moved = false;
    if (this.pointers.size === 2) {
      const [a, b] = [...this.pointers.values()];
      this.pinch = { dist: Math.hypot(a.x - b.x, a.y - b.y) || 1, zoom: this.z };
      this.drag = null;
    } else if (e.pointerType === 'mouse' && e.button === 0 && this.z > 1.001 && e.target === this.imgRef()?.nativeElement) {
      this.drag = { x: e.clientX, y: e.clientY, left: stage.scrollLeft, top: stage.scrollTop, moved: false };
      stage.setPointerCapture(e.pointerId);
    }
  }

  protected onMove(e: PointerEvent): void {
    if (!this.pointers.has(e.pointerId)) return;
    this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const stage = this.stageRef()!.nativeElement;
    if (this.pinch && this.pointers.size === 2) {
      const [a, b] = [...this.pointers.values()];
      const mid = this.point({ clientX: (a.x + b.x) / 2, clientY: (a.y + b.y) / 2 });
      cancelAnimationFrame(this.anim);
      this.apply((this.pinch.zoom * Math.hypot(a.x - b.x, a.y - b.y)) / this.pinch.dist, mid.x, mid.y);
      this.moved = true;
    } else if (this.drag) {
      const dx = e.clientX - this.drag.x;
      const dy = e.clientY - this.drag.y;
      if (!this.drag.moved && Math.hypot(dx, dy) > 4) {
        this.drag.moved = true;
        this.dragging.set(true);
      }
      if (this.drag.moved) {
        stage.scrollLeft = this.drag.left - dx;
        stage.scrollTop = this.drag.top - dy;
        this.moved = true;
      }
    }
  }

  protected onUp(e: PointerEvent): void {
    this.pointers.delete(e.pointerId);
    if (this.pointers.size < 2) this.pinch = null;
    if (this.drag) {
      this.drag = null;
      this.dragging.set(false);
    }
  }

  /** A click on the picture zooms in there (or fits it back); a click beside it closes the viewer. */
  protected onStageClick(e: MouseEvent): void {
    if (this.moved) {
      this.moved = false;
      return;
    }
    if (e.target !== this.imgRef()?.nativeElement) return this.close();
    const p = this.point(e);
    this.zoomTo(this.z > 1.001 ? 1 : Math.min(this.max(), Math.max(2.5, 1 / this.fit)), p.x, p.y);
  }
}
