import { Component, OnInit, inject } from '@angular/core';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
  private productService = inject(ProductService);

  featuredProducts: Product[] = [];
  totalProducts = 0;
  availableProducts = 0;

  ngOnInit() {
    // Section 5C: first 3 products as featured
    this.featuredProducts = this.productService.getProducts().slice(0, 3);

    // Section 8: subscribe to the product count
    this.productService.getProductCount().subscribe(count => {
      this.totalProducts = count.total;
      this.availableProducts = count.available;
    });
  }
}