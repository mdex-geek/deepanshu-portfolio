import { Component, computed, input } from '@angular/core';
import { IconName } from '../content/models';

/** Inline SVG icons. To add one: add a name to IconName in content/models.ts and a path here. */
const ICONS: Record<IconName, { d: string; fill?: boolean }> = {
  play: { d: 'M7 4.5v15l13-7.5z', fill: true },
  plus: { d: 'M12 5v14M5 12h14' },
  check: { d: 'M5 12.5l4.5 4.5L19 7.5' },
  'chevron-down': { d: 'M6 9l6 6 6-6' },
  'arrow-right': { d: 'M5 12h14M13 6l6 6-6 6' },
  'arrow-left': { d: 'M19 12H5M11 6l-6 6 6 6' },
  'arrow-up-right': { d: 'M7 17L17 7M8 7h9v9' },
  bell: { d: 'M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 21h4' },
  search: { d: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4' },
  'volume-off': { d: 'M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6' },
  'volume-on': { d: 'M4 9v6h4l5 4V5L8 9zM17 8a5 5 0 0 1 0 8M19.5 5.5a9 9 0 0 1 0 13' },
  info: { d: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v6M12 7.5v.5' },
  download: { d: 'M12 4v11M7 11l5 5 5-5M5 20h14' },
  code: { d: 'M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16' },
  briefcase: { d: 'M5 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zM9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 13h18' },
  users: { d: 'M9 4.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM17 6.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5M16 14.5c3 0 4.9 1.6 5.5 4.5' },
};

@Component({
  selector: 'app-icon',
  host: { class: 'inline-flex shrink-0', 'aria-hidden': 'true' },
  template: `
    <svg
      [attr.width]="size()"
      [attr.height]="size()"
      viewBox="0 0 24 24"
      [attr.fill]="icon().fill ? 'currentColor' : 'none'"
      [attr.stroke]="icon().fill ? 'none' : 'currentColor'"
      [attr.stroke-width]="stroke()"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path [attr.d]="icon().d" />
    </svg>
  `,
})
export class Icon {
  readonly name = input.required<IconName>();
  readonly size = input(20);
  readonly stroke = input(2);
  protected readonly icon = computed(() => ICONS[this.name()]);
}
