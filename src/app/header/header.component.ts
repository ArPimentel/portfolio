import { Component } from '@angular/core';
import { BRAND, LinkAction, NAV_LINKS, NAV_LINKS_ES } from '../data/portfolio.data';
import { TEXTS } from '../data/texts';
import { Lang, LanguageService } from '../language/language.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['../app.component.css', './header.component.css'],
  styles: [':host { display: contents; }'],
})
export class HeaderComponent {
  readonly brand: string = BRAND;
  readonly texts = TEXTS;

  constructor(public language: LanguageService) {}

  get links(): LinkAction[] {
    return this.language.current === 'es' ? NAV_LINKS_ES : NAV_LINKS;
  }

  setLang(lang: Lang): void {
    this.language.setLang(lang);
  }
}
