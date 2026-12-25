import { Component } from '@angular/core';
import { Showcase, SHOWCASES } from '../data/portfolio.data';

@Component({
  selector: 'app-showcase',
  templateUrl: './showcase.component.html',
  styleUrls: ['../app.component.css'],
  styles: [':host { display: contents; }'],
})
export class ShowcaseComponent {
  readonly showcases: Showcase[] = SHOWCASES;
  
}
