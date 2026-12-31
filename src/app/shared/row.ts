import { Component, input } from '@angular/core';

/** A titled, horizontally scrolling row. Put tiles inside it. */
@Component({
  selector: 'app-row',
  template: `
    <section class="flex flex-col gap-3.5" [attr.id]="anchor()">
      <h2 class="gutter-start pr-6 text-[22px] font-semibold md:pr-12">{{ title() }}</h2>
      <div class="no-scrollbar gutter-start scroll-gutter-start -my-7 flex snap-x gap-3 overflow-x-auto py-7 pr-6 md:pr-12" [class.items-end]="alignEnd()">
        <ng-content />
      </div>
    </section>
  `,
})
export class Row {
  readonly title = input.required<string>();
  /** Becomes the element id, so links like /browse#projects can scroll here. */
  readonly anchor = input<string>();
  readonly alignEnd = input(false);
}
