import { Routes } from '@angular/router';
import { About } from './pages/about/about';
import { Home } from './pages/home/home';
import { RecipeDetail } from './pages/recipe-detail/recipe-detail';
import { Recipes } from './pages/recipes/recipes';

export const routes: Routes = [
  { path: '', component: Home, title: 'Healthy Recipe Finder' },
  { path: 'about', component: About, title: 'About | Healthy Recipe Finder' },
  { path: 'recipes', component: Recipes, title: 'Recipes | Healthy Recipe Finder' },
  // Title is set by the component from the recipe it shows.
  { path: 'recipes/:slug', component: RecipeDetail },
  { path: '**', redirectTo: '' },
];
