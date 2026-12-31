import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { site } from '../content/site';
import { Icon } from './icon';

/** Footer of the streaming look. Also the "Contact" anchor (#contact). */
@Component({
  selector: 'app-stream-footer',
  imports: [RouterLink, Icon],
  template: `
    <footer id="contact" class="mt-10 border-t border-stream-line text-white">
      <div class="mx-auto flex max-w-[1344px] flex-col gap-12 px-6 pb-14 pt-16 md:px-12">
        <div class="flex flex-wrap items-center justify-between gap-6">
          <div class="flex-1 basis-96">
            <p class="font-display text-[clamp(36px,5vw,52px)] leading-none tracking-[0.03em]">Ready to start the next episode?</p>
            <p class="mt-2.5 max-w-md text-[15px] leading-relaxed text-fine">I'm open to {{ site.openTo }}. Say hello.</p>
          </div>
          <a [href]="'mailto:' + site.email"
             class="press inline-flex min-h-14 items-center gap-3 rounded bg-accent px-8 text-lg font-bold">
            <span>{{ site.email }}</span>
            <app-icon name="arrow-right" [size]="20" [stroke]="2.2" />
          </a>
        </div>

        <div class="grid grid-cols-2 gap-x-10 gap-y-2 text-sm text-neutral-400 md:grid-cols-4">
          <div class="flex flex-col">
            <a routerLink="/browse" fragment="projects" class="inline-flex min-h-10 items-center transition-colors hover:text-white">Projects</a>
            <a routerLink="/browse" fragment="stack" class="inline-flex min-h-10 items-center transition-colors hover:text-white">My stack</a>
            <a routerLink="/browse" fragment="soon" class="inline-flex min-h-10 items-center transition-colors hover:text-white">Coming soon</a>
          </div>
          <div class="flex flex-col">
            <a routerLink="/browse" fragment="about" class="inline-flex min-h-10 items-center transition-colors hover:text-white">About me</a>
            <a [href]="site.resume" class="inline-flex min-h-10 items-center transition-colors hover:text-white">Resume</a>
            <a routerLink="/" class="inline-flex min-h-10 items-center transition-colors hover:text-white">Switch profile</a>
          </div>
          <div class="flex flex-col">
            <a [href]="site.github" target="_blank" rel="noopener" class="inline-flex min-h-10 items-center transition-colors hover:text-white">GitHub</a>
            <a [href]="site.linkedin" target="_blank" rel="noopener" class="inline-flex min-h-10 items-center transition-colors hover:text-white">LinkedIn</a>
            <a [href]="'mailto:' + site.email" class="inline-flex min-h-10 items-center transition-colors hover:text-white">Email</a>
          </div>
          <div class="flex flex-col">
            <span class="inline-flex min-h-10 items-center">{{ site.location }}</span>
            <span class="inline-flex min-h-10 items-center">Built with Angular and Tailwind</span>
          </div>
        </div>

        <p class="text-[13px] text-neutral-400">© {{ site.year }} {{ site.name }}. All episodes streaming.</p>
      </div>
    </footer>
  `,
})
export class StreamFooter {
  protected readonly site = site;
}
