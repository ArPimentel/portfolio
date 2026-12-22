import { Component } from '@angular/core';
import { BRAND } from '../data/portfolio.data';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['../app.component.css'],
  styles: [':host { display: contents; }'],
})
export class FooterComponent {
  readonly brand: string = BRAND;
}
