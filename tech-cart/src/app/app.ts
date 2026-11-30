import { Component } from '@angular/core';
import { NgClass, NgStyle } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [NgClass, NgStyle],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  role = 'admin';

  products = [
    { name: 'MacBook Pro', price: 75.99, inStock: true },
    { name: 'iPad Air', price: 18, inStock: false },
  ];
}
