import { Component, ElementRef, computed, inject, input, model, signal } from '@angular/core';

let nextId = 0;

/** Dropdown with radio options for a "max minutes" filter. `value` is null when cleared. */
@Component({
  selector: 'app-time-filter',
  templateUrl: './time-filter.html',
  styleUrl: './time-filter.css',
  host: {
    '(document:click)': 'onDocumentClick($event)',
    '(keydown.escape)': 'open.set(false)',
  },
})
export class TimeFilter {
  readonly label = input.required<string>();
  readonly options = input.required<number[]>();
  readonly value = model<number | null>(null);

  readonly open = signal(false);

  /** "Max Prep Time" or, once a value is picked, "Max Prep Time: 5 min". */
  readonly triggerText = computed(() => {
    const value = this.value();
    return value === null ? this.label() : `${this.label()}: ${value} min`;
  });
  readonly id = `time-filter-${nextId++}`;

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  toggle(): void {
    this.open.update((open) => !open);
  }

  select(minutes: number | null): void {
    this.value.set(minutes);
  }

  onDocumentClick(event: Event): void {
    if (!this.host.nativeElement.contains(event.target as Node)) {
      this.open.set(false);
    }
  }
}
