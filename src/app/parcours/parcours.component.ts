import { Component } from '@angular/core';
import { TimelineItem, TIMELINE } from '../data/portfolio.data';

@Component({
  selector: 'app-parcours',
  templateUrl: './parcours.component.html',
  styleUrls: ['../app.component.css'],
  styles: [':host { display: contents; }'],
})
export class ParcoursComponent {
  readonly timeline: TimelineItem[] = TIMELINE;
}
