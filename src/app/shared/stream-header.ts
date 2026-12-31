import { isPlatformBrowser } from '@angular/common';
import { afterNextRender, Component, DestroyRef, inject, PLATFORM_ID, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { site } from '../content/site';
import { Icon } from './icon';

@Component({
  selector: 'app-stream-header',
  imports: [RouterLink, Icon],
  template: `
    <header
      class="fixed inset-x-0 top-0 z-30 text-white transition-colors duration-300"
      [class]="scrolled() ? 'bg-[#141414]/95 shadow-lg shadow-black/50 backdrop-blur-md' : 'bg-linear-to-b from-black/85 via-black/40 to-transparent'"
    >
      <div class="mx-auto flex max-w-[1344px] items-center justify-between gap-4 px-6 py-2.5 md:px-12">
        <div class="flex items-center gap-7">
          <a routerLink="/browse" class="inline-flex min-h-11 items-center whitespace-nowrap font-display text-[34px] tracking-[0.05em] text-accent drop-shadow-[0_2px_10px_rgba(229,9,20,0.45)]">
            {{ site.name.toUpperCase() }}
          </a>
          <nav class="hidden items-center gap-1 lg:flex" aria-label="Sections">
            <a routerLink="/browse" class="inline-flex min-h-11 items-center whitespace-nowrap px-2.5 text-sm font-bold text-white">Home</a>
            @for (l of links; track l.fragment) {
              <a routerLink="/browse" [fragment]="l.fragment"
                 class="inline-flex min-h-11 items-center whitespace-nowrap px-2.5 text-sm text-neutral-200 transition-colors hover:text-white">{{ l.label }}</a>
            }
          </nav>
        </div>
        <div class="flex items-center gap-1">
          <button type="button" class="inline-flex min-h-11 items-center px-3 text-sm font-semibold lg:hidden"
                  [attr.aria-expanded]="open()" aria-controls="mobile-nav" (click)="open.set(!open())">
            {{ open() ? 'Close' : 'Menu' }}
          </button>
          <a routerLink="/browse" fragment="contact" aria-label="Contact"
             class="inline-flex size-11 items-center justify-center transition-colors hover:text-white">
            <app-icon name="bell" [size]="21" />
          </a>
          <a routerLink="/" aria-label="Back to macOS Desktop" class="inline-flex min-h-11 items-center px-2 text-xs font-semibold text-neutral-300 transition-colors hover:text-white">
            Desktop
          </a>
          <a routerLink="/profiles" aria-label="Switch profile" class="press inline-flex min-h-11 items-center gap-2 pl-1">
            <span class="inline-flex size-8 items-center justify-center rounded bg-accent text-sm font-extrabold shadow-md shadow-black/40">{{ site.name[0] }}</span>
            <app-icon name="chevron-down" [size]="14" [stroke]="2.4" />
          </a>
        </div>
      </div>
      @if (open()) {
        <nav id="mobile-nav" class="border-t border-white/10 bg-stream/95 px-6 py-2 lg:hidden" aria-label="Sections">
          @for (l of links; track l.fragment) {
            <a routerLink="/browse" [fragment]="l.fragment" (click)="open.set(false)"
               class="flex min-h-12 items-center text-base text-neutral-200">{{ l.label }}</a>
          }
        </nav>
      }
    </header>
  `,
})
export class StreamHeader {
  protected readonly site = site;
  protected readonly open = signal(false);
  protected readonly scrolled = signal(false);

  protected readonly links = [
    { label: 'Projects', fragment: 'projects' },
    { label: 'Top Stack', fragment: 'stack' },
    { label: 'Coming Soon', fragment: 'soon' },
    { label: 'About', fragment: 'about' },
    { label: 'Contact', fragment: 'contact' },
  ];

  constructor() {
    const platformId = inject(PLATFORM_ID);
    const destroyRef = inject(DestroyRef);
    if (!isPlatformBrowser(platformId)) return;

    afterNextRender(() => {
      const onScroll = () => this.scrolled.set(window.scrollY > 24);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      destroyRef.onDestroy(() => window.removeEventListener('scroll', onScroll));
    });
  }
}
