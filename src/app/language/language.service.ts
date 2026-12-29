import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type Lang = 'fr' | 'es';

const TITLES: Record<Lang, string> = {
  fr: 'Arturo Pimentel — Support informatique N1 bilingue FR/ES · Lille',
  es: 'Arturo Pimentel — Soporte informático N1 bilingüe FR/ES · Lille',
};

const DESCRIPTIONS: Record<Lang, string> = {
  fr: "Portfolio d'Arturo Pimentel, support informatique N1 bilingue français-espagnol à Lille. Professionnel de la restauration en reconversion informatique : Chefs' Compass, Pixolien, ScheduleMaster.",
  es: "Portafolio de Arturo Pimentel, soporte informático N1 bilingüe francés-español en Lille. Profesional de la restauración en reconversión informática: Chefs' Compass, Pixolien, ScheduleMaster.",
};

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly subject = new BehaviorSubject<Lang>(this.initialLang());
  readonly lang$ = this.subject.asObservable();

  constructor() {
    this.applyToPage(this.current);
  }

  get current(): Lang {
    return this.subject.value;
  }

  setLang(lang: Lang): void {
    if (lang === this.current) return;
    this.subject.next(lang);
    try {
      localStorage.setItem('portfolio-lang', lang);
    } catch {
      // Le choix reste actif pour cette visite si le stockage est bloqué.
    }
    this.applyToPage(lang);
  }

  private initialLang(): Lang {
    const fromUrl = new URLSearchParams(window.location.search).get('lang');
    if (fromUrl === 'fr' || fromUrl === 'es') return fromUrl;
    try {
      return localStorage.getItem('portfolio-lang') === 'es' ? 'es' : 'fr';
    } catch {
      return 'fr';
    }
  }

  private applyToPage(lang: Lang): void {
    document.documentElement.lang = lang;
    document.title = TITLES[lang];
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', DESCRIPTIONS[lang]);
  }
}
