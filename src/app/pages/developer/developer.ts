import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { projects } from '../../content/projects';
import { site } from '../../content/site';
import { skillGroups } from '../../content/skills';
import { Icon } from '../../shared/icon';

type Kind = 'heading' | 'text' | 'key' | 'string' | 'comment';
interface Line { text: string; kind: Kind }
interface EditorFile {
  name: string;
  icon: string;
  dot: string;
  /** Where the button under the editor goes. */
  link: string;
  cta: string;
  lines: Line[];
}

const KIND_CLASS: Record<Kind, string> = {
  heading: 'text-ide-heading',
  text: 'text-ide-text',
  key: 'text-ide-key',
  string: 'text-ide-string',
  comment: 'text-[#6a9955]',
};

const DOTS = ['#c586c0', '#4ec9b0', '#dcdcaa', '#ce9178'];

const h = (text: string): Line => ({ text, kind: 'heading' });
const t = (text = ''): Line => ({ text, kind: 'text' });

/**
 * Developer view: a code editor. The files in the explorer are generated from content/,
 * so adding a project in content/projects.ts adds a <slug>.md file here automatically.
 */
@Component({
  selector: 'app-developer',
  imports: [RouterLink, Icon],
  template: `
    <div class="flex min-h-screen flex-col bg-ide font-sans text-ide-text">
      <header class="border-b border-ide-side bg-ide-bar">
        <div class="flex flex-wrap items-center justify-between gap-x-6 px-4 py-1">
          <div class="flex min-h-11 items-center gap-4">
            <div class="flex gap-2" aria-hidden="true">
              <span class="size-3 rounded-full bg-[#ff5f57]"></span>
              <span class="size-3 rounded-full bg-[#febc2e]"></span>
              <span class="size-3 rounded-full bg-[#28c840]"></span>
            </div>
            <span class="text-[13px] text-[#cccccc]">{{ site.name.toLowerCase() }} — portfolio</span>
          </div>
          <nav class="flex flex-wrap items-center text-[13px] text-neutral-400" aria-label="Site">
            <a routerLink="/" class="inline-flex min-h-11 items-center px-3 transition-colors hover:text-white">Switch profile</a>
            <a routerLink="/browse" class="inline-flex min-h-11 items-center px-3 transition-colors hover:text-white">Browse everything</a>
          </nav>
        </div>
      </header>

      <div class="flex flex-1 flex-wrap">
        <aside class="flex flex-[1_1_260px] flex-col border-r border-ide bg-ide-side md:max-w-[260px]">
          <span class="px-5 pb-2.5 pt-3.5 text-[11px] font-semibold tracking-[0.1em] text-[#bbbbbb]">EXPLORER</span>
          <span class="px-5 pb-2 pt-1 text-xs font-semibold text-[#cccccc]">▾ {{ site.name.toUpperCase() }}</span>
          <nav class="flex flex-col" aria-label="Files">
            @for (f of files; track f.name; let i = $index) {
              <button
                type="button"
                class="flex min-h-11 items-center gap-2.5 border-0 py-0 pl-9 pr-5 text-left font-mono text-[13px] transition-colors hover:bg-ide-hover"
                [class]="selected() === i ? 'bg-ide-sel text-white shadow-[inset_2px_0_0_var(--color-ide-green)]' : 'bg-transparent text-[#cccccc]'"
                [attr.aria-current]="selected() === i ? 'true' : null"
                (click)="selected.set(i)"
              >
                <span [style.color]="f.dot">{{ f.icon }}</span><span>{{ f.name }}</span>
              </button>
            }
          </nav>
          <div class="mt-auto border-t border-ide px-5 py-4">
            <span class="text-[11px] font-semibold tracking-[0.1em] text-[#bbbbbb]">OUTLINE</span>
            <p class="mt-1 text-xs leading-relaxed text-neutral-400">Pick a file to read it in the editor.</p>
          </div>
        </aside>

        <main class="flex min-w-0 flex-[1_1_520px] flex-col">
          <div class="flex overflow-x-auto bg-ide-side">
            <div class="inline-flex min-h-11 items-center whitespace-nowrap border-t-2 border-ide-green bg-ide px-5 font-mono text-[13px] text-white">{{ current().name }}</div>
          </div>
          <div class="px-6 py-2.5 font-mono text-xs text-neutral-400">{{ site.name.toLowerCase() }} › {{ current().name }}</div>

          <div class="flex-1 overflow-x-auto pb-6 pt-2 font-mono text-sm leading-[1.85]">
            @for (l of current().lines; track $index; let n = $index) {
              <div class="flex gap-6 px-6">
                <span class="min-w-7 shrink-0 select-none text-right text-ide-line">{{ n + 1 }}</span>
                <span class="min-w-0 whitespace-pre-wrap" [class]="kindClass(l.kind)">{{ l.text || ' ' }}</span>
              </div>
            }
          </div>

          <div class="flex flex-wrap gap-3 px-6 pb-6">
            <a [routerLink]="current().link" class="press inline-flex min-h-11 items-center gap-2 rounded-md bg-ide-green px-5 text-sm font-semibold text-[#0b1f12]">
              {{ current().cta }} <app-icon name="arrow-right" [size]="16" [stroke]="2.4" />
            </a>
            <a [href]="site.github" target="_blank" rel="noopener" class="press inline-flex min-h-11 items-center rounded-md border border-[#454545] px-5 text-sm font-semibold">View GitHub</a>
          </div>

          <section class="border-t border-[#2b2b2b] bg-[#181818]">
            <div class="flex gap-6 border-b border-[#2b2b2b] px-6">
              <span class="inline-flex min-h-10 items-center border-b border-ide-green text-[11px] font-semibold tracking-[0.08em] text-white">TERMINAL</span>
              <span class="inline-flex min-h-10 items-center text-[11px] font-semibold tracking-[0.08em] text-ide-muted">PROBLEMS 0</span>
            </div>
            <div class="px-6 pb-5 pt-4 font-mono text-[13px] leading-[1.9]">
              <div><span class="text-ide-green">~/{{ site.name.toLowerCase() }}</span>&ngsp;<span class="text-ide-muted">$</span> contact --email <span class="text-ide-string">"{{ site.email }}"</span></div>
              <div class="flex flex-wrap gap-x-5">
                <a [href]="site.github" target="_blank" rel="noopener" class="inline-flex min-h-8 items-center text-ide-heading transition-colors hover:text-white">{{ short(site.github) }}</a>
                <a [href]="site.linkedin" target="_blank" rel="noopener" class="inline-flex min-h-8 items-center text-ide-heading transition-colors hover:text-white">{{ short(site.linkedin) }}</a>
              </div>
              <div><span class="text-ide-green">~/{{ site.name.toLowerCase() }}</span>&ngsp;<span class="text-ide-muted">$</span>&ngsp;<span class="inline-block h-[15px] w-2 animate-blink bg-ide-text align-[-2px]"></span></div>
            </div>
          </section>
        </main>
      </div>

      <footer class="bg-[#16a34a] text-xs font-medium text-[#05230f]">
        <div class="flex min-h-7 flex-wrap items-center justify-between gap-x-5 px-4">
          <div class="flex gap-4"><span>main</span><span>{{ site.status }}</span></div>
          <div class="flex gap-4"><span>{{ site.primaryStack }}</span><span>UTF-8</span></div>
        </div>
      </footer>
    </div>
  `,
})
export class Developer {
  protected readonly site = site;
  protected readonly files: EditorFile[] = buildFiles();
  protected readonly selected = signal(0);
  protected readonly current = computed(() => this.files[this.selected()]);

