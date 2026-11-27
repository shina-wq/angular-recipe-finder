import { Component, computed, effect, inject, input } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { RECIPES } from '../../data/recipes';
import { RecipeCard } from '../../shared/recipe-card/recipe-card';
import { RecipeMeta } from '../../shared/recipe-meta/recipe-meta';

@Component({
  selector: 'app-recipe-detail',
  imports: [RouterLink, RecipeCard, RecipeMeta],
  templateUrl: './recipe-detail.html',
  styleUrl: './recipe-detail.css',
})
export class RecipeDetail {
  /** Bound from the `:slug` route param (withComponentInputBinding). */
  readonly slug = input.required<string>();

  readonly recipe = computed(() => RECIPES.find((recipe) => recipe.slug === this.slug()));

  /** The next three recipes after the current one (wrapping around). */
  readonly moreRecipes = computed(() => {
    const index = RECIPES.findIndex((recipe) => recipe.slug === this.slug());
    return [1, 2, 3].map((offset) => RECIPES[(index + offset + RECIPES.length) % RECIPES.length]);
  });

  constructor() {
    const title = inject(Title);
    // Keep the browser tab title in sync with the recipe being viewed.
    effect(() => {
      title.setTitle(`${this.recipe()?.title ?? 'Recipe not found'} | Healthy Recipe Finder`);
    });
  }
}
