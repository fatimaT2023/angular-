import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-add-product',
  standalone: false,
  templateUrl: './add-product.html',
  styleUrl: './add-product.css'
})
export class AddProduct {
  private productService = inject(ProductService);
  private router = inject(Router);

  // Form fields
  name = '';
  description = '';
  price = 0;
  category = 'Laptops';
  image = '';
  isAvailable = true;
  discount = 0;

  onSubmit() {
    // 1. Build a new Product with a unique id
    const newProduct: Product = {
      id: Date.now(),
      name: this.name,
      description: this.description,
      price: this.price,
      category: this.category,
      image: this.image || 'https://placehold.co/300x200?text=New+Product',
      isAvailable: this.isAvailable,
      discount: this.discount
    };

    // 2. Add it through the service
    this.productService.addProduct(newProduct);

    // 3. Go back to the Products page
    this.router.navigate(['/products']);
  }
}