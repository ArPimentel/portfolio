import { Component } from '@angular/core';
import { Showcase, SHOWCASES, SHOWCASES_ES } from '../data/portfolio.data';
import { TEXTS } from '../data/texts';
import { LanguageService } from '../language/language.service';

@Component({
  selector: 'app-showcase',
  templateUrl: './showcase.component.html',
  styleUrls: ['../app.component.css'],
  styles: [':host { display: contents; }'],
})
export class ShowcaseComponent {
  readonly texts = TEXTS;

  constructor(public language: LanguageService) {}

  get showcases(): Showcase[] {
    return this.language.current === 'es' ? SHOWCASES_ES : SHOWCASES;
  }
}
