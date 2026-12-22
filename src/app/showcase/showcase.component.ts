import { Component } from '@angular/core';
import { PhoneScreen, PHONE_SCREENS, Showcase, SHOWCASES } from '../data/portfolio.data';

@Component({
  selector: 'app-showcase',
  templateUrl: './showcase.component.html',
  styleUrls: ['../app.component.css'],
  styles: [':host { display: contents; }'],
})
export class ShowcaseComponent {
  readonly showcases: Showcase[] = SHOWCASES;
  readonly screens: PhoneScreen[] = PHONE_SCREENS;
}
