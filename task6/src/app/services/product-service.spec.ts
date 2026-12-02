import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private products: Product[] = [
    { id: 1, name: 'Gaming Laptop', description: 'Powerful laptop for gaming and work.', price: 1200, category: 'Laptops', image: 'https://placehold.co/300x200?text=Gaming+Laptop', isAvailable: true, discount: 20 },
    { id: 2, name: 'MacBook Air', description: 'Thin and light laptop with long battery life.', price: 1000, category: 'Laptops', image: 'https://placehold.co/300x200?text=MacBook', isAvailable: false, discount: 0 },
    { id: 3, name: 'iPhone 16', description: 'Latest iPhone with an amazing camera.', price: 900, category: 'Phones', image: 'https://placehold.co/300x200?text=iPhone', isAvailable: true, discount: 10 },
    { id: 4, name: 'Samsung Galaxy S25', description: 'Android phone with a stunning display.', price: 850, category: 'Phones', image: 'https://placehold.co/300x200?text=Galaxy', isAvailable: true, discount: 0 },
    { id: 5, name: 'Wireless Headphones', description: 'Noise cancelling with 30 hours battery.', price: 150, category: 'Accessories', image: 'https://placehold.co/300x200?text=Headphones', isAvailable: true, discount: 30 },
    { id: 6, name: 'Smart Watch', description: 'Track your health and fitness.', price: 250, category: 'Accessories', image: 'https://placehold.co/300x200?text=Watch', isAvailable: false, discount: 15 },
    { id: 7, name: 'iPad Pro', description: 'Powerful tablet for drawing and work.', price: 1100, category: 'Tablets', image: 'https://placehold.co/300x200?text=iPad', isAvailable: true, discount: 5 },
    { id: 8, name: 'Gaming Mouse', description: 'Fast and accurate RGB mouse.', price: 60, category: 'Accessories', image: 'https://placehold.co/300x200?text=Mouse', isAvailable: false, discount: 0 }
  ];

  // ===== CRUD (Section 3) =====

  getProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  addProduct(product: Product): void {
    this.products.push(product);
  }

  updateProduct(id: number, updatedProduct: Product): void {
    const index = this.products.findIndex(p => p.id === id);
    if (index !== -1) {
      this.products[index] = { ...updatedProduct, id: id };
    }
  }

  deleteProduct(id: number): void {
    this.products = this.products.filter(p => p.id !== id);
  }

  // ===== Observables (Section 7) =====

  getProductsObservable(): Observable<Product[]> {
    return of(this.products);
  }

  // ===== Observable Behavior (Section 8) =====

  getProductCount(): Observable<{ total: number; available: number }> {
    return of({
      total: this.products.length,
      available: this.products.filter(p => p.isAvailable).length
    });
  }
}