import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {

  welcomeTitle = 'welcome to electroshop';  

  products: Product[] = [];


  totalProducts = 0;
  availableProducts = 0;
  discountedProducts = 0;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.products = this.productService.getProducts();

    this.totalProducts = this.products.length;
    this.availableProducts = this.products.filter(p => p.isAvailable).length;
    this.discountedProducts = this.products.filter(p => p.discount > 0).length;
  }
}