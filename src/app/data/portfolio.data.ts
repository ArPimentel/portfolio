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
    title: "Chefs' Compass", techLine: 'Angular/TypeScript · Site déployé sur Firebase · API Render en ligne · Spring Boot/PostgreSQL (code backend séparé) · FR/EN/ES',
    cardClass: 'card project-card featured',
    tag: '● En ligne · Angular',
    benefit: 'Trouve une recette selon tes envies, puis passe en cuisine.',
    description: 'Je cherche par ingrédient, je filtre, je garde mes favoris : le site est en ligne sur Firebase.',
    chips: ['Recherche', 'Favoris', 'Responsive'],
    visual: {
      href: 'https://chef-compass.fr/',
      external: true,
      thumbClass: 'thumb',
      images: [{ src: 'assets/images/chefcompass-premium.webp', alt: "Aperçu de Chefs' Compass" }],
    },
    actions: [
      { label: 'Voir le site déployé ↗', href: 'https://chef-compass.fr/', className: 'btn primary', external: true },
      { label: 'Code frontend', href: 'https://github.com/ArPimentel/ChefCompass', className: 'btn ghost', external: true }, { label: 'Code backend (API Render en ligne)', href: 'https://github.com/ArPimentel/ChefCompass-backend', className: 'btn ghost', external: true },
    ],
  },
  {
    title: 'Pixolien', techLine: 'Swift/SwiftUI · iOS',
    cardClass: 'card project-card',
    tag: 'iOS · SwiftUI',
    benefit: 'Je crée Pixolien pour que les gamers vendent, louent, achètent et échangent leurs jeux entre eux. Pas une boutique.',
    description: 'Tu swipes les gamers près de chez toi, vous matchez, vous discutez, puis vous vous retrouvez pour vendre, louer, acheter ou échanger. Je lance la bêta gratuite à Lille d’abord ; tu peux déjà essayer la démo web, sans paiement réel.',
    chips: ['SwiftUI', 'Swipe', 'Messages'],
    visual: {
      href: 'https://www.figma.com/design/FDrgdikoE2zmB4xv2bNoTD/Pixolien-V2---iPhone-14?node-id=5236-1710&p=f', external: true,
      thumbClass: 'thumb',
      images: [{ src: 'assets/images/pixolien-logo.svg', alt: 'Logo Pixolien : manette pixel moitié violet moitié cyan, ligne en travers et cœur blanc' }, { src: 'assets/images/gamematch-maquettes.svg', alt: 'Maquettes Pixolien sombre violet et cyan : Accueil, Recherche, Profil, Messages' }],
    },
    actions: [
      { label: 'Démo Pixolien ↗', href: 'assets/pixolien/', className: 'btn primary', external: true },
      { label: 'Ouvrir les maquettes Figma ↗', href: 'https://www.figma.com/design/FDrgdikoE2zmB4xv2bNoTD/Pixolien-V2---iPhone-14?node-id=5236-1710&p=f', className: 'btn primary', external: true },
      { label: 'Code iOS ↗', href: 'https://github.com/ArPimentel/Pixolien-iOS', className: 'btn ghost', external: true },
    ],
  },
  {
        title: 'Portfolio', techLine: 'Angular/TypeScript/RxJS/Anime.js',
    cardClass: 'card project-card',
    tag: 'Angular · GitHub Pages',
    benefit: 'Ce site : rapide, responsive, déployé en continu.',
    description: 'Mon portfolio en français et en espagnol : mes projets, mes compétences, mon parcours et le contact.',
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
    benefit: 'Organiser ses tâches par liste pour savoir quoi faire ensuite.',
    description: 'Listes et tâches avec dates, front Vue.js branché sur une API Spring Boot et PostgreSQL.',
    chips: ['Listes', 'Tâches', 'Vue.js', 'Spring Boot'],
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
      { label: 'Démo', href: 'assets/schedule-master/', className: 'btn primary', external: true },
      { label: 'Code', href: 'https://github.com/ArPimentel/ScheduleMaster', className: 'btn ghost', external: true },
    ],
  },
  {
    title: 'Autres dépôts', techLine: 'Java · Spring Boot · Angular · SQL',
    cardClass: 'card project-card',
    tag: 'Open source',
    benefit: 'Expérimenter, apprendre, publier.',
    description: 'Mes essais et prototypes, publiés au fil de mon apprentissage.',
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
    description: 'Mon projet personnel pour automatiser la maison : confort, économies d’énergie et contrôle à distance.',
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
    href: 'https://chef-compass.fr/',
    external: true,
    ariaLabel: "Ouvrir le site Chefs' Compass",
    thumbClass: 'thumb',
    images: [
      {
        src: 'assets/images/chefcompass-premium.webp',
        alt: "Aperçu du site Chefs' Compass",
        width: 960,
        height: 640,
      },
    ],
    caption: "Chefs' Compass en ligne · Ouvrir le site →",
    tag: "Chefs' Compass · Angular",
    title: 'Site + maquettes Figma',
    description:
      'J’ai pensé la version ordinateur avec de grandes bannières, et la version mobile pour aller vite. Mes maquettes sont dans Figma.',
    links: [
      { label: 'Voir le site →', href: 'https://chef-compass.fr/', external: true },
      { label: 'Code frontend', href: 'https://github.com/ArPimentel/ChefCompass', external: true }, { label: 'Code backend (API Render en ligne)', href: 'https://github.com/ArPimentel/ChefCompass-backend', external: true },
      {
        label: 'Maquettes Figma',
        href: 'https://www.figma.com/design/kBCQ9uudyzUimcOrZikUXU/ChefCompass-%E2%80%94-Direction-actuelle--version-am%C3%A9lior%C3%A9e-?node-id=3902-678',
        external: true,
      },
    ],
  },

];

