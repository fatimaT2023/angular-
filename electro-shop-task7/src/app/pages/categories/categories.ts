import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product';

@Component({
  selector: 'app-categories',
  standalone: false,
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class Categories implements OnInit {

  categories: string[] = [];
  selectedCategory = 'laptops';
  products: Product[] = [];          // 👈 منتجات الكاتيجوري المختارة بس
  counts: any = {};                  // 👈 عدد المنتجات بكل كاتيجوري
  isLoading = false;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.categories = this.productService.electronicCategories;

    // 1️⃣ جيب العدد لكل كاتيجوري
    for (let category of this.categories) {
      this.productService.getProductsByCategory(category).subscribe(res => {
        this.counts[category] = res.total;
      });
    }

    // 2️⃣ اعرض منتجات أول كاتيجوري
    this.loadProducts(this.selectedCategory);
  }

  // لما المستخدمة تضغط على كاتيجوري
  selectCategory(category: string): void {
    this.selectedCategory = category;
    this.loadProducts(category);
  }

  // 🌐 طلب API لمنتجات كاتيجوري وحدة
  loadProducts(category: string): void {
    this.isLoading = true;
    this.productService.getProductsByCategory(category).subscribe(res => {
      this.products = res.products;
      this.isLoading = false;
    });
  }
}