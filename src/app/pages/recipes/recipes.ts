import { Component, computed, effect, signal } from '@angular/core';
import { RECIPES, Recipe } from '../../data/recipes';
import { RecipeCard } from '../../shared/recipe-card/recipe-card';
import { TimeFilter } from './time-filter/time-filter';

interface SavedFilters {
  search: string;
  maxPrep: number | null;
  maxCook: number | null;
}

const STORAGE_KEY = 'recipe-finder:filters';

/** Reads persisted filters; falls back to defaults if storage is unavailable or corrupt. */
function loadFilters(): SavedFilters {
  const defaults: SavedFilters = { search: '', maxPrep: null, maxCook: null };
  try {
    return { ...defaults, ...JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') };
  } catch {
    return defaults;
  }
}

@Component({
  selector: 'app-recipes',
  imports: [RecipeCard, TimeFilter],
  templateUrl: './recipes.html',
  styleUrl: './recipes.css',
})
export class Recipes {
  readonly prepOptions = [0, 5, 10];
  readonly cookOptions = [0, 5, 10, 15, 20];

  // ---- Writable state: signal() ----
  private readonly saved = loadFilters();
  readonly recipes = signal<readonly Recipe[]>(RECIPES);
  readonly search = signal(this.saved.search);
  readonly maxPrep = signal(this.saved.maxPrep);
  readonly maxCook = signal(this.saved.maxCook);

  // ---- Derived state: computed() ----
  private readonly query = computed(() => this.search().trim().toLowerCase());

  readonly filteredRecipes = computed(() => {
    const query = this.query();
    const maxPrep = this.maxPrep();
    const maxCook = this.maxCook();

    return this.recipes().filter(
      (recipe) =>
        (maxPrep === null || recipe.prepMinutes <= maxPrep) &&
        (maxCook === null || recipe.cookMinutes <= maxCook) &&
        (!query ||
          recipe.title.toLowerCase().includes(query) ||
          recipe.ingredients.some((ingredient) => ingredient.toLowerCase().includes(query))),
    );
  });

  readonly resultCount = computed(() => this.filteredRecipes().length);

  readonly hasActiveFilters = computed(
    () => this.query() !== '' || this.maxPrep() !== null || this.maxCook() !== null,
  );

  // ---- Side effects: effect() ----
  constructor() {
    // Log every change to the search/filter state and its result.
    effect(() => {
      console.log('[Recipes] filters changed', {
        search: this.search(),
        maxPrep: this.maxPrep(),
        maxCook: this.maxCook(),
        results: this.resultCount(),
      });
    });

    // Persist search/filter state so it survives a reload.
    effect(() => {
      const filters: SavedFilters = {
        search: this.search(),
        maxPrep: this.maxPrep(),
        maxCook: this.maxCook(),
      };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(filters));
      } catch {
        // Storage unavailable (e.g. private mode): filters simply won't persist.
      }
    });
  }

  clearFilters(): void {
    this.search.set('');
    this.maxPrep.set(null);
    this.maxCook.set(null);
  }
}
