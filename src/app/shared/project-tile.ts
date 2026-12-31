import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project } from '../content/models';
import { Icon } from './icon';
import { gradient } from './util';

@Component({
  selector: 'app-project-tile',
  imports: [RouterLink, Icon],
  template: `
    <a
      [routerLink]="['/projects', project().slug]"
      data-cursor="play"
      class="group relative flex w-80 shrink-0 snap-start flex-col rounded-md bg-stream-card text-white shadow-lg shadow-black/40 ring-1 ring-white/5 transition duration-250 hover:z-20 hover:scale-[1.09] hover:shadow-2xl hover:shadow-black/90 hover:ring-white/20 focus-visible:z-20 focus-visible:scale-[1.09]"
    >
      <div class="relative flex h-[180px] flex-col justify-between overflow-hidden rounded-t-md p-4" [style.background]="bg()">
        <div class="pointer-events-none absolute inset-0 bg-linear-to-t from-black/80 via-black/15 to-black/30" aria-hidden="true"></div>
        <div class="relative z-10 flex items-center justify-between">
          <span class="font-display text-2xl leading-none tracking-wider text-accent drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">D</span>
          @if (project().featured) {
            <span class="rounded-[2px] bg-accent px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white">Top Pick</span>
          }
        </div>
        <span class="relative z-10 font-display text-[38px] leading-[0.95] tracking-[0.03em] drop-shadow-[0_3px_10px_rgba(0,0,0,0.85)]">{{ project().title }}</span>
      </div>

      <div class="flex flex-col gap-1 px-3.5 py-3">
        <div class="flex items-center gap-2 text-xs font-semibold">
          <span class="text-live">{{ project().featured ? '99% Match' : '97% Match' }}</span>
          <span class="rounded-[2px] border border-neutral-500 px-1 py-px text-[10px] text-neutral-300">HD</span>
          <span class="truncate text-neutral-300">{{ project().status }}</span>
        </div>
        <span class="line-clamp-2 text-sm leading-snug text-fine">{{ project().tagline }}</span>
      </div>

      <div class="max-h-0 overflow-hidden px-3.5 opacity-0 transition-all duration-300 group-hover:max-h-28 group-hover:opacity-100 group-focus-visible:max-h-28 group-focus-visible:opacity-100">
        <div class="flex items-center gap-2 pb-2">
          <span class="inline-flex size-[34px] items-center justify-center rounded-full border-2 border-white bg-white text-stream"><app-icon name="play" [size]="16" /></span>
          <span class="inline-flex size-[34px] items-center justify-center rounded-full border-2 border-neutral-400 bg-neutral-900/80"><app-icon name="plus" [size]="16" [stroke]="2.4" /></span>
          <span class="ml-auto inline-flex size-[34px] items-center justify-center rounded-full border-2 border-neutral-400 bg-neutral-900/80"><app-icon name="chevron-down" [size]="16" [stroke]="2.4" /></span>
        </div>
        <div class="flex flex-wrap gap-x-2 gap-y-1 pb-3.5 text-xs text-neutral-200">
          @for (t of project().tech.slice(0, 3); track t) {
            @if (!$first) { <span class="text-neutral-500">•</span> }
            <span>{{ t }}</span>
          }
        </div>
      </div>
    </a>
  `,
})
export class ProjectTile {
  readonly project = input.required<Project>();
  protected bg() {
    return gradient(this.project().gradient);
  }
}
