import { Component } from '@angular/core';
import { HERO_LINKS, LinkAction } from '../data/portfolio.data';

@Component({
  selector: 'app-bio',
  templateUrl: './bio.component.html',
  styleUrls: ['../app.component.css'],
  styles: [':host { display: contents; }'],
})
export class BioComponent {
  readonly links: LinkAction[] = HERO_LINKS;
}
