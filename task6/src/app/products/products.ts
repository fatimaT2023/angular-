import { Component, OnInit, inject } from '@angular/core';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products implements OnInit {
  private productService = inject(ProductService);

  products: Product[] = [];

  ngOnInit() {
    this.loadProducts();
  }

  // Section 7: get products using an Observable + subscribe()
  loadProducts() {
    this.productService.getProductsObservable().subscribe(data => {
      this.products = data;
    });
  }

  // Section 5A: delete through the service, then refresh the list
  onDelete(id: number) {
    this.productService.deleteProduct(id);
    this.loadProducts();
  }
}