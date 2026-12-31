import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../shared/icon';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink, Icon],
  template: `
    <main class="flex min-h-screen flex-col items-center justify-center gap-6 bg-stream px-6 text-center text-white">
      <p class="font-mono text-sm tracking-[0.14em] text-neutral-400">ERROR 404</p>
      <h1 class="font-display text-[clamp(64px,12vw,140px)] leading-[0.9] tracking-[0.01em]">This title isn't available</h1>
      <p class="max-w-md text-fine">The page you're looking for doesn't exist. It may have moved.</p>
      <a routerLink="/browse" class="press inline-flex min-h-12 items-center gap-2 rounded bg-white px-7 text-base font-bold text-stream">
        <app-icon name="arrow-left" [size]="18" [stroke]="2.4" />
        <span>Back to browse</span>
      </a>
    </main>
  `,
})
export class NotFound {}