export const PHONE_SCREENS: PhoneScreen[] = [];

export const TIMELINE: TimelineItem[] = [
  { title: 'Wild Code School', detail: 'Java, 2023' },
  { title: 'Simplon Apple Foundation', detail: '2023' },
  { title: 'DUT Informatique', detail: '1re année, Lille, 2018-2019' },
  { title: 'Design graphique', detail: 'IUTIRLA, Venezuela, 2012' },
  {
    title: 'Relation client',
    detail: '13 ans de relation client : diagnostic, service et suivi, directement utiles en support N1',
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

// --- Version espagnole : mêmes liens et visuels, textes traduits ---

export const NAV_LINKS_ES: LinkAction[] = [
  { label: 'Proyectos', href: '#projets' },
  { label: 'Competencias', href: '#competences' },
  { label: 'Trayectoria', href: '#parcours' },
  { label: 'Contacto', href: '#contact' },
];

export const HERO_LINKS_ES: LinkAction[] = [
  { label: 'Ver mis proyectos', href: '#projets', className: 'btn primary' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/arturo-pimentel/', className: 'btn', external: true },
  { label: 'GitHub', href: 'https://github.com/ArPimentel', className: 'btn', external: true },
];

export const SKILLS_ES: string[] = [
  'Soporte N1',
  'Windows · Microsoft 365',
  'Diagnóstico',
  'Java · Spring Boot',
  'Angular · TypeScript',
  'PostgreSQL',
  'SwiftUI',
  'Git · GitHub',
  'Francés · Español',
];

// Textes espagnols des projets, dans le même ordre que PROJECTS.
const PROJECT_TEXTS_ES = [
  {
    techLine: 'Angular/TypeScript · Sitio desplegado en Firebase · API Render en línea · Spring Boot/PostgreSQL (código backend separado) · FR/EN/ES',
    tag: '● En línea · Angular',
    benefit: 'Encuentra una receta según tus antojos y ponte a cocinar.',
    description: 'Busco por ingrediente, filtro y guardo mis favoritos: el sitio está en línea en Firebase.',
    chips: ['Búsqueda', 'Favoritos', 'Responsive'],
    alt: "Vista previa de Chefs' Compass",
    actions: ['Ver el sitio desplegado ↗', 'Código frontend', 'Código backend (API Render en línea)'],
  },
  {
    tag: 'iOS · SwiftUI',
    benefit: 'Estoy creando Pixolien para que los gamers vendan, alquilen, compren e intercambien sus juegos entre ellos. No es una tienda.',
    description: 'Desliza gamers cerca de ti, haz match, conversa y queda para vender, alquilar, comprar o intercambiar. Lanzo primero la beta gratuita en Lille; ya puedes probar la demo web, sin pago real.',
    chips: ['SwiftUI', 'Swipe', 'Mensajes'],
    alt: 'Maquetas de Pixolien en violeta oscuro y cian: Inicio, Búsqueda, Perfil, Mensajes',
    actions: ['Demo Pixolien ↗', 'Abrir las maquetas de Figma ↗', 'Código iOS ↗'],
  },
  {
    tag: 'Angular · GitHub Pages',
    benefit: 'Este sitio: rápido, responsive, desplegado de forma continua.',
    description: 'Mi portafolio en francés y español: mis proyectos, mis competencias, mi trayectoria y el contacto.',
    chips: ['Responsive', 'CI/CD', 'FR/ES'],
    actions: ['Código'],
  },
  {
    tag: 'Java',
    benefit: 'Organiza tus tareas por lista para saber qué hacer después.',
    description: 'Listas y tareas con fechas, front en Vue.js conectado a una API Spring Boot y PostgreSQL.',
    chips: ['Horarios', 'Equipos', 'Java'],
    mockTexts: ['Semana 42', '9h–12h', '13h–17h', 'Validado ✓'],
    actions: ['Código'],
  },
  {
    title: 'Otros repositorios',
    tag: 'Código abierto',
    benefit: 'Experimentar, aprender, publicar.',
    description: 'Mis pruebas y prototipos, publicados a medida que aprendo.',
    chips: ['Prototipos', 'Utilidades', 'GitHub'],
    mockTexts: ['const idea = probar();', 'if (util) publicar();', '// aprender construyendo'],
    actions: ['Ver los repositorios ↗'],
  },
  {
    title: 'Domótica',
    tag: 'IoT · Personal',
    benefit: 'Una casa que responde al dedo y a la vista.',
    description: 'Mi proyecto personal para automatizar la casa: confort, ahorro de energía y control a distancia.',
    chips: ['Automatización', 'Sensores', 'Energía'],
    mockTexts: ['Luces', 'Calefacción', 'Seguridad'],
    actions: ['Hablar de ello'],
  },
];

function translateMock(element: MockElement, texts: string[]): MockElement {
  const copy: MockElement = { ...element };
  if (copy.text && copy.text !== '⌂' && texts.length > 0) copy.text = texts.shift();
  if (copy.children) copy.children = copy.children.map((child) => translateMock(child, texts));
  return copy;
}

export const PROJECTS_ES: Project[] = PROJECTS.map((project, index) => {
  const text = PROJECT_TEXTS_ES[index];
  return {
    ...project,
    title: text.title ?? project.title,
    techLine: text.techLine ?? project.techLine,
    tag: text.tag,
    benefit: text.benefit,
    description: text.description,
    chips: text.chips,
    visual: {
      ...project.visual,
      images: project.visual.images?.map((image) => ({ ...image, alt: text.alt ?? image.alt })),
      mock: project.visual.mock
        ? translateMock(project.visual.mock, [...(text.mockTexts ?? [])])
        : undefined,
    },
    actions: project.actions.map((action, i) => ({ ...action, label: text.actions[i] ?? action.label })),
  };
});

export const SHOWCASES_ES: Showcase[] = SHOWCASES.map((item) => ({
  ...item,
  ariaLabel: "Abrir el sitio Chefs' Compass",
  images: item.images.map((image) => ({
    ...image,
    alt: "Vista previa del sitio Chefs' Compass",
  })),
  caption: "Chefs' Compass en línea · Abrir el sitio →",
  tag: "Chefs' Compass · Angular",
  title: 'Sitio + maquetas de Figma',
  description:
    'Pensé la versión de ordenador con grandes banners y la versión móvil para ir rápido. Mis maquetas están en Figma.'
  links: item.links.map((link, i) => ({
    ...link,
    label: ['Ver el sitio →', 'Código frontend', 'Código backend (API Render en línea)', 'Maquetas de Figma'][i] ?? link.label,
  })),
}));

export const TIMELINE_ES: TimelineItem[] = [
  { title: 'Wild Code School', detail: 'Java, 2023' },
  { title: 'Simplon Apple Foundation', detail: '2023' },
  { title: 'DUT de Informática', detail: '1.er año, Lille, 2018-2019' },
  { title: 'Diseño gráfico', detail: 'IUTIRLA, Venezuela, 2012' },
  {
    title: 'Atención al cliente',
    detail: '13 años de atención al cliente: diagnóstico, servicio y seguimiento, directamente útiles en soporte N1',
  },
];
