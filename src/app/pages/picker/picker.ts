import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { profiles } from '../../content/profiles';
import { site } from '../../content/site';
import { Profile } from '../../content/models';
import { Icon } from '../../shared/icon';
import { NetflixStage3d } from '../../shared/netflix-stage-3d';
import { gradient } from '../../shared/util';

@Component({
  selector: 'app-picker',
  imports: [RouterLink, Icon, NetflixStage3d],
  template: `
    <div class="relative flex min-h-screen flex-col overflow-hidden bg-stream text-white">
      <app-netflix-stage-3d accent="#e50914" secondary="#7f1d1d" />
      <div class="pointer-events-none absolute inset-0 bg-radial from-transparent via-[#141414]/65 to-[#141414]" aria-hidden="true"></div>

      <header class="relative z-10 px-6 py-5 md:px-12">
        <a routerLink="/browse" class="inline-flex min-h-11 items-center font-display text-[42px] tracking-[0.06em] text-accent drop-shadow-[0_2px_14px_rgba(229,9,20,0.5)]">
          {{ site.name.toUpperCase() }}
        </a>
      </header>

      <main class="relative z-10 flex flex-1 flex-col items-center justify-center gap-11 px-6 pb-24 pt-10">
        <h1 class="text-center text-[clamp(34px,5vw,56px)] font-medium tracking-tight drop-shadow-md">Who's watching?</h1>

        <ul class="flex flex-wrap justify-center gap-8">
          @for (p of profiles; track p.id) {
            <li>
              <a
                [routerLink]="p.path"
                data-cursor="play"
                class="group flex w-[156px] flex-col items-center gap-3.5 text-neutral-400 transition-colors hover:text-white focus-visible:text-white"
              >
                <span
                  class="relative flex size-[156px] items-center justify-center overflow-hidden rounded-md border-[3px] border-transparent shadow-2xl shadow-black/60 transition duration-200 group-hover:scale-105 group-hover:border-white group-focus-visible:scale-105 group-focus-visible:border-white"
                  [style.background]="bg(p)"
                >
                  <span class="pointer-events-none absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-white/10" aria-hidden="true"></span>
                  <app-icon [name]="p.icon" [size]="64" [stroke]="1.6" class="relative z-10 text-white drop-shadow" />
                </span>
                <span class="text-lg font-medium">{{ p.label }}</span>
                <span class="text-center text-[13px] leading-snug">{{ p.hint }}</span>
              </a>
            </li>
          }
        </ul>

        <a
          routerLink="/browse"
          class="inline-flex min-h-12 items-center border border-neutral-500 bg-black/30 px-8 text-sm font-semibold uppercase tracking-[0.16em] text-neutral-300 backdrop-blur-xs transition-colors hover:border-white hover:text-white"
        >
          Skip to catalogue
        </a>
      </main>
    </div>
  `,
})
export class Picker {
  protected readonly site = site;
  protected readonly profiles = profiles;
  protected bg(p: Profile) {
    return gradient(p.gradient);
  }
}
