import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../services/product.service';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-product-details',
  standalone: false,
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails implements OnInit {
  private productService = inject(ProductService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  product: Product | undefined;

  ngOnInit() {
    // 1. Get the id from the URL
    const id = Number(this.route.snapshot.paramMap.get('id'));

    // 2. Get the product from the service (no local array here)
    this.product = this.productService.getProductById(id);
  }

  back() {
    this.router.navigate(['/products']);
  }
}