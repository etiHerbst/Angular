import { Component, signal } from '@angular/core';
import { DiscountRequest } from './discount-request/discount-request';

@Component({
  selector: 'app-root',
  imports: [DiscountRequest],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('lesson7');
}
