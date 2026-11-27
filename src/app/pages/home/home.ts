import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CtaBanner } from '../../shared/cta-banner/cta-banner';

@Component({
  selector: 'app-home',
  imports: [RouterLink, CtaBanner],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  readonly features = [
    {
      icon: 'icon-whole-food-recipes.svg',
      title: 'Whole-food recipes',
      text: 'Each dish uses everyday, unprocessed ingredients.',
    },
    {
      icon: 'icon-minimum-fuss.svg',
      title: 'Minimum fuss',
      text: 'All recipes are designed to make eating healthy quick and easy.',
    },
    {
      icon: 'icon-search-in-seconds.svg',
      title: 'Search in seconds',
      text: 'Filter by name or ingredient and jump straight to the recipe you need.',
    },
  ];
}
