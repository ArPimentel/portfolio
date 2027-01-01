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
      "J'ai travaillé 13 ans dans le commerce et la relation client, puis je me suis formé en Java, Angular et SwiftUI. Je connais les deux côtés du ticket : la personne qui appelle, et le technicien qui résout.",
    heroPhotoAlt: "Portrait d'Arturo Pimentel",
    skillsTitle: 'Compétences',
    projectsEyebrow: 'Projets',
    projectsTitle: "Des produits pensés pour l'utilisateur, pas des exercices.",
    projectsIntro:
      'Je pars toujours d’un besoin concret : cuisiner, trouver des partenaires de jeu, organiser mes journées, automatiser la maison.',
    showcaseTitle: 'Aperçu & maquettes',
    parcoursTitle: 'Parcours',
    contactTitle: 'Contact',
    contactIntro: 'Un poste support N1 bilingue, un projet, une question ?',
    formName: 'Ton nom',
    formNamePlaceholder: 'Nom',
    formEmail: 'Ton e-mail',
    formEmailPlaceholder: 'nom@exemple.fr',
    formMessage: 'Ton message',
    formMessagePlaceholder: 'Bonjour…',
    captchaLabel: 'Vérification anti-robot',
    sending: 'Envoi en cours…',
    send: 'Envoyer le message →',
    formNote:
      'Envoi direct depuis ce site, sans ouvrir ton application e-mail. Je reçois le message directement par e-mail.',
    captchaRequired: "Coche « Je ne suis pas un robot » avant d'envoyer ton message.",
    sendSuccess: 'Message envoyé, merci ! Je le recevrai directement par e-mail.',
    sendError: "L'envoi a échoué. Réessaie, ou écris directement à pimentel.arturo@gmail.com.",
    langLabel: 'Choisir la langue',
  },
  es: {
    heroEyebrow: 'Arturo Pimentel · Lille · Bilingüe francés / español',
    heroTitle: 'Soporte informático N1, diagnóstico y atención al cliente',
    heroLead:
      'Trabajé 13 años en comercio y atención al cliente, y después me formé en Java, Angular y SwiftUI. Conozco los dos lados del ticket: la persona que llama y el técnico que resuelve.',
    heroPhotoAlt: 'Retrato de Arturo Pimentel',
    skillsTitle: 'Competencias',
    projectsEyebrow: 'Proyectos',
    projectsTitle: 'Productos pensados para el usuario, no ejercicios.',
    projectsIntro:
      'Siempre parto de una necesidad concreta: cocinar, encontrar compañeros de juego, organizar mis días, automatizar la casa.',
    showcaseTitle: 'Vista previa y maquetas',
    parcoursTitle: 'Trayectoria',
    contactTitle: 'Contacto',
    contactIntro: '¿Un puesto de soporte N1 bilingüe, un proyecto, una pregunta?',
    formName: 'Tu nombre',
    formNamePlaceholder: 'Nombre',
    formEmail: 'Tu correo electrónico',
    formEmailPlaceholder: 'nombre@ejemplo.es',
    formMessage: 'Tu mensaje',
    formMessagePlaceholder: 'Hola…',
    captchaLabel: 'Verificación antirrobot',
    sending: 'Enviando…',
    send: 'Enviar el mensaje →',
    formNote:
      'Envío directo desde este sitio, sin abrir tu aplicación de correo. Recibo el mensaje directamente por correo.',
    captchaRequired: 'Marca « No soy un robot » antes de enviar tu mensaje.',
    sendSuccess: 'Mensaje enviado, ¡gracias! Lo recibiré directamente por correo.',
    sendError: 'El envío ha fallado. Inténtalo de nuevo o escribe directamente a pimentel.arturo@gmail.com.',
    langLabel: 'Elegir el idioma',
  },
};
