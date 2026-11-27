import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Recipe } from '../../data/recipes';
import { RecipeMeta } from '../recipe-meta/recipe-meta';

@Component({
  selector: 'app-recipe-card',
  imports: [RouterLink, RecipeMeta],
  templateUrl: './recipe-card.html',
  styleUrl: './recipe-card.css',
})
export class RecipeCard {
  readonly recipe = input.required<Recipe>();
}
