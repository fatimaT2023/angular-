import { Component, inject } from '@angular/core';
import { ProductService, Product } from '../services/product-service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList {
  private productService = inject(ProductService);
  products: Product[] = this.productService.getProducts();

  onDelete(id: number) {
    this.productService.deleteProduct(id);               // 1. the service deletes
    this.products = this.productService.getProducts();   // 2. read the new list
  }
}