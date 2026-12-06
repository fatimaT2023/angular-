import { Component } from '@angular/core';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-navbar',
  standalone: false,
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {

  constructor(public cartService: CartService) {}
}
