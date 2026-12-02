import { Component } from '@angular/core';
import { Navbar } from './navbar/navbar';
import { ProductList } from './product-list/product-list';

@Component({
  selector: 'app-root',
  imports: [Navbar, ProductList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}