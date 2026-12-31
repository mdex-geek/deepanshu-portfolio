import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Toggle } from '@ui-sdk/angular/toggle';
import { chapters, testimonials } from '../../content/about';
import { projects } from '../../content/projects';
import { roadmap } from '../../content/roadmap';
import { site } from '../../content/site';
import { skillGroups, topStack } from '../../content/skills';
import { Gradient } from '../../content/models';
import { Icon } from '../../shared/icon';
import { NetflixStage3d } from '../../shared/netflix-stage-3d';
import { ProjectTile } from '../../shared/project-tile';
import { Row } from '../../shared/row';
import { StreamFooter } from '../../shared/stream-footer';
import { StreamHeader } from '../../shared/stream-header';
import { gradient } from '../../shared/util';

@Component({
  selector: 'app-browse',
  imports: [RouterLink, Icon, Row, ProjectTile, StreamHeader, StreamFooter, Toggle, NetflixStage3d],
  template: `
    <div class="bg-stream text-white">
      <app-stream-header />

      <section class="hero-glow relative overflow-hidden">
        <app-netflix-stage-3d accent="#e50914" secondary="#7f1d1d" />
        <div class="pointer-events-none absolute inset-0 bg-linear-to-r from-[#141414] via-[#141414]/65 to-transparent" aria-hidden="true"></div>
        <div class="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-linear-to-t from-stream via-stream/75 to-transparent" aria-hidden="true"></div>

        <div class="relative z-10 mx-auto flex max-w-[1344px] flex-wrap items-center gap-12 px-6 pb-40 pt-40 md:px-12 md:pt-44">
          <div class="flex min-w-0 flex-[1_1_520px] flex-col gap-4.5">
            <div class="flex items-center gap-2.5">
              <span class="font-display text-[30px] leading-none text-accent drop-shadow-[0_2px_10px_rgba(229,9,20,0.65)]">D</span>
              <span class="font-mono text-xs font-bold uppercase tracking-[0.35em] text-neutral-200">SERIES · {{ site.year }}</span>
            </div>

            <h1 class="font-display text-[clamp(72px,11vw,144px)] leading-[0.88] tracking-[0.015em] drop-shadow-[0_8px_24px_rgba(0,0,0,0.75)]">{{ site.name }}</h1>

            <div class="flex flex-wrap items-center gap-x-3.5 gap-y-2 text-[15px] font-semibold">
              <span class="text-live">98% Match</span>
              <span class="text-neutral-300">{{ site.year }}</span>
              <span class="rounded-[2px] border border-neutral-400 px-1.5 py-px text-xs font-bold text-neutral-200">JAVA 27</span>
              <span class="rounded-[2px] border border-neutral-500 px-1.5 py-px text-[11px] font-bold text-neutral-200">HD</span>
              <span class="text-neutral-200">{{ projects.length }} Projects</span>
              <span class="text-neutral-400">·</span>
              <span class="text-neutral-200">{{ site.location }}</span>
            </div>

            <p class="max-w-[540px] text-[18px] leading-relaxed text-neutral-200 drop-shadow">{{ site.headline }}</p>

            <div class="flex flex-wrap items-center gap-3 pt-2">
              <a routerLink="/projects/api-monitor" data-cursor="play" class="press inline-flex min-h-[50px] items-center gap-2.5 rounded bg-white px-7 text-lg font-bold text-stream shadow-xl shadow-black/40">
                <app-icon name="play" [size]="22" />
                <span>Play Featured</span>
              </a>
              <a routerLink="/recruiter" class="press inline-flex min-h-[50px] items-center gap-2.5 rounded bg-neutral-600/75 px-7 text-lg font-bold text-white backdrop-blur-xs">
                <app-icon name="info" [size]="22" />
                <span>Recruiter Info</span>
              </a>
              <button
                uiToggle
                [(pressed)]="saved"
                aria-label="Add to My List"
                class="press inline-flex size-[50px] items-center justify-center rounded-full border-2 border-neutral-400 bg-neutral-900/70 backdrop-blur-xs data-pressed:border-live data-pressed:bg-live/20"
              >
                <app-icon [name]="saved() ? 'check' : 'plus'" [size]="22" [stroke]="2.6" />
              </button>
              @if (saved()) {
                <span class="text-sm font-medium text-neutral-200" role="status">Added to My List</span>
              }
            </div>
          </div>

          <div class="flex min-w-0 flex-[1_1_320px] justify-end">
            <div class="w-full max-w-[440px] overflow-hidden rounded-[10px] border border-white/15 bg-black/75 font-mono text-sm leading-[1.8] shadow-2xl shadow-black/80 backdrop-blur-md">
              <div class="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                <div class="flex gap-2">
                  <span class="size-2.5 rounded-full bg-[#e50914]"></span>
                  <span class="size-2.5 rounded-full bg-neutral-600"></span>
                  <span class="size-2.5 rounded-full bg-neutral-600"></span>
                </div>
                <span class="text-[11px] tracking-wider text-neutral-400">DEEPANSHU · 3D LIVE</span>
              </div>
              <div class="flex flex-col px-5 py-[18px]">
                <span class="text-neutral-400">$ whoami</span>
                <span>{{ site.name.toLowerCase() }}, {{ site.role.toLowerCase() }}</span>
                <span class="pt-2.5 text-neutral-400">$ stack --list</span>
                <span>{{ backendLine }}</span>
                <span>{{ frontendLine }}</span>
                <span class="pt-2.5 text-neutral-400">$ now --building</span>
                <span class="text-live">{{ site.nowBuilding.toLowerCase() }}<span class="ml-1.5 inline-block h-4 w-[9px] animate-blink bg-live align-[-2px]"></span></span>
              </div>
            </div>
          </div>
        </div>

        <div class="absolute bottom-28 right-0 z-10 hidden items-center sm:flex">
          <button
            uiToggle
            [(pressed)]="muted"
            aria-label="Mute intro"
            class="press mr-3.5 inline-flex size-11 items-center justify-center rounded-full border-2 border-neutral-400 bg-black/55 backdrop-blur-xs data-pressed:border-white"
          >
            <app-icon [name]="muted() ? 'volume-off' : 'volume-on'" [size]="20" />
          </button>
          <span class="border-l-[3px] border-neutral-200 bg-neutral-800/75 py-2 pl-4 pr-10 text-sm font-semibold tracking-wide backdrop-blur-xs">{{ site.status }}</span>
        </div>
      </section>

      <main class="relative z-10 -mt-24 flex flex-col gap-14 pb-6">
        @if (continueList.length) {
          <app-row title="Continue Building" anchor="continue">
            @for (p of continueList; track p.slug; let i = $index) {
              <a
                [routerLink]="['/projects', p.slug]"
                data-cursor="play"
                class="group flex w-80 shrink-0 snap-start flex-col rounded-md bg-stream-card shadow-lg shadow-black/50 ring-1 ring-white/5 transition duration-250 hover:z-20 hover:scale-[1.08] hover:shadow-2xl hover:shadow-black/90 hover:ring-white/20"
              >
                <div class="relative flex h-[180px] flex-col justify-between overflow-hidden rounded-t-md p-4" [style.background]="bg(p.gradient)">
                  <div class="pointer-events-none absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-black/25" aria-hidden="true"></div>
                  <span class="relative z-10 font-display text-2xl leading-none text-accent drop-shadow">D</span>
                  <span class="relative z-10 font-display text-[38px] leading-none tracking-[0.03em] drop-shadow">{{ p.title }}</span>
                  <div class="absolute inset-x-0 bottom-0 h-1 bg-white/20">
                    <div class="h-full bg-accent" [style.width.%]="78 - i * 14"></div>
                  </div>
                </div>
                <div class="flex flex-col gap-1 px-3.5 py-3">
                  <span class="text-sm font-semibold">{{ p.title }}</span>
                  <span class="text-[13px] text-fine">{{ p.next }}</span>
                </div>
              </a>
            }
          </app-row>
        }

        <app-row title="Trending Projects" anchor="projects">
          @for (p of projects; track p.slug) {
            <app-project-tile [project]="p" />
          }
        </app-row>

        <app-row title="Top 6 in My Stack Today" anchor="stack" [alignEnd]="true">
          @for (s of topStack; track s.name; let i = $index) {
            <div class="flex shrink-0 snap-start items-end">
              <span class="font-display text-[210px] leading-[0.78] text-stream [-webkit-text-stroke:3px_#737373]" aria-hidden="true">{{ i + 1 }}</span>
              <div
                class="relative -ml-[20px] flex h-[200px] w-[144px] flex-col justify-between overflow-hidden rounded-md p-3.5 shadow-xl shadow-black/70 ring-1 ring-white/10 transition duration-200 hover:scale-[1.07] hover:ring-white/30"
                [style.background]="bg(s.gradient, 160)"
              >
                <div class="pointer-events-none absolute inset-0 bg-linear-to-t from-black/65 via-transparent to-black/20" aria-hidden="true"></div>
                <span class="relative z-10 font-display text-xl leading-none text-accent">D</span>
                <span class="relative z-10 text-xl font-bold drop-shadow">{{ s.name }}</span>
              </div>
            </div>
          }
        </app-row>

        @if (soon.length) {
          <app-row title="Coming Soon" anchor="soon">
            @for (r of soon; track r.title) {
              <div class="flex w-80 shrink-0 snap-start flex-col rounded-md bg-stream-card ring-1 ring-white/5">
                <div class="relative flex h-[180px] flex-col justify-between overflow-hidden rounded-t-md p-4" [style.background]="bg(r.gradient)">
                  <div class="pointer-events-none absolute inset-0 bg-linear-to-t from-black/75 via-transparent to-black/20" aria-hidden="true"></div>
                  <span class="relative z-10 self-start rounded-[2px] bg-black/65 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-200">{{ r.column }}</span>
                  <span class="relative z-10 font-display text-3xl leading-none tracking-[0.03em] drop-shadow">{{ r.title }}</span>
                </div>
                <div class="flex flex-col gap-1 px-3.5 py-3">
                  <span class="text-sm font-semibold">{{ r.kind }}</span>
                  <span class="text-[13px] leading-snug text-fine">{{ r.tech }}</span>
                </div>
              </div>
            }
          </app-row>
        }

        <app-row title="About Me, in Chapters" anchor="about">
          @for (c of chapters; track c.title; let i = $index) {
            <div class="flex w-[380px] shrink-0 snap-start flex-col gap-3 rounded-md bg-stream-panel p-6 ring-1 ring-white/5">
              <span class="font-mono text-xs tracking-[0.08em] text-accent-soft">EPISODE {{ i + 1 }} · {{ c.label.toUpperCase() }}</span>
              <span class="text-xl font-semibold">{{ c.title }}</span>
              <span class="text-[15px] leading-relaxed text-fine">{{ c.body }}</span>
            </div>
          }
        </app-row>

        @if (testimonials.length) {
          <app-row title="What people say" anchor="reviews">
            @for (t of testimonials; track t.name) {
              <figure class="flex w-[380px] shrink-0 snap-start flex-col gap-4 rounded-md border border-stream-line p-6">
                <blockquote class="text-base leading-relaxed text-neutral-200">{{ t.quote }}</blockquote>
                <figcaption class="text-[13px] text-neutral-400">{{ t.name }}, {{ t.role }}</figcaption>
              </figure>
            }
          </app-row>
        }
      </main>

      <app-stream-footer />
    </div>
  `,
})
export class Browse {
  protected readonly site = site;
  protected readonly projects = projects;
  protected readonly topStack = topStack;
  protected readonly chapters = chapters;
  protected readonly testimonials = testimonials;

  protected readonly saved = signal<boolean | 'mixed'>(false);
  protected readonly muted = signal<boolean | 'mixed'>(true);

  protected readonly continueList = projects.filter((p) => p.next);
  protected readonly soon = roadmap.filter((r) => r.column !== 'Building now');

  protected readonly backendLine = list(skillGroups[1]?.items.slice(0, 3) ?? []);
  protected readonly frontendLine = list(skillGroups[2]?.items.slice(0, 3) ?? []);

  protected bg(g: Gradient, angle = 135) {
    return gradient(g, angle);
  }
}

function list(items: string[]): string {
  return items.map((i) => i.toLowerCase().replace(/\s+/g, '-')).join(' · ');
}
