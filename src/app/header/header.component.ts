import { Component } from '@angular/core';
import { BRAND, LinkAction, NAV_LINKS } from '../data/portfolio.data';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['../app.component.css'],
  styles: [':host { display: contents; }'],
})
export class HeaderComponent {
  readonly brand: string = BRAND;
  readonly links: LinkAction[] = NAV_LINKS;
}