  protected kindClass(k: Kind) {
    return KIND_CLASS[k];
  }

  /** "https://github.com/you" -> "github.com/you" */
  protected short(url: string) {
    return url.replace(/^https?:\/\/(www\.)?/, '');
  }
}

function buildFiles(): EditorFile[] {
  const readme: EditorFile = {
    name: 'README.md',
    icon: '#',
    dot: '#569cd6',
    link: '/browse',
    cta: 'Browse the full catalogue',
    lines: [
      h(`# ${site.name}`),
      t(),
      t(`${site.role} · ${site.location}`),
      t(),
      h('## What I work with'),
      ...skillGroups.map((g) => t(`- ${g.items.join(', ')}`)),
      t(),
      h('## What I care about'),
      ...site.interests.map((i) => t(`- ${i}`)),
      t(),
      h('## Status'),
      t(`- open to ${site.openTo}`),
      t(`- now building: ${site.nowBuilding}`),
    ],
  };

  const projectFiles: EditorFile[] = projects.map((p, i) => ({
    name: `${p.slug}.md`,
    icon: '#',
    dot: DOTS[i % DOTS.length],
    link: `/projects/${p.slug}`,
    cta: 'Open the full project page',
    lines: [
      h(`# ${p.title}`),
      t(p.summary),
      t(),
      ...(p.buildLog.length
        ? [h('## Flow'), ...p.buildLog.map((s, n) => t(`${n + 1}. ${s.title}`)), t()]
        : []),
      h('## Stack'),
      ...p.tech.map((x) => t(`- ${x}`)),
      t(),
      h('## Status'),
      t(`- ${p.status}`),
    ],
  }));

  const q = (s: string) => `"${s}"`;
  const stack: EditorFile = {
    name: 'stack.json',
    icon: '{}',
    dot: '#dcdcaa',
    link: '/browse',
    cta: 'See it all in the catalogue',
    lines: [
      t('{'),
      ...skillGroups.map<Line>((g) => ({
        text: `  ${q(g.label.toLowerCase())}: [${g.items.map(q).join(', ')}],`,
        kind: 'key',
      })),
      { text: `  "location": ${q(site.location)},`, kind: 'string' },
      { text: '  "openToWork": true', kind: 'comment' },
      t('}'),
    ],
  };

  return [readme, ...projectFiles, stack];
}
