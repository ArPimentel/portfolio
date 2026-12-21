# Portfolio Arturo

Portfolio personnel réalisé avec Angular, à partir d'une maquette Dribbble : [kawsar design](https://dribbble.com/shots/20753864-kawsar-design).

## Contenu de l'interface

- En-tête et pied de page (`src/app/header/`, `src/app/footer/`)
- Carte de présentation / biographie (`src/app/bio/`)
- Cartes de projets réutilisables, alimentées par des `@Input()` (`src/app/card/`)
- Bouton réutilisable (`src/app/button/`)
- Composant d'animation (`src/app/animation/`), avec Anime.js

## Stack technique

- Angular 16 (Angular CLI 16.0.1)
- TypeScript 5
- Anime.js 3.2 pour les animations
- RxJS 7.8
- Tests unitaires : Jasmine + Karma

## Lancer le projet

Prérequis : Node.js et npm.

```bash
npm install
npm start
```

Puis ouvrir http://localhost:4200/ dans le navigateur. L'application se recharge automatiquement à chaque modification du code source.

## Autres commandes

```bash
npm run build   # build de production dans dist/
npm test        # tests unitaires (Karma)
npm run watch   # build en mode surveillance (configuration development)
```

## Structure du projet

```text
src/
  app/
    animation/      composant d'animation (Anime.js)
    bio/            carte de présentation
    button/         bouton réutilisable
    card/           carte de projet (@Input)
    footer/         pied de page
    header/         en-tête
    app.component.* composant racine
    app.module.ts   module principal
    app-routing.module.ts  routes de l'application
  assets/           ressources statiques (icônes SVG, images)
  index.html        page d'entrée
  main.ts           point d'entrée Angular
  styles.css        styles globaux
```

## État du projet

Projet d'apprentissage Angular (2023), construit par séances à partir de la maquette : composants carte, bio et bouton en place, animations intégrées. Il s'agit d'une version d'entraînement, pas du portfolio en production ; le contenu (projets, textes) reste à compléter et à mettre à jour.
