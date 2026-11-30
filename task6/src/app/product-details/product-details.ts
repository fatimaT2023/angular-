import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product, PRODUCTS } from '../products/products';

@Component({
  selector: 'app-product-details',
  standalone: false,
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails {
  product: Product | undefined;

  constructor(private route: ActivatedRoute, private router: Router) {
  
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.product = PRODUCTS.find(p => p.id === id);
  }

  
  back() {
    this.router.navigate(['/products']);
  }
}