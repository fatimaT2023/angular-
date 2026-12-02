import { Injectable } from '@angular/core';

export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  inStock: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private products: Product[] = [
    { id: 1, name: 'Gaming Laptop', price: 1200, category: 'Laptops', inStock: true },
    { id: 2, name: 'iPhone 16', price: 900, category: 'Phones', inStock: true },
    { id: 3, name: 'Wireless Headphones', price: 150, category: 'Accessories', inStock: false },
    { id: 4, name: 'Smart Watch', price: 250, category: 'Accessories', inStock: true }
  ];

  getProducts(): Product[] {
    return this.products;
  }

  deleteProduct(id: number): void {
    this.products = this.products.filter(p => p.id !== id);
  }
}