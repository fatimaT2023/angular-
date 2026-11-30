import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: false,
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
offers=[
  { icon: '💻', title: 'Laptops', discount: 20, text: 'On all gaming laptops' },
    { icon: '📱', title: 'Smartphones', discount: 15, text: 'On the latest models' },
    { icon: '🎧', title: 'Headphones', discount: 30, text: 'Wireless & noise cancelling' }
];
}
