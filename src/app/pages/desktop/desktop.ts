import { isPlatformBrowser } from '@angular/common';
import {
  afterNextRender,
  Component,
  computed,
  DestroyRef,
  inject,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { projects } from '../../content/projects';
import { education } from '../../content/resume';
import { site } from '../../content/site';
import { skillGroups } from '../../content/skills';
import { Icon } from '../../shared/icon';
import { NetflixStage3d } from '../../shared/netflix-stage-3d';

type BrowserPhase = 'closed' | 'typing' | 'loading' | 'netflix';
type ResumeTrack = 'backend' | 'ai';

const BACKEND_SLUGS = new Set(['api-monitor', 'localsend', 'devpilot', 'octokit']);
const AI_SLUGS = new Set(['askdb', 'devpilot', 'emotion-prediction']);

@Component({
  selector: 'app-desktop',
  imports: [RouterLink, Icon, NetflixStage3d],
  styles: `
    .sf-font {
      font-family:
        -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'SF Pro Display', 'Inter', system-ui,
        sans-serif;
    }

    .traffic-lights .tl-glyph {
      opacity: 0;
      transition: opacity 110ms ease;
    }

    .traffic-lights:hover .tl-glyph {
      opacity: 1;
    }

    .dock-item {
      transition: transform 190ms cubic-bezier(0.22, 1, 0.36, 1);
      transform-origin: bottom center;
    }

    .dock-shelf {
      background: linear-gradient(180deg, rgb(255 255 255 / 0.22) 0%, rgb(255 255 255 / 0.1) 100%);
      box-shadow:
        inset 0 1px 0 rgb(255 255 255 / 0.38),
        inset 0 -1px 0 rgb(0 0 0 / 0.25),
        0 24px 60px rgb(0 0 0 / 0.65);
    }

    .macos-window-shadow {
      box-shadow:
        0 0 0 0.5px rgb(255 255 255 / 0.22),
        0 34px 90px -12px rgb(0 0 0 / 0.8),
        0 12px 30px -8px rgb(0 0 0 / 0.55);
    }

    .wallpaper-silk {
      background: radial-gradient(circle at 50% 50%, transparent 56%, rgb(0 0 0 / 0.56) 100%);
    }
  `,
  template: `
    <div
      class="sf-font macos-wallpaper relative flex min-h-screen flex-col overflow-hidden text-white select-none"
    >
      <!-- Deep Space & Orbital Horizon + Live 3D Rotating Earth in Angular Three -->
      <div class="wallpaper-silk pointer-events-none absolute inset-0" aria-hidden="true"></div>
      <app-netflix-stage-3d accent="#38bdf8" secondary="#1d4ed8" variant="macos" />

      <!-- Authentic macOS Top Menu Bar (28px, real Apple SVG, Control Center, Clock) -->
      <header
        class="relative z-40 flex h-7 items-center justify-between border-b border-white/10 bg-black/32 px-3.5 text-[12.5px] font-medium text-white/95 backdrop-blur-2xl"
      >
        <div class="flex items-center gap-3.5">
          <!-- Real Apple Silhouette SVG (never tofu box on Windows) -->
          <span class="inline-flex items-center" aria-hidden="true">
            <svg viewBox="0 0 170 170" class="size-3.5 fill-white">
              <path
                d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.13-1.9-14.34-6.08-3.69-3.03-7.61-7.82-11.77-14.37-5.93-9.29-10.72-20.06-14.38-32.33C18.67 89.62 17 77.77 17 66.85c0-13.06 3.26-23.95 9.79-32.65 6.52-8.71 14.66-13.19 24.41-13.45 4.91 0 10.74 1.56 17.5 4.66 6.75 3.11 11.09 4.69 13.02 4.74 1.45 0 6.31-1.84 14.57-5.51 8.26-3.66 15.22-5.18 20.89-4.57 15.42 1.24 27.01 7.31 34.76 18.23-13.79 8.37-20.57 20.09-20.34 35.15.23 11.72 4.49 21.48 12.77 29.27 3.81 3.62 8.18 6.42 13.11 8.42-1.05 3.16-2.21 6.19-3.48 9.11zM119.22 31.01c0 9.16-3.35 17.71-10.03 25.62-8.06 9.43-17.81 14.88-28.39 14.03-.13-1.09-.2-2.24-.2-3.45 0-8.79 3.83-18.2 10.63-25.89 3.39-3.89 7.71-7.12 12.95-9.69 5.23-2.55 10.17-3.96 14.83-4.21.14 1.22.21 2.41.21 3.59z"
              />
            </svg>
          </span>
          <span class="font-semibold tracking-tight text-white">{{ activeApp() }}</span>
          <nav class="hidden items-center gap-3.5 text-white/80 md:flex" aria-label="macOS menu">
            <button
              type="button"
              (click)="openResume()"
              class="rounded px-1.5 py-0.5 hover:bg-white/15 hover:text-white"
            >
              File
            </button>
            <button
              type="button"
              (click)="toggleSidebar()"
              class="rounded px-1.5 py-0.5 hover:bg-white/15 hover:text-white"
            >
              View
            </button>
            <button
              type="button"
              (click)="openSafari()"
              class="rounded px-1.5 py-0.5 hover:bg-white/15 hover:text-white"
            >
              Open Netflix
            </button>
            <a
              routerLink="/recruiter"
              class="rounded px-1.5 py-0.5 hover:bg-white/15 hover:text-white"
              >Recruiter</a
            >
            <a
              routerLink="/developer"
              class="rounded px-1.5 py-0.5 hover:bg-white/15 hover:text-white"
              >Developer</a
            >
          </nav>
        </div>

        <div class="flex items-center gap-3">
          <a
            routerLink="/browse"
            class="rounded-full bg-white/14 px-2.5 py-0.5 text-[11px] font-semibold text-white transition-colors hover:bg-accent"
          >
            Skip to Portfolio →
          </a>

          <!-- Spotlight Search Icon -->
          <button
            type="button"
            (click)="openSafari()"
            aria-label="Spotlight open Netflix"
            class="hidden rounded p-0.5 hover:bg-white/15 sm:inline-flex"
          >
            <svg viewBox="0 0 20 20" class="size-3.5 stroke-white/90" fill="none" stroke-width="2">
              <circle cx="8.5" cy="8.5" r="5.5" />
              <path d="M13 13l4.2 4.2" stroke-linecap="round" />
            </svg>
          </button>

          <!-- Control Center Toggles Icon -->
          <svg
            viewBox="0 0 20 20"
            class="hidden size-3.5 fill-white/90 md:block"
            aria-hidden="true"
          >
            <rect x="2" y="4" width="16" height="4.5" rx="2.25" fill-opacity="0.35" />
            <circle cx="13.5" cy="6.25" r="2.1" />
            <rect x="2" y="11.5" width="16" height="4.5" rx="2.25" fill-opacity="0.35" />
            <circle cx="6.5" cy="13.75" r="2.1" />
          </svg>

          <span class="text-[12px] font-medium tracking-tight text-white/95 tabular-nums">{{
            clockText()
          }}</span>
        </div>
      </header>

      <!-- Desktop Canvas -->
      <main
        class="relative z-10 flex w-full flex-1 items-center justify-center px-3 pb-28 pt-4 md:px-6"
      >
        <!-- Authentic macOS Desktop Icons (Top-Right Grid) -->
        <div
          class="pointer-events-auto absolute right-5 top-5 hidden flex-col items-end gap-4 xl:flex"
        >
          <button
            type="button"
            (click)="openResume()"
            class="group flex w-24 flex-col items-center gap-1.5 rounded-lg p-1.5 text-center transition-colors hover:bg-white/12 focus-visible:bg-white/20"
          >
            <div
              class="relative flex h-14 w-11 flex-col justify-between overflow-hidden rounded-[4px] border border-black/15 bg-white p-1.5 shadow-xl"
            >
              <div class="h-1 w-6 rounded-full bg-[#1d4ed8]"></div>
              <div class="space-y-1">
                <div class="h-0.5 w-full bg-neutral-300"></div>
                <div class="h-0.5 w-5/6 bg-neutral-300"></div>
                <div class="h-0.5 w-4/5 bg-neutral-300"></div>
              </div>
              <span
                class="self-end rounded-[2px] bg-[#dc2626] px-1 py-px text-[7px] font-extrabold text-white"
                >PDF</span
              >
            </div>
            <span
              class="rounded px-1.5 py-0.5 text-[11px] font-medium leading-tight text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)] group-hover:bg-[#2563eb]"
            >
              Backend_Resume.pdf
            </span>
          </button>

          <button
            type="button"
            (click)="openSafari()"
            data-cursor="play"
            class="group flex w-24 flex-col items-center gap-1.5 rounded-lg p-1.5 text-center transition-colors hover:bg-white/12"
          >
            <div
              class="macos-squircle flex size-13 items-center justify-center bg-[#141414] ring-1 ring-white/15"
            >
              <svg viewBox="0 0 32 32" class="size-7" aria-hidden="true">
                <path d="M8 4h5v24H8z" fill="#b1060f" />
                <path d="M19 4h5v24h-5z" fill="#b1060f" />
                <path d="M8 4h5l11 24h-5z" fill="#e50914" />
              </svg>
            </div>
            <span
              class="rounded px-1.5 py-0.5 text-[11px] font-medium leading-tight text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)] group-hover:bg-[#2563eb]"
            >
              Netflix.webloc
            </span>
          </button>
        </div>

        <!-- WINDOW 1: Authentic Draggable macOS Preview.app Window (Resume) -->
        @if (resumeOpen()) {
          <section
            aria-label="Preview Resume window"
            (pointerdown)="focused.set('resume')"
            class="macos-window-shadow flex flex-col overflow-hidden rounded-[14px] bg-[#1e2028]/95 backdrop-blur-2xl transition-[opacity,transform,width,height] duration-200"
            [style.transform]="
              resumeExpanded()
                ? 'none'
                : 'translate3d(' + resumePos().x + 'px,' + resumePos().y + 'px,0)'
            "
            [class]="
              resumeExpanded()
                ? 'fixed inset-x-3 bottom-22 top-9 z-30'
                : 'h-[72vh] max-h-[670px] w-full max-w-[820px]'
            "
            [class.opacity-60]="browserPhase() !== 'closed' && focused() === 'safari'"
          >
            <!-- Real macOS Preview Unified Titlebar (Drag Handle) -->
            <div
              (pointerdown)="startDrag($event, 'resume')"
              class="flex h-11 shrink-0 cursor-grab items-center justify-between gap-2 border-b border-white/10 bg-[#2a2c35]/95 px-3.5 active:cursor-grabbing"
            >
              <div class="flex items-center gap-3">
                <!-- Authentic macOS Traffic Lights with Hover Glyphs -->
                <div
                  class="traffic-lights flex items-center gap-2"
                  (pointerdown)="$event.stopPropagation()"
                >
                  <button
                    type="button"
                    (click)="resumeOpen.set(false)"
                    aria-label="Close Resume window"
                    class="flex size-3 items-center justify-center rounded-full bg-[#ff5f57] text-[9px] font-bold leading-none text-[#5a0705] ring-1 ring-black/20"
                  >
                    <span class="tl-glyph">×</span>
                  </button>
                  <button
                    type="button"
                    (click)="resumeOpen.set(false)"
                    aria-label="Minimize Resume window"
                    class="flex size-3 items-center justify-center rounded-full bg-[#febc2e] text-[9px] font-bold leading-none text-[#6a4400] ring-1 ring-black/20"
                  >
                    <span class="tl-glyph">−</span>
                  </button>
                  <button
                    type="button"
                    (click)="resumeExpanded.set(!resumeExpanded())"
                    aria-label="Maximize Resume window"
                    class="flex size-3 items-center justify-center rounded-full bg-[#28c840] text-[8px] font-bold leading-none text-[#004d0e] ring-1 ring-black/20"
                  >
                    <span class="tl-glyph">+</span>
                  </button>
                </div>

                <!-- Sidebar Toggle -->
                <button
                  type="button"
                  (pointerdown)="$event.stopPropagation()"
                  (click)="toggleSidebar()"
                  aria-label="Toggle Preview thumbnails"
                  class="hidden rounded-md p-1.5 text-white/70 hover:bg-white/10 hover:text-white sm:inline-flex"
                >
                  <svg
                    viewBox="0 0 20 16"
                    class="h-3.5 w-4.5 stroke-current"
                    fill="none"
                    stroke-width="1.5"
                  >
                    <rect x="1" y="1" width="18" height="14" rx="2.5" />
                    <line x1="6.5" y1="1" x2="6.5" y2="15" />
                  </svg>
                </button>

                <div class="flex flex-col leading-tight">
                  <span class="truncate text-[12.5px] font-semibold text-white/95">{{
                    activeResumeFile()
                  }}</span>
                  <span class="text-[10px] text-white/45">{{
                    resumeTrack() === 'backend'
                      ? 'Page 1 of 2 · Backend Track'
                      : 'Page 2 of 2 · AI / ML Track'
                  }}</span>
                </div>
              </div>

              <!-- Preview Zoom + Track + Download Toolbar -->
              <div class="flex items-center gap-1.5" (pointerdown)="$event.stopPropagation()">
                <div
                  class="hidden items-center rounded-md border border-white/12 bg-black/25 px-1 py-0.5 text-[11px] text-white/75 md:inline-flex"
                >
                  <button
                    type="button"
                    (click)="adjustZoom(-10)"
                    aria-label="Zoom out"
                    class="px-1.5 hover:text-white"
                  >
                    −
                  </button>
                  <span class="min-w-10 text-center font-mono text-[10.5px] tabular-nums"
                    >{{ zoom() }}%</span
                  >
                  <button
                    type="button"
                    (click)="adjustZoom(10)"
                    aria-label="Zoom in"
                    class="px-1.5 hover:text-white"
                  >
                    +
                  </button>
                </div>

                <div class="flex rounded-md border border-white/12 bg-black/30 p-0.5 text-[11px]">
                  <button
                    type="button"
                    (click)="resumeTrack.set('backend')"
                    class="rounded px-2 py-0.5 font-semibold transition-colors"
                    [class]="
                      resumeTrack() === 'backend'
                        ? 'bg-white text-[#111827]'
                        : 'text-white/75 hover:text-white'
                    "
                  >
                    Backend
                  </button>
                  <button
                    type="button"
                    (click)="resumeTrack.set('ai')"
                    class="rounded px-2 py-0.5 font-semibold transition-colors"
                    [class]="
                      resumeTrack() === 'ai'
                        ? 'bg-white text-[#111827]'
                        : 'text-white/75 hover:text-white'
                    "
                  >
                    AI / ML
                  </button>
                </div>

                <a
                  [href]="activeResumeHref()"
                  [attr.download]="activeResumeFile()"
                  class="inline-flex items-center gap-1 rounded-md bg-[#0a84ff] px-2.5 py-1 text-[11.5px] font-semibold text-white transition-colors hover:bg-[#339aff]"
                >
                  <app-icon name="download" [size]="12" [stroke]="2.4" />
                  <span>PDF</span>
                </a>
              </div>
            </div>

            <!-- Real macOS Preview Body: Left Thumbnail Rail + Paper Canvas -->
            <div class="flex min-h-0 flex-1">
              @if (showSidebar()) {
                <aside
                  class="hidden w-30 shrink-0 flex-col gap-3 border-r border-white/10 bg-[#23252d]/95 p-3 sm:flex"
                >
                  <button
                    type="button"
                    (click)="resumeTrack.set('backend')"
                    class="flex flex-col items-center gap-1.5 text-center"
                  >
                    <div
                      class="flex h-26 w-20 flex-col gap-1 overflow-hidden rounded-[3px] bg-white p-2 text-left shadow-md transition-all"
                      [class]="
                        resumeTrack() === 'backend'
                          ? 'ring-2 ring-[#0a84ff] ring-offset-2 ring-offset-[#23252d]'
                          : 'opacity-70 hover:opacity-100'
                      "
                    >
                      <div class="mx-auto h-1.5 w-10 rounded-full bg-[#0f172a]"></div>
                      <div class="mx-auto h-1 w-7 rounded-full bg-[#2563eb]"></div>
                      <div class="mt-1 h-0.5 w-full bg-neutral-300"></div>
                      <div class="h-0.5 w-5/6 bg-neutral-300"></div>
                      <div class="mt-1 h-0.5 w-full bg-neutral-300"></div>
                      <div class="h-0.5 w-4/5 bg-neutral-300"></div>
                      <div class="h-0.5 w-full bg-neutral-300"></div>
                    </div>
                    <span
                      class="rounded px-1.5 py-0.5 text-[10px] font-semibold"
                      [class]="
                        resumeTrack() === 'backend' ? 'bg-[#0a84ff] text-white' : 'text-white/65'
                      "
                      >1 · Backend</span
                    >
                  </button>

                  <button
                    type="button"
                    (click)="resumeTrack.set('ai')"
                    class="flex flex-col items-center gap-1.5 text-center"
                  >
                    <div
                      class="flex h-26 w-20 flex-col gap-1 overflow-hidden rounded-[3px] bg-white p-2 text-left shadow-md transition-all"
                      [class]="
                        resumeTrack() === 'ai'
                          ? 'ring-2 ring-[#0a84ff] ring-offset-2 ring-offset-[#23252d]'
                          : 'opacity-70 hover:opacity-100'
                      "
                    >
                      <div class="mx-auto h-1.5 w-10 rounded-full bg-[#0f172a]"></div>
                      <div class="mx-auto h-1 w-7 rounded-full bg-[#7c3aed]"></div>
                      <div class="mt-1 h-0.5 w-full bg-neutral-300"></div>
                      <div class="h-0.5 w-4/5 bg-neutral-300"></div>
                      <div class="mt-1 h-0.5 w-full bg-neutral-300"></div>
                      <div class="h-0.5 w-5/6 bg-neutral-300"></div>
                      <div class="h-0.5 w-2/3 bg-neutral-300"></div>
                    </div>
                    <span
                      class="rounded px-1.5 py-0.5 text-[10px] font-semibold"
                      [class]="resumeTrack() === 'ai' ? 'bg-[#0a84ff] text-white' : 'text-white/65'"
                      >2 · AI / ML</span
                    >
                  </button>
                </aside>
              }

              <!-- Document Paper Canvas -->
              <div class="flex-1 overflow-y-auto bg-[#2e3038] p-4 md:p-6 select-text">
                <article
                  class="mx-auto flex max-w-[660px] origin-top flex-col gap-3.5 rounded-[3px] bg-white p-6 text-[#1a1a1a] shadow-[0_14px_38px_rgba(0,0,0,0.45)] transition-transform duration-150 md:p-8"
                  [style.transform]="'scale(' + zoom() / 100 + ')'"
                >
                  <div class="border-b border-[#cbd5e1] pb-2.5 text-center">
                    <h1 class="text-[21px] font-extrabold tracking-tight text-[#0f172a]">
                      {{ site.name.toUpperCase() }}
                    </h1>
                    <p class="mt-0.5 text-[12.5px] font-semibold text-[#1d4ed8]">
                      {{
                        resumeTrack() === 'ai' ? 'AI / ML Engineer' : 'Backend Software Engineer'
                      }}
                    </p>
                    <p class="mt-1 text-[11px] text-[#475569]">
                      {{ site.location }} &nbsp;|&nbsp; +91 98125 04591 &nbsp;|&nbsp;
                      {{ site.email }} &nbsp;|&nbsp; github.com/mdex-geek
                    </p>
                  </div>

                  <div>
                    <h2
                      class="border-b border-[#1e293b] pb-0.5 text-[10.5px] font-bold uppercase tracking-wider text-[#0f172a]"
                    >
                      Professional Summary
                    </h2>
                    <p class="mt-1.5 text-[11.5px] leading-relaxed text-[#334155]">
                      @if (resumeTrack() === 'ai') {
                        AI/ML Engineer and MCA Computer Science candidate specializing in Generative
                        AI, RAG, GraphRAG, and Deep Learning systems. Experienced in building
                        end-to-end NLP, Text-to-SQL, and repository-scale code intelligence
                        applications using Python, Java, TensorFlow/Keras, FastAPI, Spring Boot,
                        PostgreSQL, and pgvector.
                      } @else {
                        Backend Software Engineer and MCA Computer Science candidate specializing in
                        Java 27, Spring Boot 4.2, Java NIO, and Virtual Threads architectures.
                        Experienced in building async Redis-queued API monitoring platforms,
                        encrypted 20 GB+ P2P file engines, RAG code intelligence services, and
                        low-RAM offline streaming toolkits.
                      }
                    </p>
                  </div>

                  <div>
                    <h2
                      class="border-b border-[#1e293b] pb-0.5 text-[10.5px] font-bold uppercase tracking-wider text-[#0f172a]"
                    >
                      Featured Projects
                    </h2>
                    <div class="mt-2 flex flex-col gap-2.5">
                      @for (p of visibleResumeProjects(); track p.slug) {
                        <div class="flex flex-col gap-0.5">
                          <div class="flex flex-wrap items-baseline justify-between gap-2">
                            <span class="text-[12px] font-bold text-[#0f172a]"
                              >{{ p.title }} — {{ p.status }}</span
                            >
                            <a
                              [routerLink]="['/projects', p.slug]"
                              class="text-[11px] font-semibold text-[#1d4ed8] hover:underline"
                              >Open Case Study ›</a
                            >
                          </div>
                          <p class="text-[10.5px] italic text-[#475569]">
                            {{ p.tech.slice(0, 6).join(', ') }}
                          </p>
                          <p class="text-[11.5px] leading-snug text-[#1e293b]">{{ p.summary }}</p>
                        </div>
                      }
                    </div>
                  </div>

                  <div
                    class="grid grid-cols-1 gap-3 border-t border-[#e2e8f0] pt-2.5 sm:grid-cols-2"
                  >
                    <div>
                      <h2 class="text-[10.5px] font-bold uppercase tracking-wider text-[#0f172a]">
                        Education
                      </h2>
                      @for (ed of education; track ed.degree) {
                        <p class="mt-1 text-[11.5px] font-semibold text-[#0f172a]">
                          {{ ed.degree }}
                        </p>
                        <p class="text-[10.5px] text-[#475569]">{{ ed.school }} · {{ ed.year }}</p>
                      }
                    </div>
                    <div>
                      <h2 class="text-[10.5px] font-bold uppercase tracking-wider text-[#0f172a]">
                        Skills &amp; Publication
                      </h2>
                      <p class="mt-1 text-[10.5px] leading-relaxed text-[#334155]">
                        {{ skillGroups[0].items.join(', ') }} ·
                        {{ skillGroups[1].items.slice(0, 5).join(', ') }}
                      </p>
                      <p class="mt-1 text-[10.5px] text-[#475569]">
                        <strong>Paper:</strong> Systematic Review of GAN for Enhancing Efficiency in
                        AI in Gaming
                      </p>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </section>
        }

        <!-- WINDOW 2: Authentic Draggable macOS Safari Window -> Auto-Types netflix.com -> Netflix Account -->
        @if (browserPhase() !== 'closed') {
          <section
            aria-label="Safari browser window"
            (pointerdown)="focused.set('safari')"
            class="macos-window-shadow macos-window-enter fixed z-40 flex flex-col overflow-hidden bg-stream"
            [style.transform]="
              safariExpanded()
                ? 'none'
                : 'translate3d(calc(-50% + ' +
                  safariPos().x +
                  'px), calc(-50% + ' +
                  safariPos().y +
                  'px), 0)'
            "
            [class]="
              safariExpanded()
                ? 'inset-0 top-7 rounded-none'
                : 'left-1/2 top-[47%] h-[76vh] max-h-175 w-[calc(100vw-1.5rem)] max-w-240 rounded-[14px]'
            "
          >
            <!-- Real macOS Safari Compact Toolbar (Drag Handle) -->
            <div
              (pointerdown)="startDrag($event, 'safari')"
              class="flex h-12 shrink-0 cursor-grab items-center justify-between gap-3 border-b border-white/10 bg-[#2a2b32]/95 px-4 backdrop-blur-xl active:cursor-grabbing"
            >
              <!-- Left: Traffic lights + Back/Forward -->
              <div class="flex items-center gap-4" (pointerdown)="$event.stopPropagation()">
                <div class="traffic-lights flex items-center gap-2">
                  <button
                    type="button"
                    (click)="closeSafari()"
                    aria-label="Close Safari window"
                    class="flex size-3 items-center justify-center rounded-full bg-[#ff5f57] text-[9px] font-bold leading-none text-[#5a0705] ring-1 ring-black/20"
                  >
                    <span class="tl-glyph">×</span>
                  </button>
                  <button
                    type="button"
                    (click)="closeSafari()"
                    aria-label="Minimize Safari window"
                    class="flex size-3 items-center justify-center rounded-full bg-[#febc2e] text-[9px] font-bold leading-none text-[#6a4400] ring-1 ring-black/20"
                  >
                    <span class="tl-glyph">−</span>
                  </button>
                  <button
                    type="button"
                    (click)="safariExpanded.set(!safariExpanded())"
                    aria-label="Toggle Safari fullscreen"
                    class="flex size-3 items-center justify-center rounded-full bg-[#28c840] text-[8px] font-bold leading-none text-[#004d0e] ring-1 ring-black/20"
                  >
                    <span class="tl-glyph">+</span>
                  </button>
                </div>
                <div class="hidden items-center gap-2 text-white/45 sm:flex" aria-hidden="true">
                  <span class="text-base leading-none">‹</span>
                  <span class="text-base leading-none">›</span>
                </div>
              </div>

              <!-- Center: Authentic Safari Smart Search / URL Pill with Built-in Progress Fill -->
              <div
                (pointerdown)="$event.stopPropagation()"
                class="relative mx-auto flex h-7.5 min-w-0 flex-1 max-w-[440px] items-center justify-center overflow-hidden rounded-lg border border-white/12 bg-[#1c1d22] px-3 text-[12.5px] text-white/95 shadow-inner"
              >
                @if (browserPhase() === 'loading') {
                  <div
                    class="pointer-events-none absolute inset-y-0 left-0 animate-safari-load bg-[#0a84ff]/35"
                  ></div>
                }
                <div class="relative z-10 flex items-center gap-1.5 truncate">
                  <svg
                    viewBox="0 0 12 14"
                    class="size-2.5 shrink-0 fill-white/60"
                    aria-hidden="true"
                  >
                    <path
                      d="M9.5 6H9V4a3 3 0 1 0-6 0v2h-.5A1.5 1.5 0 0 0 1 7.5v5A1.5 1.5 0 0 0 2.5 14h7a1.5 1.5 0 0 0 1.5-1.5v-5A1.5 1.5 0 0 0 9.5 6zM4.5 4a1.5 1.5 0 1 1 3 0v2h-3V4z"
                    />
                  </svg>
                  <span class="truncate font-medium tracking-tight">
                    <span class="text-white/45">https://</span>{{ typedUrl() }}
                    @if (browserPhase() === 'typing') {
                      <span
                        class="ml-0.5 inline-block h-3.5 w-[2px] animate-blink bg-[#0a84ff] align-[-2px]"
                      ></span>
                    }
                  </span>
                </div>
                @if (browserPhase() === 'typing' || browserPhase() === 'loading') {
                  <button
                    type="button"
                    (click)="skipToNetflix()"
                    class="relative z-10 ml-auto shrink-0 rounded bg-white/12 px-1.5 py-0.5 text-[10px] font-semibold text-white/85 hover:bg-white/25"
                  >
                    Go
                  </button>
                }
              </div>

              <!-- Right: Fullscreen toggle -->
              <div class="flex items-center gap-2" (pointerdown)="$event.stopPropagation()">
                <button
                  type="button"
                  (click)="safariExpanded.set(!safariExpanded())"
                  class="hidden rounded-md border border-white/12 bg-white/8 px-2.5 py-1 text-[11px] font-medium text-white/85 hover:bg-white/15 sm:inline-flex"
                >
                  {{ safariExpanded() ? 'Windowed' : 'Expand' }}
                </button>
              </div>
            </div>

            <!-- Safari Viewport -->
            <div class="relative flex flex-1 flex-col overflow-y-auto bg-[#141414]">
              @if (browserPhase() === 'typing' || browserPhase() === 'loading') {
                <div
                  class="flex flex-1 flex-col items-center justify-center gap-5 bg-[#0f0f10] p-8 text-center"
                >
                  <span
                    class="font-display text-7xl tracking-[0.08em] text-accent drop-shadow-[0_0_32px_rgba(229,9,20,0.65)]"
                    >NETFLIX</span
                  >
                  <p class="font-mono text-xs tracking-wide text-neutral-300">
                    @if (browserPhase() === 'typing') {
                      Navigating to <span class="text-white">{{ typedUrl() }}</span
                      >…
                    } @else {
                      Signing in to {{ site.email }}…
                    }
                  </p>
                  <div class="h-1 w-52 overflow-hidden rounded-full bg-white/10">
                    <div class="h-full w-3/4 animate-pulse rounded-full bg-accent"></div>
                  </div>
                </div>
              } @else {
                <!-- Authentic Netflix Account Screen ("Who's watching?") -->
                <div class="flex flex-1 flex-col justify-between bg-[#141414] px-6 py-6 md:px-10">
                  <div class="flex items-center justify-between gap-4">
                    <div class="flex items-center gap-3">
                      <span class="font-display text-4xl tracking-[0.06em] text-accent"
                        >NETFLIX</span
                      >
                      <span
                        class="hidden rounded-full border border-white/12 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-neutral-300 sm:inline-block"
                        >{{ site.email }}</span
                      >
                    </div>
                    <a
                      routerLink="/browse"
                      data-cursor="play"
                      class="press inline-flex items-center gap-1.5 rounded bg-accent px-4 py-1.5 text-xs font-bold text-white"
                    >
                      <app-icon name="play" [size]="13" />
                      <span>Enter Full Site</span>
                    </a>
                  </div>

                  <div class="my-auto flex flex-col items-center gap-7 py-6">
                    <div class="text-center">
                      <p
                        class="font-mono text-[11px] font-semibold uppercase tracking-[0.28em] text-neutral-400"
                      >
                        Signed in as {{ site.name }}
                      </p>
                      <h2
                        class="mt-1.5 text-[clamp(30px,4vw,46px)] font-medium tracking-tight text-white"
                      >
                        Who's watching?
                      </h2>
                    </div>

                    <ul class="flex flex-wrap justify-center gap-6">
                      <!-- Deepanshu Owner Profile (Authentic Netflix Smiley Avatar!) -->
                      <li>
                        <a
                          routerLink="/browse"
                          data-cursor="play"
                          class="group flex w-[132px] flex-col items-center gap-2.5 text-neutral-400 transition-colors hover:text-white"
                        >
                          <span
                            class="relative flex size-[128px] items-center justify-center overflow-hidden rounded-[6px] border-[3px] border-accent bg-linear-to-b from-[#e50914] to-[#991b1b] shadow-2xl shadow-red-950/60 transition duration-200 group-hover:scale-105 group-hover:border-white"
                          >
                            <svg viewBox="0 0 100 100" class="size-24" aria-hidden="true">
                              <circle cx="33" cy="39" r="6" fill="white" />
                              <circle cx="67" cy="39" r="6" fill="white" />
                              <path
                                d="M27 59 Q52 78 76 57"
                                fill="none"
                                stroke="white"
                                stroke-width="6"
                                stroke-linecap="round"
                              />
                            </svg>
                            <span
                              class="absolute bottom-1.5 right-1.5 rounded-[3px] bg-black/65 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-white"
                              >Owner</span
                            >
                          </span>
                          <span class="text-base font-semibold text-white">Deepanshu</span>
                          <span class="text-center text-xs text-neutral-400">Full Portfolio</span>
                        </a>
                      </li>

                      @for (p of accountProfiles; track p.id) {
                        <li>
                          <a
                            [routerLink]="p.path"
                            data-cursor="play"
                            class="group flex w-[132px] flex-col items-center gap-2.5 text-neutral-400 transition-colors hover:text-white"
                          >
                            <span
                              class="relative flex size-[128px] items-center justify-center overflow-hidden rounded-[6px] border-[3px] border-transparent shadow-2xl shadow-black/60 transition duration-200 group-hover:scale-105 group-hover:border-white"
                              [style.background]="p.bg"
                            >
                              <svg viewBox="0 0 100 100" class="size-24" aria-hidden="true">
                                <circle cx="34" cy="40" r="5.5" fill="white" />
                                <circle cx="66" cy="40" r="5.5" fill="white" />
                                <path
                                  d="M30 60 Q50 74 72 58"
                                  fill="none"
                                  stroke="white"
                                  stroke-width="5.5"
                                  stroke-linecap="round"
                                />
                              </svg>
                            </span>
                            <span class="text-base font-medium">{{ p.label }}</span>
                            <span class="text-center text-xs text-neutral-400">{{ p.hint }}</span>
                          </a>
                        </li>
                      }
                    </ul>
                  </div>

                  <div
                    class="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-xs text-neutral-400"
                  >
                    <span>Click any profile to launch full-screen portfolio</span>
                    <button
                      type="button"
                      (click)="closeSafari()"
                      class="text-neutral-300 hover:text-white"
                    >
                      Back to macOS Desktop
                    </button>
                  </div>
                </div>
              }
            </div>
          </section>
        }
      </main>

      <!-- Authentic macOS Glass Dock with Neighbor Magnification & Real Squircle App Icons -->
      <div class="fixed inset-x-0 bottom-3 z-50 flex justify-center px-3">
        <nav
          aria-label="macOS Dock"
          (mouseleave)="hoveredDock.set(-1)"
          class="dock-shelf flex items-end gap-2.5 rounded-[22px] border border-white/25 px-3.5 py-2 backdrop-blur-2xl md:gap-3 md:px-4"
        >
          <!-- 0. Finder -->
          <a
            routerLink="/browse"
            (mouseenter)="hoveredDock.set(0)"
            aria-label="Finder — Browse all projects"
            [style.transform]="dockTransform(0)"
            class="dock-item group relative flex flex-col items-center"
          >
            <span
              class="pointer-events-none absolute -top-9 whitespace-nowrap rounded-md border border-white/15 bg-[#1d1e24]/92 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-lg backdrop-blur-md transition-opacity group-hover:opacity-100"
            >
              Finder
            </span>
            <span
              class="macos-squircle relative flex size-12 items-center justify-center overflow-hidden bg-linear-to-b from-[#60c8ff] to-[#1b75f0] md:size-13"
            >
              <svg viewBox="0 0 48 48" class="size-full" aria-hidden="true">
                <path d="M24 0h24v48H24c-2-11-4-17-1-24 2-5 1-14 1-24z" fill="#e8f3ff" />
                <circle cx="16" cy="19" r="2.2" fill="#0f294a" />
                <circle cx="32" cy="19" r="2.2" fill="#0f294a" />
                <path
                  d="M13 30c4 5 18 5 22 0"
                  fill="none"
                  stroke="#0f294a"
                  stroke-width="2.4"
                  stroke-linecap="round"
                />
              </svg>
            </span>
            <span class="mt-1 size-1 rounded-full bg-white/80"></span>
          </a>

          <!-- 1. Preview (Resume) -->
          <button
            type="button"
            (mouseenter)="hoveredDock.set(1)"
            (click)="openResume()"
            aria-label="Preview — Open Resume"
            [style.transform]="dockTransform(1)"
            class="dock-item group relative flex flex-col items-center"
          >
            <span
              class="pointer-events-none absolute -top-9 z-30 whitespace-nowrap rounded-md border border-white/15 bg-[#1d1e24]/92 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-lg backdrop-blur-md transition-opacity group-hover:opacity-100"
            >
              Preview · Resume
            </span>
            <span
              class="macos-squircle relative flex size-12 items-center justify-center bg-linear-to-b from-[#f8fafc] to-[#cbd5e1] md:size-13"
            >
              <svg viewBox="0 0 44 44" class="size-9" aria-hidden="true">
                <rect
                  x="7"
                  y="5"
                  width="24"
                  height="31"
                  rx="3"
                  fill="#ffffff"
                  stroke="#94a3b8"
                  stroke-width="1.3"
                />
                <rect x="11" y="10" width="14" height="2.4" rx="1" fill="#2563eb" />
                <rect x="11" y="15" width="16" height="1.6" rx="0.8" fill="#94a3b8" />
                <rect x="11" y="19" width="13" height="1.6" rx="0.8" fill="#94a3b8" />
                <circle
                  cx="29"
                  cy="28"
                  r="7"
                  fill="#0ea5e9"
                  fill-opacity="0.25"
                  stroke="#1e293b"
                  stroke-width="2"
                />
                <path
                  d="M34.2 33.2l4.5 4.5"
                  stroke="#1e293b"
                  stroke-width="2.6"
                  stroke-linecap="round"
                />
              </svg>
            </span>
            <span
              class="mt-1 size-1 rounded-full"
              [class]="resumeOpen() ? 'bg-white' : 'bg-transparent'"
            ></span>
          </button>

          <!-- 2. BOUNCING Safari Browser ("Open me!") -->
          <button
            type="button"
            (mouseenter)="hoveredDock.set(2)"
            (click)="openSafari()"
            data-cursor="play"
            aria-label="Open Safari browser to visit Netflix portfolio"
            [style.transform]="safariOpenedOnce() ? dockTransform(2) : null"
            class="dock-item group relative flex flex-col items-center"
            [class.animate-dock-bounce]="!safariOpenedOnce()"
          >
            @if (!safariOpenedOnce()) {
              <span
                class="pointer-events-none absolute -top-10 whitespace-nowrap rounded-full bg-accent px-3 py-1 text-[11px] font-bold tracking-wide text-white shadow-xl shadow-red-950/75 ring-1 ring-white/30"
              >
                Open me! ↓
              </span>
            } @else {
              <span
                class="pointer-events-none absolute -top-9 whitespace-nowrap rounded-md border border-white/15 bg-[#1d1e24]/92 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-lg backdrop-blur-md transition-opacity group-hover:opacity-100"
              >
                Safari · netflix.com
              </span>
            }
            <span
              class="macos-squircle relative flex size-12 items-center justify-center bg-linear-to-b from-[#ffffff] to-[#e2e8f0] p-1 md:size-13"
            >
              <svg viewBox="0 0 48 48" class="size-full" aria-hidden="true">
                <defs>
                  <linearGradient id="safariDial" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#38bdf8" />
                    <stop offset="100%" stop-color="#1d4ed8" />
                  </linearGradient>
                </defs>
                <circle cx="24" cy="24" r="21" fill="url(#safariDial)" />
                <circle
                  cx="24"
                  cy="24"
                  r="17.5"
                  fill="none"
                  stroke="white"
                  stroke-opacity="0.55"
                  stroke-width="1"
                  stroke-dasharray="1.4 3.2"
                />
                <polygon points="34,14 26.5,26.5 21.5,21.5" fill="#ef4444" />
                <polygon points="14,34 21.5,21.5 26.5,26.5" fill="#ffffff" />
                <circle cx="24" cy="24" r="2" fill="#e2e8f0" />
              </svg>
              @if (!safariOpenedOnce()) {
                <span
                  class="absolute -right-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full bg-[#ff3b30] text-[10px] font-bold text-white shadow-md ring-2 ring-white/80"
                  >1</span
                >
              }
            </span>
            <span
              class="mt-1 size-1 rounded-full"
              [class]="browserPhase() !== 'closed' ? 'bg-white' : 'bg-transparent'"
            ></span>
          </button>

          <!-- Authentic Dock Separator -->
          <span class="mx-0.5 mb-2.5 h-9 w-px bg-white/25" aria-hidden="true"></span>

          <!-- 3. Netflix App -->
          <a
            routerLink="/browse"
            data-cursor="play"
            (mouseenter)="hoveredDock.set(3)"
            aria-label="Netflix — Open portfolio directly"
            [style.transform]="dockTransform(3)"
            class="dock-item group relative flex flex-col items-center"
          >
            <span
              class="pointer-events-none absolute -top-9 whitespace-nowrap rounded-md border border-white/15 bg-[#1d1e24]/92 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-lg backdrop-blur-md transition-opacity group-hover:opacity-100"
            >
              Netflix
            </span>
            <span
              class="macos-squircle flex size-12 items-center justify-center bg-linear-to-b from-[#1f1f1f] to-[#0a0a0a] md:size-13"
            >
              <svg viewBox="0 0 32 32" class="size-7" aria-hidden="true">
                <path d="M8 4h5v24H8z" fill="#b1060f" />
                <path d="M19 4h5v24h-5z" fill="#b1060f" />
                <path d="M8 4h5l11 24h-5z" fill="#e50914" />
              </svg>
            </span>
            <span class="mt-1 size-1 rounded-full bg-transparent"></span>
          </a>

          <!-- 4. macOS Terminal (Developer IDE) -->
          <a
            routerLink="/developer"
            (mouseenter)="hoveredDock.set(4)"
            aria-label="Terminal — Developer IDE view"
            [style.transform]="dockTransform(4)"
            class="dock-item group relative flex flex-col items-center"
          >
            <span
              class="pointer-events-none absolute -top-9 whitespace-nowrap rounded-md border border-white/15 bg-[#1d1e24]/92 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-lg backdrop-blur-md transition-opacity group-hover:opacity-100"
            >
              Terminal · IDE
            </span>
            <span
              class="macos-squircle flex size-12 items-center justify-center border-2 border-[#cbd5e1] bg-linear-to-b from-[#27272a] to-[#09090b] font-mono text-[15px] font-bold text-white md:size-13"
            >
              &gt;_
            </span>
            <span class="mt-1 size-1 rounded-full bg-transparent"></span>
          </a>

          <!-- 5. macOS Mail (Collaborate) -->
          <a
            routerLink="/collaborator"
            (mouseenter)="hoveredDock.set(5)"
            aria-label="Mail — Collaborate & Say Hello"
            [style.transform]="dockTransform(5)"
            class="dock-item group relative flex flex-col items-center"
          >
            <span
              class="pointer-events-none absolute -top-9 whitespace-nowrap rounded-md border border-white/15 bg-[#1d1e24]/92 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-lg backdrop-blur-md transition-opacity group-hover:opacity-100"
            >
              Mail · Collaborate
            </span>
            <span
              class="macos-squircle flex size-12 items-center justify-center bg-linear-to-b from-[#38bdf8] to-[#0284c7] md:size-13"
            >
              <svg viewBox="0 0 36 28" class="h-6 w-8" aria-hidden="true">
                <rect x="2" y="2" width="32" height="24" rx="4" fill="white" />
                <path
                  d="M4 5l14 11L32 5"
                  fill="none"
                  stroke="#0284c7"
                  stroke-width="2.4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </span>
            <span class="mt-1 size-1 rounded-full bg-transparent"></span>
          </a>
        </nav>
      </div>
    </div>
  `,
})
export class Desktop {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly site = site;
  protected readonly education = education;
  protected readonly skillGroups = skillGroups;
  protected readonly accountProfiles = [
    {
      id: 'recruiter',
      label: 'Recruiter',
      hint: 'Resume & Stack',
      path: '/recruiter',
      bg: 'linear-gradient(180deg, #2563eb, #1e3a8a)',
    },
    {
      id: 'developer',
      label: 'Developer',
      hint: 'IDE & Repos',
      path: '/developer',
      bg: 'linear-gradient(180deg, #16a34a, #14532d)',
    },
    {
      id: 'collaborator',
      label: 'Collaborator',
      hint: 'Roadmap & Hello',
      path: '/collaborator',
      bg: 'linear-gradient(180deg, #d97706, #78350f)',
    },
  ];

  protected readonly resumeOpen = signal(true);
  protected readonly resumeExpanded = signal(false);
  protected readonly showSidebar = signal(true);
  protected readonly resumeTrack = signal<ResumeTrack>('backend');
  protected readonly zoom = signal(100);
  protected readonly focused = signal<'resume' | 'safari'>('resume');

  protected readonly browserPhase = signal<BrowserPhase>('closed');
  protected readonly safariOpenedOnce = signal(false);
  protected readonly safariExpanded = signal(false);
  protected readonly typedUrl = signal('');
  protected readonly clockText = signal('Wed Dec 30  4:00 PM');

  protected readonly hoveredDock = signal(-1);
  protected readonly resumePos = signal({ x: 0, y: 0 });
  protected readonly safariPos = signal({ x: 0, y: 0 });

  protected readonly activeApp = computed(() => {
    if (this.browserPhase() !== 'closed' && this.focused() === 'safari') return 'Safari';
    if (this.resumeOpen()) return 'Preview';
    return 'Finder';
  });

  protected readonly activeResumeHref = computed(() =>
    this.resumeTrack() === 'ai'
      ? '/Deepanshu_Garg_AI_Resume.pdf'
      : '/Deepanshu_Garg_Backend_Resume.pdf',
  );

  protected readonly activeResumeFile = computed(() =>
    this.resumeTrack() === 'ai'
      ? 'Deepanshu_Garg_AI_Resume.pdf'
      : 'Deepanshu_Garg_Backend_Resume.pdf',
  );

  protected readonly visibleResumeProjects = computed(() => {
    const allowed = this.resumeTrack() === 'ai' ? AI_SLUGS : BACKEND_SLUGS;
    return projects.filter((p) => allowed.has(p.slug));
  });

  private timers: number[] = [];

  constructor() {
    if (!isPlatformBrowser(this.platformId)) return;

    afterNextRender(() => {
      const updateClock = () => {
        const now = new Date();
        const date = now.toLocaleDateString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
        });
        const time = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
        this.clockText.set(`${date}  ${time}`);
      };
      updateClock();
      const id = window.setInterval(updateClock, 30_000);

      this.destroyRef.onDestroy(() => {
        window.clearInterval(id);
        this.clearTimers();
      });
    });
  }

  protected dockTransform(index: number): string {
    const h = this.hoveredDock();
    if (h < 0) return 'translateY(0) scale(1)';
    const dist = Math.abs(h - index);
    if (dist === 0) return 'translateY(-11px) scale(1.26)';
    if (dist === 1) return 'translateY(-5px) scale(1.12)';
    return 'translateY(0) scale(1)';
  }

  protected startDrag(event: PointerEvent, win: 'resume' | 'safari') {
    if (!isPlatformBrowser(this.platformId)) return;
    if ((win === 'resume' && this.resumeExpanded()) || (win === 'safari' && this.safariExpanded()))
      return;

    this.focused.set(win);
    const startX = event.clientX;
    const startY = event.clientY;
    const origin = win === 'resume' ? this.resumePos() : this.safariPos();

    const onMove = (e: PointerEvent) => {
      const next = { x: origin.x + (e.clientX - startX), y: origin.y + (e.clientY - startY) };
      if (win === 'resume') this.resumePos.set(next);
      else this.safariPos.set(next);
    };
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp, { once: true });
  }

  protected toggleSidebar() {
    this.showSidebar.update((v) => !v);
  }

  protected adjustZoom(delta: number) {
    this.zoom.update((z) => Math.max(75, Math.min(125, z + delta)));
  }

  protected openResume() {
    this.resumeOpen.set(true);
    this.focused.set('resume');
  }

  protected openSafari() {
    this.safariOpenedOnce.set(true);
    this.focused.set('safari');

    if (this.browserPhase() === 'netflix') return;

    this.clearTimers();
    const targetUrl = 'netflix.com';
    const reducedMotion =
      isPlatformBrowser(this.platformId) &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion || !isPlatformBrowser(this.platformId)) {
      this.typedUrl.set(targetUrl);
      this.browserPhase.set('netflix');
      return;
    }

    this.typedUrl.set('');
    this.browserPhase.set('typing');

    for (let i = 1; i <= targetUrl.length; i++) {
      const t = window.setTimeout(() => {
        this.typedUrl.set(targetUrl.slice(0, i));
      }, i * 75);
      this.timers.push(t);
    }

    const loadStart = targetUrl.length * 75 + 140;
    this.timers.push(
      window.setTimeout(() => {
        this.browserPhase.set('loading');
      }, loadStart),
    );

    this.timers.push(
      window.setTimeout(() => {
        this.browserPhase.set('netflix');
      }, loadStart + 520),
    );
  }

  protected skipToNetflix() {
    this.clearTimers();
    this.typedUrl.set('netflix.com');
    this.browserPhase.set('netflix');
  }

  protected closeSafari() {
    this.clearTimers();
    this.browserPhase.set('closed');
    this.safariExpanded.set(false);
    this.focused.set('resume');
  }

  private clearTimers() {
    if (!isPlatformBrowser(this.platformId)) return;
    for (const t of this.timers) window.clearTimeout(t);
    this.timers = [];
  }
}
