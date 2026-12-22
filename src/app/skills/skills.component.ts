import { Component } from '@angular/core';
import { SKILLS } from '../data/portfolio.data';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['../app.component.css'],
  styles: [':host { display: contents; }'],
})
export class SkillsComponent {
  readonly skills: string[] = SKILLS;
}
