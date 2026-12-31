import { Component, computed, effect, inject, input } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@ui-sdk/angular/accordion';
import { projects } from '../../content/projects';
import { site } from '../../content/site';
import { Icon } from '../../shared/icon';
import { NetflixStage3d } from '../../shared/netflix-stage-3d';
import { ProjectTile } from '../../shared/project-tile';
import { StreamFooter } from '../../shared/stream-footer';
import { StreamHeader } from '../../shared/stream-header';

@Component({
  selector: 'app-project-page',
  imports: [
    RouterLink,
    Icon,
    ProjectTile,
    StreamHeader,
    StreamFooter,
    NetflixStage3d,
    Accordion,
    AccordionItem,
    AccordionHeader,
    AccordionTrigger,
    AccordionPanel,
  ],
  template: `
    <div class="bg-stream text-white">
      <app-stream-header />

      @if (project(); as p) {
        <section class="relative overflow-hidden" [style.background]="heroBg()">
          <app-netflix-stage-3d [accent]="p.gradient[1]" [secondary]="p.gradient[0]" />
          <div class="pointer-events-none absolute inset-0 bg-linear-to-r from-[#141414] via-[#141414]/65 to-transparent" aria-hidden="true"></div>
          <div class="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-linear-to-t from-[#141414] to-transparent" aria-hidden="true"></div>

          <div class="relative z-10 mx-auto flex max-w-336 flex-col gap-4.5 px-6 pb-24 pt-40 md:px-12 md:pt-44">
            <div class="flex items-center gap-2.5">
              <span class="font-display text-[28px] leading-none text-accent drop-shadow-[0_2px_10px_rgba(229,9,20,0.65)]">D</span>
              <span class="font-mono text-xs font-bold uppercase tracking-[0.35em] text-neutral-200">ORIGINAL · {{ p.kind.toUpperCase() }}</span>
            </div>
            <h1 class="font-display text-[clamp(64px,10vw,132px)] leading-[0.88] tracking-[0.015em] drop-shadow-[0_8px_24px_rgba(0,0,0,0.75)]">{{ p.title }}</h1>
            <div class="flex flex-wrap items-center gap-x-3.5 gap-y-2 text-[15px] font-semibold">
              <span class="text-live">{{ p.featured ? '99% Match' : '97% Match' }}</span>
              <span class="text-neutral-200">{{ site.year }}</span>
              <span class="rounded-[2px] border border-neutral-400 px-1.5 py-px text-xs font-bold text-neutral-200">HD</span>
              <span class="text-neutral-200">{{ p.buildLog.length }} Episodes</span>
              <span class="text-neutral-400">·</span>
              <span class="text-neutral-200">{{ p.status }}</span>
            </div>
            <p class="max-w-150 text-[18px] leading-relaxed text-neutral-200 drop-shadow">{{ p.summary }}</p>
            <div class="flex flex-wrap items-center gap-3 pt-2">
              @if (p.links.demo; as demo) {
                <a [href]="demo" target="_blank" rel="noopener" data-cursor="play" class="press inline-flex min-h-12.5 items-center gap-2.5 rounded bg-white px-7 text-lg font-bold text-stream">
                  <app-icon name="play" [size]="22" /><span>Live demo</span>
                </a>
              }
              @if (p.links.source; as src) {
                <a [href]="src" target="_blank" rel="noopener" class="press inline-flex min-h-12.5 items-center gap-2.5 rounded bg-white px-7 text-lg font-bold text-stream shadow-xl shadow-black/40">
                  <app-icon name="code" [size]="22" /><span>View source</span>
                </a>
              }
              <a routerLink="/browse" class="press inline-flex min-h-12.5 items-center gap-2 rounded bg-neutral-600/75 px-6 text-base font-bold text-white backdrop-blur-xs">
                <app-icon name="arrow-left" [size]="18" /><span>All projects</span>
              </a>
            </div>
          </div>
        </section>

        <main class="mx-auto flex max-w-336 flex-wrap items-start gap-x-16 gap-y-12 px-6 pb-20 pt-4 md:px-12">
          @if (p.buildLog.length) {
            <section class="flex min-w-0 flex-[2_1_560px] flex-col gap-4">
              <div class="flex items-baseline justify-between gap-4">
                <h2 class="text-2xl font-bold">Episodes · Build Log</h2>
                <span class="font-mono text-xs uppercase tracking-widest text-neutral-400">{{ p.buildLog.length }} Parts</span>
              </div>
              <div uiAccordion hiddenUntilFound [defaultValue]="[p.buildLog[0].title]" class="border-t border-neutral-700">
                @for (step of p.buildLog; track step.title; let i = $index) {
                  <div uiAccordionItem [value]="step.title" class="border-b border-neutral-700">
                    <h3 uiAccordionHeader class="m-0">
                      <button
                        uiAccordionTrigger
                        class="group flex min-h-18 w-full items-center gap-6 px-4 py-5 text-left transition-colors hover:bg-neutral-800 data-open:bg-neutral-800"
                      >
                        <span class="min-w-8 font-display text-[32px] leading-none text-neutral-300 group-data-open:text-accent">{{ i + 1 }}</span>
                        <span class="flex flex-1 flex-col gap-1">
                          <span class="text-[17px] font-semibold">{{ step.title }}</span>
                          <span class="font-mono text-xs text-neutral-400">{{ step.tag }}</span>
                        </span>
                        <app-icon name="chevron-down" [size]="20" class="text-neutral-300 transition-transform group-data-open:rotate-180" />
                      </button>
                    </h3>
                    <div uiAccordionPanel class="bg-neutral-800">
                      <p class="px-4 pb-6 pl-18 text-[15px] leading-[1.7] text-fine">{{ step.body }}</p>
                    </div>
                  </div>
                }
              </div>
            </section>
          }

          <aside class="flex min-w-0 flex-[1_1_300px] flex-col gap-4 text-sm leading-relaxed">
            <p><span class="text-neutral-500">Creator &amp; Role: </span><span class="text-neutral-200">{{ p.role }}</span></p>
            <p><span class="text-neutral-500">Genre: </span><span class="text-neutral-200">{{ p.kind }}</span></p>
            <div>
              <p class="mb-2 text-neutral-500">Cast (Tech Stack):</p>
              <ul class="flex flex-wrap gap-2">
                @for (t of p.tech; track t) {
                  <li class="rounded-full border border-neutral-700 bg-stream-card px-3 py-1 font-mono text-xs text-neutral-200">{{ t }}</li>
                }
              </ul>
            </div>
          </aside>
        </main>

        @if (others().length) {
          <section class="mx-auto flex max-w-336 flex-col gap-4 px-6 pb-24 md:px-12">
            <h2 class="text-2xl font-bold">More Like This</h2>
            <div class="flex flex-wrap gap-4">
              @for (o of others(); track o.slug) {
                <app-project-tile [project]="o" />
              }
            </div>
          </section>
        }
      } @else {
        <main class="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center gap-5 px-6 text-center">
          <h1 class="font-display text-7xl leading-none">Title not found</h1>
          <p class="text-fine">There's no project with that name.</p>
          <a routerLink="/browse" class="press inline-flex min-h-12 items-center rounded bg-white px-7 font-bold text-stream">Back to browse</a>
        </main>
      }

      <app-stream-footer />
    </div>
  `,
})
export class ProjectPage {
  private readonly title = inject(Title);

  readonly slug = input.required<string>();

  protected readonly site = site;

  protected readonly project = computed(() => projects.find((p) => p.slug === this.slug()));
  protected readonly others = computed(() => projects.filter((p) => p.slug !== this.slug()));

  protected readonly heroBg = computed(() => {
    const p = this.project();
    if (!p) return '#141414';
    const [from, to] = p.gradient;
    return (
      `linear-gradient(0deg, #141414 4%, transparent 60%), ` +
      `radial-gradient(circle at 74% 32%, ${to} 0, transparent 48%), ` +
      `linear-gradient(135deg, ${from}, #141414)`
    );
  });

  constructor() {
    effect(() => {
      const p = this.project();
      this.title.setTitle(p ? `${p.title} · ${site.name}` : `Not found · ${site.name}`);
    });
  }
}
