import { Component } from '@angular/core';
import { HERO_LINKS, HERO_LINKS_ES, LinkAction } from '../data/portfolio.data';
import { TEXTS } from '../data/texts';
import { LanguageService } from '../language/language.service';

@Component({
  selector: 'app-bio',
  templateUrl: './bio.component.html',
  styleUrls: ['../app.component.css'],
  styles: [':host { display: contents; }'],
})
export class BioComponent {
  readonly texts = TEXTS;

  constructor(public language: LanguageService) {}

  get links(): LinkAction[] {
    return this.language.current === 'es' ? HERO_LINKS_ES : HERO_LINKS;
  }
}
