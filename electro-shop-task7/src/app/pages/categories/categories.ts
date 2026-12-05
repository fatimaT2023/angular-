import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product';

type Category = Product['category'];

@Component({
  selector: 'app-categories',
  standalone: false,
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class Categories implements OnInit {

  products: Product[] = [];
  categories: Category[] = [];
  selectedCategory: Category = 'laptops';   // 👈 الكاتيجوري المختارة بالبداية

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.products = this.productService.getProducts();

    this.categories = [...new Set(this.products.map(p => p.category))];
  }

  selectCategory(category: Category): void {
    this.selectedCategory = category;
  }

  getCount(category: Category): number {
    return this.products.filter(p => p.category === category).length;
  }

  get filteredProducts(): Product[] {
    return this.products.filter(p => p.category === this.selectedCategory);
  }
}