import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/angular/menu';
import { projects } from '../../content/projects';
import { education, experience } from '../../content/resume';
import { site } from '../../content/site';
import { skillGroups } from '../../content/skills';
import { Icon } from '../../shared/icon';

@Component({
  selector: 'app-recruiter',
  imports: [RouterLink, Icon, Menu, MenuTrigger, MenuContent, MenuItem],
  template: `
    <div class="min-h-screen bg-paper font-sans text-[#15171c]">
      <header class="border-b border-paper-line bg-white">
        <div class="mx-auto flex max-w-290 flex-wrap items-center justify-between gap-x-6 gap-y-1 px-6 py-2 md:px-8">
          <div class="flex min-h-11 items-center gap-3">
            <span class="text-[17px] font-bold">{{ site.name }}</span>
            <span class="rounded-full bg-[#e8eefc] px-2.5 py-0.75 text-xs font-semibold text-[#1e40af]">Recruiter view</span>
          </div>
          <nav class="flex flex-wrap items-center gap-x-2 text-sm text-paper-mute" aria-label="Site">
            <a routerLink="/" class="inline-flex min-h-11 items-center px-2.5 transition-colors hover:text-[#15171c]">Switch profile</a>
            <a routerLink="/browse" class="inline-flex min-h-11 items-center px-2.5 transition-colors hover:text-[#15171c]">Browse everything</a>
          </nav>
        </div>
      </header>

      <section class="border-b border-paper-line bg-white">
        <div class="mx-auto flex max-w-290 flex-col gap-8 px-6 pb-12 pt-14 md:px-8">
          <div class="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
            <div class="flex min-w-0 flex-[1_1_480px] flex-col gap-3.5">
              <div class="flex flex-wrap items-center gap-2.5">
                <span class="inline-flex items-center gap-2 rounded-full bg-[#e7f6ec] px-3 py-1.25 text-[13px] font-semibold text-[#166534]">
                  <span class="size-2 rounded-full bg-[#16a34a]"></span>{{ site.status }}
                </span>
                <span class="text-sm text-paper-mute">{{ site.location }}</span>
              </div>
              <h1 class="font-serif text-[clamp(40px,6vw,56px)] font-bold leading-[1.05] tracking-tight">{{ site.name }}</h1>
              <p class="max-w-155 text-xl leading-normal text-paper-mute">{{ site.recruiterIntro }}</p>
            </div>
            <div class="flex flex-wrap gap-3">
              <ng-container uiMenu>
                <button
                  uiMenuTrigger
                  class="press inline-flex min-h-12 items-center gap-2.5 rounded-[10px] bg-hire px-6 text-base font-semibold text-white"
                >
                  <app-icon name="download" [size]="18" [stroke]="2.2" />
                  <span>Download resume</span>
                  <app-icon name="chevron-down" [size]="16" [stroke]="2.2" />
                </button>
                <div
                  *uiMenuContent="{ side: 'bottom', align: 'start', sideOffset: 6 }"
                  class="z-50 flex min-w-68 flex-col gap-1 rounded-xl border border-paper-line bg-white p-1.5 text-[#15171c] shadow-xl"
                >
                  @for (r of site.resumes; track r.href) {
                    <a
                      uiMenuItem
                      [href]="r.href"
                      [attr.download]="r.file"
                      class="flex min-h-10 items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm font-medium outline-none data-highlighted:bg-[#e8eefc] data-highlighted:text-[#1e40af]"
                    >
                      <span>{{ r.label }}</span>
                      <app-icon name="download" [size]="15" />
                    </a>
                  }
                </div>
              </ng-container>
              <a href="#contact" class="press inline-flex min-h-12 items-center rounded-[10px] border border-[#c5ccda] bg-white px-6 text-base font-semibold">Contact me</a>
            </div>
          </div>

          <dl class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            @for (f of facts; track f.label) {
              <div class="rounded-xl border border-paper-line bg-white px-5 py-4.5 transition-[border-color,box-shadow] hover:border-[#b8c2d6] hover:shadow-md">
                <dt class="text-xs font-semibold uppercase tracking-[0.06em] text-paper-soft">{{ f.label }}</dt>
                <dd class="mt-1.5 text-lg font-semibold">{{ f.value }}</dd>
              </div>
            }
          </dl>
        </div>
      </section>

      <main class="mx-auto flex max-w-290 flex-wrap items-start gap-8 px-6 pb-20 pt-12 md:px-8">
        <div class="flex min-w-0 flex-[2_1_560px] flex-col gap-8">
          <section class="flex flex-col gap-4">
            <h2 class="font-serif text-[26px] font-semibold tracking-tight">Skills</h2>
            <div class="rounded-xl border border-paper-line bg-white px-6 py-2">
              @for (g of skillGroups; track g.label) {
                <div class="flex flex-wrap items-center gap-x-6 gap-y-2.5 py-4" [class.border-t]="!$first" [class.border-paper-line]="!$first">
                  <span class="basis-24 text-[13px] font-semibold text-paper-soft">{{ g.label }}</span>
                  <ul class="flex min-w-0 flex-[1_1_280px] flex-wrap gap-2">
                    @for (item of g.items; track item) {
                      <li class="rounded-md bg-paper-chip px-3 py-1.5 text-sm font-medium">{{ item }}</li>
                    }
                  </ul>
                </div>
              }
            </div>
          </section>

          <section class="flex flex-col gap-4">
            <h2 class="font-serif text-[26px] font-semibold tracking-tight">Experience &amp; Research</h2>
            @for (e of experience; track e.title) {
              <article class="flex flex-col gap-3 rounded-xl border border-paper-line bg-white p-6 transition-[border-color,box-shadow] hover:border-[#b8c2d6] hover:shadow-md">
                <div class="flex flex-wrap justify-between gap-x-4 gap-y-1">
                  <h3 class="text-lg font-semibold">{{ e.title }} · {{ e.company }}</h3>
                  <span class="text-sm text-paper-soft">{{ e.period }}</span>
                </div>
                <p class="text-[15px] leading-relaxed text-paper-mute">{{ e.summary }}</p>
                @if (e.points.length) {
                  <ul class="list-disc space-y-1 pl-5 text-[15px] leading-[1.7] text-paper-mute">
                    @for (pt of e.points; track pt) { <li>{{ pt }}</li> }
                  </ul>
                }
              </article>
            }
          </section>

          <section class="flex flex-col gap-4">
            <h2 class="font-serif text-[26px] font-semibold tracking-tight">Projects</h2>
            @for (p of projects; track p.slug) {
              <a
                [routerLink]="['/projects', p.slug]"
                class="flex flex-col gap-2.5 rounded-xl border border-paper-line bg-white p-6 transition-[border-color,box-shadow] hover:border-[#b8c2d6] hover:shadow-md"
              >
                <div class="flex flex-wrap items-center gap-2.5">
                  <h3 class="text-lg font-semibold">{{ p.title }}</h3>
                  <span class="rounded-full bg-[#e8eefc] px-2.5 py-0.75 text-xs font-semibold text-[#1e40af]">{{ p.featured ? 'Lead project' : p.kind }}</span>
                </div>
                <p class="text-[15px] leading-relaxed text-paper-mute">{{ p.summary }}</p>
                <span class="text-sm font-semibold text-hire">See how it works ›</span>
              </a>
            }
          </section>

          <section class="flex flex-col gap-4">
            <h2 class="font-serif text-[26px] font-semibold tracking-tight">Education</h2>
            @for (ed of education; track ed.degree) {
              <div class="flex flex-wrap justify-between gap-x-4 gap-y-1 rounded-xl border border-paper-line bg-white p-6">
                <span class="text-base font-semibold">{{ ed.degree }} · {{ ed.school }}</span>
                <span class="text-sm text-paper-soft">{{ ed.year }}</span>
              </div>
            }
          </section>
        </div>

        <aside id="contact" class="flex min-w-0 flex-[1_1_300px] flex-col gap-4">
          <div class="flex flex-col gap-4.5 rounded-xl border border-paper-line bg-white p-6">
            <h2 class="font-serif text-[22px] font-bold">Get in touch</h2>
            <div class="flex flex-col gap-1">
              <span class="text-xs font-semibold uppercase tracking-[0.06em] text-paper-soft">Email</span>
              <a [href]="'mailto:' + site.email" class="break-all text-base font-medium hover:underline">{{ site.email }}</a>
            </div>
            <button
              type="button"
              class="press inline-flex min-h-11.5 items-center justify-center gap-2 rounded-[10px] border px-4 text-[15px] font-semibold"
              [class]="copied() ? 'border-[#86d3a0] bg-[#e7f6ec] text-[#166534]' : 'border-[#c5ccda] bg-white'"
              (click)="copy()"
            >
              @if (copied()) { <app-icon name="check" [size]="18" [stroke]="2.6" /> }
              <span>{{ copied() ? 'Copied' : 'Copy email' }}</span>
            </button>
            <div class="flex flex-col border-t border-paper-line">
              <a [href]="site.linkedin" target="_blank" rel="noopener" class="flex min-h-12 items-center justify-between border-b border-paper-line text-[15px] font-medium transition-colors hover:text-hire">
                <span>LinkedIn</span><app-icon name="arrow-up-right" [size]="16" />
              </a>
              <a [href]="site.github" target="_blank" rel="noopener" class="flex min-h-12 items-center justify-between text-[15px] font-medium transition-colors hover:text-hire">
                <span>GitHub</span><app-icon name="arrow-up-right" [size]="16" />
              </a>
            </div>
          </div>

          <div class="flex flex-col gap-3 rounded-xl border border-paper-line bg-white p-6">
            <h2 class="text-xs font-semibold uppercase tracking-[0.06em] text-paper-soft">Roles I'm looking at</h2>
            @for (r of site.lookingFor; track r) {
              <p class="text-[15px] leading-normal" [class.border-t]="!$first" [class.border-paper-line]="!$first" [class.pt-3]="!$first">{{ r }}</p>
            }
          </div>
        </aside>
      </main>

      <footer class="border-t border-paper-line bg-white">
        <div class="mx-auto flex max-w-290 flex-wrap justify-between gap-x-6 gap-y-1 px-6 py-5 text-[13px] text-paper-soft md:px-8">
          <span>© {{ site.year }} {{ site.name }}</span><span>{{ site.location }}</span>
        </div>
      </footer>
    </div>
  `,
})
export class Recruiter {
  protected readonly site = site;
  protected readonly skillGroups = skillGroups;
  protected readonly experience = experience;
  protected readonly education = education;
  protected readonly projects = projects;

  protected readonly copied = signal(false);

  protected readonly facts = [
    { label: 'Education', value: site.experience },
    { label: 'Primary stack', value: site.primaryStack },
    { label: 'Looking for', value: 'Backend, Systems & AI' },
    { label: 'Availability', value: site.availability },
  ];

  protected async copy() {
    try {
      await navigator.clipboard.writeText(site.email);
    } catch {
      // Clipboard may be blocked outside HTTPS; the email link remains visible above.
    }
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 2000);
  }
}
