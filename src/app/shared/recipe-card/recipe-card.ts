import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Recipe } from '../../data/recipes';

/** "0 min", "1 min", "5 mins" (matches the design copy). */
const formatMinutes = (minutes: number) => `${minutes} ${minutes > 1 ? 'mins' : 'min'}`;

@Component({
  selector: 'app-recipe-card',
  imports: [RouterLink],
  templateUrl: './recipe-card.html',
  styleUrl: './recipe-card.css',
})
export class RecipeCard {
  readonly recipe = input.required<Recipe>();

  readonly prepTime = computed(() => formatMinutes(this.recipe().prepMinutes));
  readonly cookTime = computed(() => formatMinutes(this.recipe().cookMinutes));
}
