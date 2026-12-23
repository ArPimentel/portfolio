export interface LinkAction {
  label: string;
  href: string;
  className?: string;
  external?: boolean;
}

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface MockElement {
  tag: 'div' | 'span' | 'i' | 'strong' | 'code';
  className?: string;
  text?: string;
  children?: MockElement[];
}

export interface ProjectVisual {
  href?: string;
  external?: boolean;
  thumbClass: string;
  ariaHidden?: boolean;
  triptych?: boolean;
  images?: ProjectImage[];
  mock?: MockElement;
}

export interface Project {
  title: string;
  cardClass: string;
  tag: string;
  benefit: string; techLine: string;
  description: string;
  chips: string[];
  visual: ProjectVisual;
  actions: LinkAction[];
}

export interface Showcase {
  cardClass: string;
  href: string;
  external?: boolean;
  ariaLabel: string;
  thumbClass: string;
  triptych?: boolean;
  images: (ProjectImage & { width: number; height: number })[];
  caption: string;
  tag: string;
  title: string;
  description: string;
  links: LinkAction[];
}

export interface PhoneScreen extends ProjectImage {
  caption: string;
}

export interface TimelineItem {
  title: string;
  detail: string;
}

const dots = (): MockElement => ({
  tag: 'div',
  className: 'mock-head',
  children: [{ tag: 'span' }, { tag: 'span' }, { tag: 'span' }],
});

const gameMatchImages = (prefix: string): ProjectImage[] => [
  { src: 'assets/images/gamematch-accueil-direction-a.jpg', alt: prefix + 'Accueil' },
  { src: 'assets/images/gamematch-profil-direction-a.jpg', alt: prefix + 'Profil gamer' },
  { src: 'assets/images/gamematch-recherche-direction-a.jpg', alt: prefix + 'Recherche' },
];

export const BRAND = 'Arturo Pimentel';

