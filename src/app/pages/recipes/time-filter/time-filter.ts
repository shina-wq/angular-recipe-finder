import {
  Component,
  ElementRef,
  computed,
  inject,
  input,
  model,
  signal,
  viewChild,
} from '@angular/core';

let nextId = 0;

// Reusable dropdown filter that lets users select a maximum preparation or cooking time.

@Component({
  selector: 'app-time-filter',
  templateUrl: './time-filter.html',
  styleUrl: './time-filter.css',
  // defines event listeners attached to the component's host element or document.
  host: {
    '(document:click)': 'closeIfOutside($event.target)',
    '(focusout)': 'onFocusOut($event)',
    '(keydown.escape)': 'onEscape()',
  },
})

export class TimeFilter {
  readonly label = input.required<string>();
  readonly options = input.required<number[]>();
  readonly value = model<number | null>(null);

  readonly open = signal(false);
  readonly id = `time-filter-${nextId++}`;

  // creates a derived value based on the selected filter and label
  readonly triggerText = computed(() => {
    const value = this.value();
    return value === null ? this.label() : `${this.label()}: ${value} min`;
  });

  // 
  private readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly trigger = viewChild.required<ElementRef<HTMLButtonElement>>('trigger');

  toggle(): void {
    this.open.update((open) => !open);
  }

  select(minutes: number | null): void {
    this.value.set(minutes);
  }

  // Escape closes the panel and returns focus to the trigger button.
  onEscape(): void {
    if (!this.open()) return;
    this.open.set(false);
    this.trigger().nativeElement.focus();
  }

  // Tabbing away closes the panel (ignore focus loss with no new target, e.g. a click on padding).
  onFocusOut(event: FocusEvent): void {
    if (event.relatedTarget) this.closeIfOutside(event.relatedTarget);
  }

  // Close when a click or keyboard focus lands outside this dropdown.
  closeIfOutside(target: EventTarget | null): void {
    if (!this.elementRef.nativeElement.contains(target as Node | null)) {
      this.open.set(false);
    }
  }
}
