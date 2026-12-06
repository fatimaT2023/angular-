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
  isLoading = true;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.productService.getProducts().subscribe(res => {
      this.offers = res.products
        .filter(p => this.productService.electronicCategories.includes(p.category)) // 1️⃣ إلكترونيات
        .filter(p => p.discountPercentage > 0)                                      // 2️⃣ عليها خصم
        .sort((a, b) => b.discountPercentage - a.discountPercentage);               // 3️⃣ الأكبر أولاً

      this.isLoading = false;
    });
  }

  getFinalPrice(product: Product): number {
    return product.price * (1 - product.discountPercentage / 100);
  }
}