import { Component, Input } from '@angular/core';
import { MockElement } from '../data/portfolio.data';

@Component({
  selector: 'app-mock-element',
  templateUrl: './mock-element.component.html',
  styleUrls: ['../app.component.css'],
  styles: [':host { display: contents; }'],
})
export class MockElementComponent {
  @Input() element!: MockElement;
}
