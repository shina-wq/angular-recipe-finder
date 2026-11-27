# Healthy Recipe Finder

A responsive recipe finder built with Angular and Signals, based on the [Recipe Finder Website](https://www.frontendmentor.io/challenges/recipe-finder-website--Ui-TZTPxN) challenge by Frontend Mentor.

Browse eight quick, whole-food recipes, search by name or ingredient, and filter by prep and cook time.

## Features

- Search recipes by name or ingredient
- Filter by maximum prep time and maximum cook time
- Live result count, with an empty state when nothing matches
- Search and filters are remembered between visits
- Recipe pages with ingredients, instructions, and more recipes to explore
- Breadcrumb navigation, with scroll position restored when going back
- Responsive layouts for mobile, tablet, and desktop
- Keyboard accessible, with visible focus states

## Tech stack

- [Angular 22](https://angular.dev) with standalone components and zoneless change detection
- Angular Signals: `signal()`, `computed()`, `effect()`
- Angular Router
- TypeScript
- CSS with custom properties

## Getting started

Requires [Node.js](https://nodejs.org) (current LTS) and npm.

```bash
npm install
npm start
```

Then open [http://localhost:4200](http://localhost:4200).

## Scripts

| Command         | Description                                      |
| --------------- | ------------------------------------------------ |
| `npm start`     | Start the development server                     |
| `npm run build` | Build for production into `dist/recipe-finder/`  |
| `npm run watch` | Rebuild in development mode on every file change |

## Project structure

```
src/
├── app/
│   ├── data/          # Recipe data and types
│   ├── layout/        # Header and footer
│   ├── pages/         # Home, About, Recipes, Recipe detail
│   └── shared/        # Recipe card, recipe meta, CTA banner
├── index.html
└── styles.css         # Design tokens, fonts, and global styles
public/
├── fonts/
└── images/
```

## Credits

- Design and assets: [Frontend Mentor](https://www.frontendmentor.io)
- Fonts: [Nunito](https://fonts.google.com/specimen/Nunito) and [Nunito Sans](https://fonts.google.com/specimen/Nunito+Sans), licensed under the SIL Open Font License
