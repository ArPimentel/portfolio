import { Component } from '@angular/core';
import { Project, PROJECTS, PROJECTS_ES } from '../data/portfolio.data';
import { TEXTS } from '../data/texts';
import { LanguageService } from '../language/language.service';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['../app.component.css'],
  styles: [':host { display: contents; }'],
})
export class ProjectsComponent {
  readonly texts = TEXTS;

  constructor(public language: LanguageService) {}

  get projects(): Project[] {
    return this.language.current === 'es' ? PROJECTS_ES : PROJECTS;
  }
}
