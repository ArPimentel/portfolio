import { Lang } from '../language/language.service';

// Textes fixes des sections, en français et en espagnol.
export interface Texts {
  heroEyebrow: string;
  heroTitle: string;
  heroLead: string;
  heroPhotoAlt: string;
  skillsTitle: string;
  projectsEyebrow: string;
  projectsTitle: string;
  projectsIntro: string;
  showcaseTitle: string;
  parcoursTitle: string;
  contactTitle: string;
  contactIntro: string;
  formName: string;
  formNamePlaceholder: string;
  formEmail: string;
  formEmailPlaceholder: string;
  formMessage: string;
  formMessagePlaceholder: string;
  captchaLabel: string;
  sending: string;
  send: string;
  formNote: string;
  captchaRequired: string;
  sendSuccess: string;
  sendError: string;
  langLabel: string;
}

export const TEXTS: Record<Lang, Texts> = {
  fr: {
    heroEyebrow: 'Arturo Pimentel · Lille · Bilingue français / espagnol',
    heroTitle: 'Support informatique N1, diagnostic & relation client',
    heroLead:
      "Commercial pendant 13 ans, formé en Java, Angular et SwiftUI. Je connais les deux côtés du ticket : l'utilisateur qui appelle, et le technicien qui résout.",
    heroPhotoAlt: "Portrait d'Arturo Pimentel",
    skillsTitle: 'Compétences',
    projectsEyebrow: 'Projets',
    projectsTitle: "Des produits pensés pour l'utilisateur, pas des exercices.",
    projectsIntro:
      'Chaque projet répond à un besoin concret : cuisiner, trouver des partenaires de jeu, organiser, automatiser.',
    showcaseTitle: 'Aperçu & maquettes',
    parcoursTitle: 'Parcours',
    contactTitle: 'Contact',
    contactIntro: 'Un poste support N1 bilingue, un projet, une question ?',
    formName: 'Ton nom',
    formNamePlaceholder: 'Nom',
    formEmail: 'Ton e-mail',
    formEmailPlaceholder: 'nom@exemple.fr',
    formMessage: 'Ton message',
    formMessagePlaceholder: 'Bonjour Arturo…',
    captchaLabel: 'Vérification anti-robot',
    sending: 'Envoi en cours…',
    send: 'Envoyer à Arturo →',
    formNote:
      'Envoi direct depuis ce site, sans ouvrir ton application e-mail. Arturo reçoit le message dans sa boîte.',
    captchaRequired: "Coche « Je ne suis pas un robot » avant d'envoyer ton message.",
    sendSuccess: 'Message envoyé, merci ! Arturo le recevra directement par e-mail.',
    sendError: "L'envoi a échoué. Réessaie, ou écris directement à pimentel.arturo@gmail.com.",
    langLabel: 'Choisir la langue',
  },
  es: {
    heroEyebrow: 'Arturo Pimentel · Lille · Bilingüe francés / español',
    heroTitle: 'Soporte informático N1, diagnóstico y atención al cliente',
    heroLead:
      'Comercial durante 13 años, formado en Java, Angular y SwiftUI. Conozco los dos lados del ticket: el usuario que llama y el técnico que resuelve.',
    heroPhotoAlt: 'Retrato de Arturo Pimentel',
    skillsTitle: 'Competencias',
    projectsEyebrow: 'Proyectos',
    projectsTitle: 'Productos pensados para el usuario, no ejercicios.',
    projectsIntro:
      'Cada proyecto responde a una necesidad concreta: cocinar, encontrar compañeros de juego, organizar, automatizar.',
    showcaseTitle: 'Vista previa y maquetas',
    parcoursTitle: 'Trayectoria',
    contactTitle: 'Contacto',
    contactIntro: '¿Un puesto de soporte N1 bilingüe, un proyecto, una pregunta?',
    formName: 'Tu nombre',
    formNamePlaceholder: 'Nombre',
    formEmail: 'Tu correo electrónico',
    formEmailPlaceholder: 'nombre@ejemplo.es',
    formMessage: 'Tu mensaje',
    formMessagePlaceholder: 'Hola Arturo…',
    captchaLabel: 'Verificación antirrobot',
    sending: 'Enviando…',
    send: 'Enviar a Arturo →',
    formNote:
      'Envío directo desde este sitio, sin abrir tu aplicación de correo. Arturo recibe el mensaje en su buzón.',
    captchaRequired: 'Marca « No soy un robot » antes de enviar tu mensaje.',
    sendSuccess: 'Mensaje enviado, ¡gracias! Arturo lo recibirá directamente por correo.',
    sendError: 'El envío ha fallado. Inténtalo de nuevo o escribe directamente a pimentel.arturo@gmail.com.',
    langLabel: 'Elegir el idioma',
  },
};
