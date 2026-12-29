import { Component } from '@angular/core';
import { SKILLS, SKILLS_ES } from '../data/portfolio.data';
import { TEXTS } from '../data/texts';
import { LanguageService } from '../language/language.service';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['../app.component.css'],
  styles: [':host { display: contents; }'],
})
export class SkillsComponent {
  readonly texts = TEXTS;

  constructor(public language: LanguageService) {}

  get skills(): string[] {
    return this.language.current === 'es' ? SKILLS_ES : SKILLS;
  }
}
