import { Component } from '@angular/core';
import { Project, PROJECTS } from '../data/portfolio.data';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['../app.component.css'],
  styles: [':host { display: contents; }'],
})
export class ProjectsComponent {
  readonly projects: Project[] = PROJECTS;
}
