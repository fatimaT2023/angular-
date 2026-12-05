import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product';

@Component({
  selector: 'app-special-offers',
  standalone: false,
  templateUrl: './special-offers.html',
  styleUrl: './special-offers.css',
})
export class SpecialOffers implements OnInit {

  offers: Product[] = [];

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.offers = this.productService
      .getProducts()
      .filter(p => p.discount > 0)                 // 1️⃣ بس اللي عليها خصم
      .sort((a, b) => b.discount - a.discount);    // 2️⃣ الأكبر خصماً أولاً
  }


  getFinalPrice(product: Product): number {
    return product.price * (1 - product.discount);
  }
}