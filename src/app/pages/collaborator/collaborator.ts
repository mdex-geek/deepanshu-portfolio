import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@ui-sdk/angular/dialog';
import { Field, FieldControl, FieldLabel } from '@ui-sdk/angular/field';
import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from '@ui-sdk/angular/segmented-control';
import { ProjectKind, RoadmapColumn } from '../../content/models';
import { collabWays, roadmap } from '../../content/roadmap';
import { site } from '../../content/site';
import { Icon } from '../../shared/icon';

type Filter = 'All' | ProjectKind;

const KIND_STYLE: Record<ProjectKind, string> = {
  'Full stack': 'bg-[#e3eafb] text-[#1e3a8a]',
  Backend: 'bg-[#ddf2e6] text-[#14532d]',
  'AI / ML': 'bg-[#ede9fe] text-[#4c1d95]',
  Mobile: 'bg-[#ffedd5] text-[#9a3412]',
  Learning: 'bg-[#f1e4fb] text-[#581c87]',
};

@Component({
  selector: 'app-collaborator',
  imports: [
    RouterLink,
    Icon,
    SegmentedControl,
    SegmentedControlIndicator,
    SegmentedControlItem,
    Dialog,
    DialogBackdrop,
    DialogContent,
    DialogTitle,
    DialogDescription,
    DialogClose,
    Field,
    FieldLabel,
    FieldControl,
  ],
  styles: `
    [data-slot='segmented-control'] {
      position: relative;
      display: inline-flex;
      flex-wrap: wrap;
      isolation: isolate;
    }

    [data-slot='segmented-control-indicator'] {
      position: absolute;
      z-index: -1;
      top: var(--segmented-control-indicator-top);
      left: var(--segmented-control-indicator-left);
      width: var(--segmented-control-indicator-width);
      height: var(--segmented-control-indicator-height);
      transition-property: top, left, width, height;
      transition-duration: 200ms;
    }

    [data-slot='segmented-control-indicator']:not([data-visible]) {
      opacity: 0;
    }

    [data-slot='segmented-control-indicator'][data-activation-direction='none'] {
      transition: none;
    }
  `,
  template: `
    <div class="min-h-screen bg-sand font-sans text-sand-ink">
      <header class="border-b border-sand-line">
        <div class="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-x-6 gap-y-1 px-6 py-2 md:px-8">
          <div class="flex min-h-11 items-center gap-3">
            <span class="font-grotesk text-[19px] font-bold">{{ site.name }}</span>
            <span class="rounded-full bg-[#f6e3c2] px-2.5 py-[3px] text-xs font-semibold text-[#7a4306]">Collaborator view</span>
          </div>
          <nav class="flex flex-wrap items-center gap-x-2 text-sm text-sand-mute" aria-label="Site">
            <a routerLink="/" class="inline-flex min-h-11 items-center px-2.5 transition-colors hover:text-sand-ink">Switch profile</a>
            <a routerLink="/browse" class="inline-flex min-h-11 items-center px-2.5 transition-colors hover:text-sand-ink">Browse everything</a>
          </nav>
        </div>
      </header>

      <section class="mx-auto flex max-w-[1180px] flex-wrap items-end justify-between gap-x-10 gap-y-7 px-6 pb-10 pt-16 md:px-8">
        <div class="flex min-w-0 flex-[1_1_520px] flex-col gap-[18px]">
          <span class="text-[13px] font-semibold uppercase tracking-[0.08em] text-collab">Open to collaborate</span>
          <h1 class="font-grotesk text-[clamp(36px,5.2vw,56px)] font-bold leading-[1.05] tracking-[-0.025em]">Building together — open source, hackathons, and code reviews.</h1>
          <p class="max-w-[600px] text-[18px] leading-relaxed text-sand-mute">See what I'm actively shipping below, pick a collaboration track, or drop a quick note directly.</p>
        </div>
        <div class="flex flex-wrap gap-3">
          <button
            type="button"
            (click)="openHello('Say Hi')"
            class="press inline-flex min-h-12 items-center gap-2 rounded-[10px] bg-collab px-[26px] text-base font-semibold text-white"
          >
            <span>Say hello</span>
            <app-icon name="arrow-right" [size]="17" [stroke]="2.2" />
          </button>
          <a href="#ways" class="press inline-flex min-h-12 items-center rounded-[10px] border-[1.5px] border-sand-ink px-[24px] text-base font-semibold">Ways to collaborate</a>
        </div>
      </section>

      <section class="mx-auto flex max-w-[1180px] flex-col gap-6 px-6 pb-6 md:px-8">
        <div
          uiSegmentedControl
          aria-label="Filter the board"
          [(value)]="filter"
          class="gap-1.5 rounded-full border border-[#d9c397] bg-sand-2/70 p-1"
        >
          <span uiSegmentedControlIndicator class="rounded-full bg-sand-ink"></span>
          @for (f of filters; track f) {
            <button
              uiSegmentedControlItem
              [value]="f"
              class="min-h-10 rounded-full px-4 text-sm font-semibold text-sand-ink transition-colors hover:text-collab data-checked:text-sand"
            >
              {{ f }}
            </button>
          }
        </div>

        <div class="flex flex-wrap items-start gap-5">
          @for (col of columns(); track col.title) {
            <div class="flex min-w-0 flex-[1_1_300px] flex-col gap-3 rounded-2xl bg-sand-2 p-4">
              <div class="flex items-center justify-between gap-3 px-1 pt-1">
                <h2 class="font-grotesk text-lg font-bold">{{ col.title }}</h2>
                <span class="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[#ebd7b2] px-1.5 text-xs font-semibold">{{ col.cards.length }}</span>
              </div>
              @for (c of col.cards; track c.title) {
                <article class="flex flex-col gap-2.5 rounded-xl border border-sand-line bg-white p-[18px] transition duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-amber-900/15">
                  <span class="self-start rounded-full px-2.5 py-[3px] text-xs font-semibold" [class]="kindStyle(c.kind)">{{ c.kind }}</span>
                  <h3 class="font-grotesk text-xl font-bold tracking-tight">{{ c.title }}</h3>
                  <p class="text-sm leading-relaxed text-sand-mute">{{ c.body }}</p>
                  <p class="text-xs font-semibold tracking-wide text-sand-mute">{{ c.tech }}</p>
                  @if (c.slug) {
                    <a [routerLink]="['/projects', c.slug]" class="inline-flex min-h-11 items-center text-sm font-semibold text-collab hover:underline">See the project ›</a>
                  } @else {
                    <button
                      type="button"
                      (click)="openHello('Side Project', 'Interested in ' + c.title)"
                      class="inline-flex min-h-11 items-center self-start text-sm font-semibold text-collab hover:underline"
                    >
                      Talk about this ›
                    </button>
                  }
                </article>
              }
              @if (!col.cards.length) {
                <div class="rounded-xl border-[1.5px] border-dashed border-[#d9c397] px-4 py-6 text-center text-sm text-sand-mute">Nothing here for this filter.</div>
              }
            </div>
          }
        </div>
      </section>

      <section id="ways" class="mx-auto flex max-w-[1180px] flex-col gap-6 px-6 pb-8 pt-14 md:px-8">
        <div class="flex flex-col gap-2">
          <span class="text-[13px] font-semibold uppercase tracking-[0.08em] text-collab">Pick a track</span>
          <h2 class="font-grotesk text-[clamp(26px,3.5vw,34px)] font-bold tracking-[-0.02em]">Ways to collaborate</h2>
          <p class="max-w-[580px] text-base text-sand-mute">Choose any card below to pre-fill a quick note with the right context.</p>
        </div>
        <div class="grid grid-cols-1 gap-5 md:grid-cols-3">
          @for (w of ways; track w.title) {
            <article class="flex flex-col justify-between gap-5 rounded-xl border border-sand-line bg-white p-6 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-amber-900/15">
              <div class="flex flex-col gap-2.5">
                <span class="font-mono text-xs font-semibold uppercase tracking-[0.06em] text-collab">{{ w.tag }}</span>
                <h3 class="font-grotesk text-xl font-bold">{{ w.title }}</h3>
                <p class="text-[15px] leading-relaxed text-sand-mute">{{ w.body }}</p>
              </div>
              <button
                type="button"
                (click)="openHello(w.topic)"
                class="press inline-flex min-h-11 items-center justify-between gap-2 self-start rounded-lg border border-sand-line bg-sand px-4 text-sm font-semibold text-sand-ink transition-colors hover:border-collab hover:text-collab"
              >
                <span>{{ w.cta }}</span>
                <app-icon name="arrow-right" [size]="15" [stroke]="2.2" />
              </button>
            </article>
          }
        </div>
      </section>

      <section id="talk" class="mx-auto max-w-[1180px] px-6 pb-20 pt-6 md:px-8">
        <div class="flex flex-wrap items-center justify-between gap-x-10 gap-y-7 rounded-[20px] bg-sand-ink p-8 text-sand md:p-12">
          <div class="flex min-w-0 flex-[1_1_360px] flex-col gap-3">
            <span class="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#f2a33a]">Direct reach-out</span>
            <h2 class="font-grotesk text-[clamp(28px,4vw,38px)] font-bold leading-[1.1] tracking-[-0.02em]">Got a repo, hackathon, or idea? Let's talk.</h2>
            <p class="max-w-[480px] text-base leading-relaxed text-[#e4d3b5]">Send a quick message using the form, copy my email directly, or connect on GitHub and LinkedIn.</p>
          </div>
          <div class="flex min-w-0 flex-[1_1_320px] flex-col gap-2.5">
            <button
              type="button"
              (click)="openHello('Say Hi')"
              class="press flex min-h-13 items-center justify-between gap-3 rounded-xl bg-[#f2a33a] px-5 text-base font-semibold text-sand-ink"
            >
              <span>Write a quick message</span>
              <app-icon name="arrow-right" [size]="18" [stroke]="2.2" />
            </button>
            <button
              type="button"
              (click)="copyEmail()"
              class="press flex min-h-12 items-center justify-between gap-3 rounded-xl border border-[#5a4a38] px-5 text-sm font-semibold text-sand"
            >
              <span class="break-all">{{ emailCopied() ? 'Copied ' + site.email : site.email }}</span>
              <app-icon [name]="emailCopied() ? 'check' : 'download'" [size]="16" />
            </button>
            <div class="grid grid-cols-2 gap-2.5">
              <a [href]="site.github" target="_blank" rel="noopener" class="press flex min-h-11 items-center justify-between gap-2 rounded-xl border border-[#5a4a38] px-4 text-sm font-semibold">
                <span>GitHub</span><app-icon name="arrow-up-right" [size]="16" />
              </a>
              <a [href]="site.linkedin" target="_blank" rel="noopener" class="press flex min-h-11 items-center justify-between gap-2 rounded-xl border border-[#5a4a38] px-4 text-sm font-semibold">
                <span>LinkedIn</span><app-icon name="arrow-up-right" [size]="16" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer class="border-t border-sand-line">
        <div class="mx-auto flex max-w-[1180px] flex-wrap justify-between gap-x-6 gap-y-1 px-6 py-5 text-[13px] text-sand-mute md:px-8">
          <span>© {{ site.year }} {{ site.name }}</span><span>{{ site.location }}</span>
        </div>
      </footer>

      <ng-container uiDialog [(open)]="dialogOpen">
        <div *uiDialogBackdrop class="fixed inset-0 z-40 bg-black/55 backdrop-blur-[2px]"></div>
        <div
          *uiDialogContent
          class="fixed left-1/2 top-1/2 z-50 flex w-[calc(100vw-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 flex-col gap-5 rounded-2xl border border-sand-line bg-white p-6 text-sand-ink shadow-2xl md:p-7"
        >
          <div class="flex items-start justify-between gap-4">
            <div class="flex flex-col gap-1">
              <h2 uiDialogTitle class="font-grotesk text-2xl font-bold tracking-tight">Say hello to {{ site.name.split(' ')[0] }}</h2>
              <p uiDialogDescription class="text-sm text-sand-mute">Pick a topic and draft a quick note — open it in your email app or copy it in one click.</p>
            </div>
            <button
              uiDialogClose
              aria-label="Close dialog"
              class="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-sand-line text-lg font-semibold text-sand-mute hover:bg-sand hover:text-sand-ink"
            >
              ×
            </button>
          </div>

          <div class="flex flex-col gap-2">
            <span class="text-xs font-semibold uppercase tracking-[0.06em] text-sand-mute">Topic</span>
            <div
              uiSegmentedControl
              aria-label="Message topic"
              [(value)]="selectedTopic"
              class="gap-1 rounded-xl border border-sand-line bg-sand p-1"
            >
              <span uiSegmentedControlIndicator class="rounded-lg bg-sand-ink"></span>
              @for (topic of topics; track topic) {
                <button
                  uiSegmentedControlItem
                  [value]="topic"
                  class="min-h-9 rounded-lg px-3 text-xs font-semibold text-sand-ink data-checked:text-sand"
                >
                  {{ topic }}
                </button>
              }
            </div>
          </div>

          <div uiField class="flex flex-col gap-1.5">
            <label uiFieldLabel class="text-xs font-semibold uppercase tracking-[0.06em] text-sand-mute">Your name (optional)</label>
            <input
              uiFieldControl
              type="text"
              [value]="senderName()"
              (input)="senderName.set($any($event.target).value)"
              placeholder="e.g. Alex from Acme"
              class="min-h-11 rounded-lg border border-sand-line bg-sand/40 px-3.5 text-sm text-sand-ink outline-none focus:border-collab"
            />
          </div>

          <div uiField class="flex flex-col gap-1.5">
            <label uiFieldLabel class="text-xs font-semibold uppercase tracking-[0.06em] text-sand-mute">Message</label>
            <textarea
              uiFieldControl
              rows="4"
              [value]="message()"
              (input)="message.set($any($event.target).value)"
              placeholder="Share a repo link, hackathon dates, or what you'd like to build together..."
              class="rounded-lg border border-sand-line bg-sand/40 p-3.5 text-sm leading-relaxed text-sand-ink outline-none focus:border-collab"
            ></textarea>
          </div>

          <div class="flex flex-wrap items-center justify-end gap-2.5 pt-1">
            <button
              type="button"
              (click)="copyNote()"
              class="press inline-flex min-h-11 items-center gap-2 rounded-lg border border-sand-line bg-sand px-4 text-sm font-semibold text-sand-ink"
            >
              @if (noteCopied()) { <app-icon name="check" [size]="16" [stroke]="2.4" /> }
              <span>{{ noteCopied() ? 'Copied email & note' : 'Copy email & note' }}</span>
            </button>
            <a
              [href]="mailtoHref()"
              class="press inline-flex min-h-11 items-center gap-2 rounded-lg bg-collab px-5 text-sm font-semibold text-white"
            >
              <span>Open in email app</span>
              <app-icon name="arrow-up-right" [size]="16" />
            </a>
          </div>
        </div>
      </ng-container>
    </div>
  `,
})
export class Collaborator {
  protected readonly site = site;
  protected readonly ways = collabWays;
  protected readonly filters: Filter[] = ['All', 'Full stack', 'Backend', 'Mobile', 'AI / ML', 'Learning'];
  protected readonly filter = signal<string | null>('All');