export const NAV_LINKS: LinkAction[] = [
  { label: 'Projets', href: '#projets' },
  { label: 'Compétences', href: '#competences' },
  { label: 'Parcours', href: '#parcours' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_LINKS: LinkAction[] = [
  { label: 'Voir mes projets', href: '#projets', className: 'btn primary' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/arturo-pimentel/', className: 'btn', external: true },
  { label: 'GitHub', href: 'https://github.com/ArPimentel', className: 'btn', external: true },
];

export const SKILLS: string[] = [
  'Support N1',
  'Windows · Microsoft 365',
  'Diagnostic',
  'Java · Spring Boot',
  'Angular · TypeScript',
  'PostgreSQL',
  'SwiftUI',
  'Git · GitHub',
  'Français · Espagnol',
];

export const PROJECTS: Project[] = [
  {
    title: 'ChefCompass', techLine: 'Angular/TypeScript · Site déployé sur Firebase · API Render en ligne · Spring Boot/PostgreSQL (code backend séparé) · FR/EN/ES',
    cardClass: 'card project-card featured',
    tag: '● En ligne · Angular',
    benefit: 'Trouvez une recette et passez en cuisine sans friction.',
    description: 'Recherche, filtres et favoris dans une interface rapide, déployée sur Firebase.',
    chips: ['Recherche', 'Favoris', 'Responsive'],
    visual: {
      href: 'https://chef-compass-lille.web.app/',
      external: true,
      thumbClass: 'thumb',
      images: [{ src: 'assets/images/chefcompass-premium.webp', alt: 'Chefs en cuisine, visuel premium ChefCompass' }],
    },
    actions: [
      { label: 'Voir le site déployé ↗', href: 'https://chef-compass-lille.web.app/', className: 'btn primary', external: true },
      { label: 'Code frontend', href: 'https://github.com/ArPimentel/ChefCompass-frontend', className: 'btn ghost', external: true }, { label: 'Code backend (API Render en ligne)', href: 'https://github.com/ArPimentel/ChefCompass-backend', className: 'btn ghost', external: true },
    ],
  },
  {
    title: 'GameMatch-iOS', techLine: 'Swift/SwiftUI',
    cardClass: 'card project-card gamematch-card',
    tag: 'iOS · SwiftUI',
    benefit: 'Rencontrer des joueurs compatibles, sans swipe interminable.',
    description: 'Profils clairs et recherche ciblée pour former une équipe en quelques gestes.',
    chips: ['Accueil', 'Profil gamer', 'Recherche'],
    visual: {
      href: '#gamematch-demo',
      thumbClass: 'thumb gamematch-thumb',
      triptych: true,
      images: gameMatchImages('GameMatch, écran '),
    },
    actions: [
      { label: 'Voir la démo', href: '#gamematch-demo', className: 'btn primary' },
      { label: 'Code', href: 'https://github.com/ArPimentel/GameMatch-iOS', className: 'btn ghost', external: true },
    ],
  },
  {
    title: 'Portfolio', techLine: 'Angular/TypeScript/RxJS/Anime.js',
    cardClass: 'card project-card',
    tag: 'Angular · GitHub Pages',
    benefit: 'Ce site : rapide, responsive, déployé en continu.',
    description: 'Une vitrine bilingue FR/ES pensée pour convaincre en moins d’une minute.',
    chips: ['Responsive', 'CI/CD', 'FR/ES'],
    visual: {
      thumbClass: 'thumb visual visual-portfolio',
      ariaHidden: true,
      mock: {
        tag: 'div',
        className: 'mock mock-browser',
        children: [
          dots(),
          { tag: 'strong', text: 'Arturo Pimentel' },
          { tag: 'i', className: 'bar wide' },
          { tag: 'i', className: 'bar mid' },
          { tag: 'i', className: 'cta' },
        ],
      },
    },
    actions: [
      { label: 'Code', href: 'https://github.com/ArPimentel/portfolio', className: 'btn ghost', external: true },
    ],
  },
  {
    title: 'ScheduleMaster', techLine: 'Spring Boot/Vue/SQL',
    cardClass: 'card project-card',
    tag: 'Java',
    benefit: 'Des plannings d’équipe lisibles en un coup d’œil.',
    description: 'Organisation des horaires et des équipes, sans conflits ni tableurs illisibles.',
    chips: ['Plannings', 'Équipes', 'Java'],
    visual: {
      thumbClass: 'thumb visual visual-schedule',
      ariaHidden: true,
      mock: {
        tag: 'div',
        className: 'mock mock-calendar',
        children: [
          {
            tag: 'div',
            className: 'mock-head',
            children: [
              { tag: 'span' },
              { tag: 'span' },
              { tag: 'span' },
              { tag: 'strong', text: 'Semaine 42' },
            ],
          },
          {
            tag: 'div',
            className: 'mock-row',
            children: [
              { tag: 'i', className: 'dot orange' },
              { tag: 'i', className: 'bar wide' },
              { tag: 'i', className: 'pill', text: '9h–12h' },
            ],
          },
          {
            tag: 'div',
            className: 'mock-row',
            children: [
              { tag: 'i', className: 'dot blue' },
              { tag: 'i', className: 'bar' },
              { tag: 'i', className: 'pill', text: '13h–17h' },
            ],
          },
          {
            tag: 'div',
            className: 'mock-row',
            children: [
              { tag: 'i', className: 'dot green' },
              { tag: 'i', className: 'bar mid' },
              { tag: 'i', className: 'pill', text: 'Validé ✓' },
            ],
          },
        ],
      },
    },
    actions: [
      { label: 'Code', href: 'https://github.com/ArPimentel/ScheduleMaster', className: 'btn ghost', external: true },
    ],
  },
  {
    title: 'Autres dépôts', techLine: 'Java · Spring Boot · Angular · SQL',
    cardClass: 'card project-card',
    tag: 'Open source',
    benefit: 'Expérimenter, apprendre, publier.',
    description: 'Utilitaires et prototypes qui montrent la progression, commit après commit.',
    chips: ['Prototypes', 'Utilitaires', 'GitHub'],
    visual: {
      thumbClass: 'thumb visual visual-code',
      ariaHidden: true,
      mock: {
        tag: 'div',
        className: 'mock mock-code',
        children: [
          dots(),
          { tag: 'code', text: 'const idée = tester();' },
          { tag: 'code', text: 'if (utile) publier();' },
          { tag: 'code', text: '// apprendre en construisant' },
        ],
      },
    },
    actions: [
      { label: 'Voir les dépôts ↗', href: 'https://github.com/ArPimentel?tab=repositories', className: 'btn ghost', external: true },
    ],
  },
  {
    title: 'Domotique', techLine: 'JavaScript/Three.js/WebGL',
    cardClass: 'card project-card',
    tag: 'IoT · Personnel',
    benefit: 'Une maison qui répond au doigt et à l’œil.',
    description: 'Automatisation du quotidien : confort, économies d’énergie et contrôle à distance.',
    chips: ['Automatisation', 'Capteurs', 'Énergie'],
    visual: {
      thumbClass: 'thumb visual visual-home',
      ariaHidden: true,
      mock: {
        tag: 'div',
        className: 'mock mock-home',
        children: [
          { tag: 'span', className: 'home-icon', text: '⌂' },
          {
            tag: 'div',
            children: [
              { tag: 'i', className: 'pill', text: 'Lumières' },
              { tag: 'i', className: 'pill', text: 'Chauffage' },
              { tag: 'i', className: 'pill', text: 'Sécurité' },
            ],
          },
        ],
      },
    },
    actions: [{ label: 'En discuter', href: '#contact', className: 'btn primary' }],
  },
];

export const SHOWCASES: Showcase[] = [
  {
    cardClass: 'card',
    href: 'https://chef-compass-lille.web.app/',
    external: true,
    ariaLabel: 'Ouvrir le site ChefCompass',
    thumbClass: 'thumb',
    images: [
      {
        src: 'assets/images/chefcompass-premium.webp',
        alt: 'Aperçu ChefCompass : interface premium actuelle',
        width: 960,
        height: 640,
      },
    ],
    caption: 'ChefCompass en ligne · Ouvrir le site →',
    tag: 'ChefCompass · Angular',
    title: 'Site + maquettes Figma',
    description:
      'Version ordinateur avec grandes bannières et choix de goût, version mobile, communauté. Maquettes desktop et mobile dans Figma.',
    links: [
      { label: 'Voir le site →', href: 'https://chef-compass-lille.web.app/', external: true },
      { label: 'Code frontend', href: 'https://github.com/ArPimentel/ChefCompass-frontend', external: true }, { label: 'Code backend (API Render en ligne)', href: 'https://github.com/ArPimentel/ChefCompass-backend', external: true },
      {
        label: 'Maquettes Figma',
        href: 'https://www.figma.com/design/kBCQ9uudyzUimcOrZikUXU/ChefCompass-%E2%80%94-Direction-actuelle--version-am%C3%A9lior%C3%A9e-?node-id=3902-678',
        external: true,
      },
    ],
  },
  {
    cardClass: 'card gamematch-card',
    href: '#gamematch-demo',
    ariaLabel: 'Voir les maquettes GameMatch-iOS',
    thumbClass: 'thumb gamematch-thumb',
    triptych: true,
    images: gameMatchImages('Maquette GameMatch-iOS : ').map((image) => ({
      ...image,
      width: 430,
      height: 894,
    })),
    caption: 'Maquettes GameMatch-iOS · Voir les écrans ↓',
    tag: 'GameMatch-iOS · SwiftUI',
    title: 'Maquettes Direction A',
    description:
      'Accueil, profil gamer et recherche, design clair standardisé sur tous les écrans dans Figma.',
    links: [
      { label: 'Voir les écrans ↓', href: '#gamematch-demo' },
      { label: 'Code GitHub', href: 'https://github.com/ArPimentel/GameMatch-iOS', external: true },
      {
        label: 'Maquettes Figma',
        href: 'https://www.figma.com/design/ZpzlvuDNwaSvDBlAj35oMz/GameMatch-V2-%E2%80%94-Direction-A-clair-rafra%C3%AEchi',
        external: true,
      },
    ],
  },
];

export const PHONE_SCREENS: PhoneScreen[] = [
  {
    src: 'assets/images/gamematch-accueil-direction-a.jpg',
    alt: 'Maquette GameMatch-iOS : Accueil',
    caption: 'Accueil',
  },
  {
    src: 'assets/images/gamematch-profil-direction-a.jpg',
    alt: 'Maquette GameMatch-iOS : Profil gamer',
    caption: 'Profil gamer',
  },
  {
    src: 'assets/images/gamematch-recherche-direction-a.jpg',
    alt: 'Maquette GameMatch-iOS : Recherche',
    caption: 'Recherche',
  },
];

export const TIMELINE: TimelineItem[] = [
  { title: 'Wild Code School', detail: 'Java, 2023' },
  { title: 'Simplon Apple Foundation', detail: '2023' },
  { title: 'DUT Informatique', detail: '1re année, Lille, 2018-2019' },
  { title: 'Design graphique', detail: 'IUTIRLA, Venezuela, 2012' },
  {
    title: 'Relation client',
    detail: 'années de terrain, diagnostic et service, atout direct pour le support N1',
  },
];

export const CONTACT_LINKS: LinkAction[] = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/arturo-pimentel/',
    className: 'btn primary',
    external: true,
  },
  { label: 'GitHub ArPimentel', href: 'https://github.com/ArPimentel', className: 'btn', external: true },
  { label: 'pimentel.arturo@gmail.com', href: 'mailto:pimentel.arturo@gmail.com', className: 'btn' },
];
