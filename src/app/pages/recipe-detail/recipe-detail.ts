import { Component, input } from '@angular/core';

@Component({
  selector: 'app-recipe-detail',
  template: `<h1 class="container">{{ slug() }}</h1>`,
})
export class RecipeDetail {
  /** Bound from the `:slug` route param (withComponentInputBinding). */
  readonly slug = input.required<string>();
}