  protected readonly dialogOpen = signal(false);
  protected readonly topics = ['Side Project', 'Hackathon', 'Code Review', 'Hiring', 'Say Hi'];
  protected readonly selectedTopic = signal<string | null>('Side Project');
  protected readonly senderName = signal('');
  protected readonly message = signal('');
  protected readonly emailCopied = signal(false);
  protected readonly noteCopied = signal(false);

  private readonly order: RoadmapColumn[] = ['Building now', 'Up next', 'Exploring'];

  protected readonly columns = computed(() => {
    const active = this.filter() ?? 'All';
    return this.order.map((title) => ({
      title,
      cards: roadmap.filter((r) => r.column === title && (active === 'All' || r.kind === active)),
    }));
  });

  protected readonly mailtoHref = computed(() => {
    const topic = this.selectedTopic() ?? 'Say Hi';
    const name = this.senderName().trim();
    const body = this.message().trim() || `Hi Deepanshu,\n\nI'd love to connect about ${topic.toLowerCase()}.`;
    const signed = name ? `${body}\n\n— ${name}` : body;
    const subject = `[Portfolio · ${topic}]${name ? ' from ' + name : ''}`;
    return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(signed)}`;
  });

  protected openHello(topic: string, prefill = '') {
    this.selectedTopic.set(topic);
    if (prefill) {
      this.message.set(prefill);
    }
    this.noteCopied.set(false);
    this.dialogOpen.set(true);
  }

  protected async copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
    } catch {
      // Clipboard may be blocked outside HTTPS.
    }
    this.emailCopied.set(true);
    setTimeout(() => this.emailCopied.set(false), 2000);
  }

  protected async copyNote() {
    const topic = this.selectedTopic() ?? 'Say Hi';
    const name = this.senderName().trim();
    const msg = this.message().trim() || `Hi Deepanshu, I'd love to connect about ${topic.toLowerCase()}.`;
    const payload = `To: ${site.email}\nSubject: [Portfolio · ${topic}]\n\n${msg}${name ? '\n\n— ' + name : ''}`;
    try {
      await navigator.clipboard.writeText(payload);
    } catch {
      // Clipboard may be blocked outside HTTPS.
    }
    this.noteCopied.set(true);
    setTimeout(() => this.noteCopied.set(false), 2200);
  }

  protected kindStyle(k: ProjectKind) {
    return KIND_STYLE[k];
  }
}
