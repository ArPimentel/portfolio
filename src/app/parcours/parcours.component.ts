import { Component } from '@angular/core';
import { TimelineItem, TIMELINE, TIMELINE_ES } from '../data/portfolio.data';
import { TEXTS } from '../data/texts';
import { LanguageService } from '../language/language.service';

@Component({
  selector: 'app-parcours',
  templateUrl: './parcours.component.html',
  styleUrls: ['../app.component.css'],
  styles: [':host { display: contents; }'],
})
export class ParcoursComponent {
  readonly texts = TEXTS;

  constructor(public language: LanguageService) {}

  get timeline(): TimelineItem[] {
    return this.language.current === 'es' ? TIMELINE_ES : TIMELINE;
  }
}
