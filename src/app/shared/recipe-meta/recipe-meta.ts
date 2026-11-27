import { Component, computed, input } from '@angular/core';
import { Recipe } from '../../data/recipes';

/** "0 min", "1 min", "5 mins" (matches the design copy). */
const formatMinutes = (minutes: number) => `${minutes} ${minutes > 1 ? 'mins' : 'min'}`;

/** Servings / prep / cook row. Font size is inherited from the parent. */
@Component({
  selector: 'app-recipe-meta',
  template: `
    <ul class="meta">
      <li>
        <img src="/images/icon-servings.svg" alt="" width="20" height="20" />
        Servings: {{ recipe().servings }}
      </li>
      <li>
        <img src="/images/icon-prep-time.svg" alt="" width="20" height="20" />
        Prep: {{ prepTime() }}
      </li>
      <li>
        <img src="/images/icon-cook-time.svg" alt="" width="20" height="20" />
        Cook: {{ cookTime() }}
      </li>
    </ul>
  `,
  styles: `
    .meta {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem 1rem;
      color: var(--color-green-900);
    }

    li {
      display: flex;
      align-items: center;
      gap: 0.375rem;
    }
  `,
})
export class RecipeMeta {
  readonly recipe = input.required<Recipe>();

  readonly prepTime = computed(() => formatMinutes(this.recipe().prepMinutes));
  readonly cookTime = computed(() => formatMinutes(this.recipe().cookMinutes));
}
