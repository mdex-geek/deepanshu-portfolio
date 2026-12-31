import { isPlatformBrowser } from '@angular/common';
import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  PLATFORM_ID,
  signal,
  viewChild,
} from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';

type CursorMode = 'default' | 'pointer' | 'play';

@Component({
  selector: 'app-netflix-cursor',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: `
    .cursor-ring,
    .cursor-dot {
      position: fixed;
      top: 0;
      left: 0;
      pointer-events: none;
      z-index: 9999;
      will-change: transform, width, height, opacity;
    }

    .cursor-ring {
      width: 34px;
      height: 34px;
      border-radius: 9999px;
      border: 1.5px solid rgba(229, 9, 20, 0.72);
      background: rgba(229, 9, 20, 0.06);
      box-shadow: 0 0 18px rgba(229, 9, 20, 0.22);
      display: flex;
      align-items: center;
      justify-content: center;
      color: #ffffff;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.08em;
      transition:
        width 180ms cubic-bezier(0.22, 1, 0.36, 1),
        height 180ms cubic-bezier(0.22, 1, 0.36, 1),
        background-color 180ms ease,
        border-color 180ms ease,
        opacity 180ms ease;
    }

    .cursor-ring[data-mode='pointer'] {
      width: 48px;
      height: 48px;
      border-color: #e50914;
      background: rgba(229, 9, 20, 0.14);
      box-shadow: 0 0 26px rgba(229, 9, 20, 0.38);
    }

    .cursor-ring[data-mode='play'] {
      width: 62px;
      height: 62px;
      border-color: #ffffff;
      background: rgba(229, 9, 20, 0.9);
      box-shadow: 0 0 30px rgba(229, 9, 20, 0.65);
    }

    .cursor-ring[data-pressed='true'] {
      width: 28px;
      height: 28px;
    }

    .cursor-dot {
      width: 7px;
      height: 7px;
      border-radius: 9999px;
      background: #e50914;
      box-shadow: 0 0 10px rgba(229, 9, 20, 0.95);
      transition: opacity 140ms ease;
    }
  `,
  template: `
    @if (enabled()) {
      <div
        #ring
        class="cursor-ring"
        [attr.data-mode]="mode()"
        [attr.data-pressed]="pressed()"
        [style.opacity]="visible() ? 1 : 0"
        aria-hidden="true"
      >
        @if (mode() === 'play') {
          <span class="pl-0.5 text-sm leading-none">▶</span>
        }
      </div>
      <div
        #dot
        class="cursor-dot"
        [style.opacity]="visible() && mode() !== 'play' ? 1 : 0"
        aria-hidden="true"
      ></div>
    }
  `,
})
export class NetflixCursor {
  private readonly ringRef = viewChild<ElementRef<HTMLDivElement>>('ring');
  private readonly dotRef = viewChild<ElementRef<HTMLDivElement>>('dot');

  protected readonly enabled = signal(false);
  protected readonly visible = signal(false);
  protected readonly pressed = signal(false);
  protected readonly mode = signal<CursorMode>('default');

  constructor() {
    const platformId = inject(PLATFORM_ID);
    const destroyRef = inject(DestroyRef);
    const router = inject(Router);

    if (!isPlatformBrowser(platformId)) return;

    const navSub = router.events.subscribe((e) => {
      if (e instanceof NavigationEnd) {
        this.mode.set('default');
        this.pressed.set(false);
      }
    });
    destroyRef.onDestroy(() => navSub.unsubscribe());

    afterNextRender(() => {
      const finePointer = window.matchMedia('(pointer: fine)').matches;
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!finePointer || reducedMotion) return;

      this.enabled.set(true);
      document.documentElement.classList.add('netflix-cursor-on');

      let targetX = -100;
      let targetY = -100;
      let ringX = -100;
      let ringY = -100;
      let rafId = 0;

      const resolveMode = (target: EventTarget | null): CursorMode => {
        if (!(target instanceof Element)) return 'default';
        if (target.closest('[data-cursor="play"]')) return 'play';
        if (target.closest('a, button, [role="button"], [role="menuitem"], [role="radio"], input, textarea, label')) {
          return 'pointer';
        }
        return 'default';
      };

      const onMove = (e: PointerEvent) => {
        targetX = e.clientX;
        targetY = e.clientY;
        if (!this.visible()) {
          ringX = targetX;
          ringY = targetY;
          this.visible.set(true);
        }
        this.mode.set(resolveMode(e.target));
      };

      const onDown = () => this.pressed.set(true);
      const onUp = () => this.pressed.set(false);
      const onLeave = () => this.visible.set(false);

      const tick = () => {
        ringX += (targetX - ringX) * 0.19;
        ringY += (targetY - ringY) * 0.19;

        const ring = this.ringRef()?.nativeElement;
        if (ring) {
          ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
        }
        const dot = this.dotRef()?.nativeElement;
        if (dot) {
          dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
        }
        rafId = window.requestAnimationFrame(tick);
      };

      window.addEventListener('pointermove', onMove, { passive: true });
      window.addEventListener('pointerdown', onDown, { passive: true });
      window.addEventListener('pointerup', onUp, { passive: true });
      document.addEventListener('mouseleave', onLeave);
      rafId = window.requestAnimationFrame(tick);

      destroyRef.onDestroy(() => {
        window.cancelAnimationFrame(rafId);
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerdown', onDown);
        window.removeEventListener('pointerup', onUp);
        document.removeEventListener('mouseleave', onLeave);
        document.documentElement.classList.remove('netflix-cursor-on');
      });
    });
  }
}
