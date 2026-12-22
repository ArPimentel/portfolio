import { Component, Input } from '@angular/core';
import { Project } from '../data/portfolio.data';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['../app.component.css'],
  styles: [':host { display: contents; }'],
})
export class CardComponent {
  @Input() project!: Project;
}
