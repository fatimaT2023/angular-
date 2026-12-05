import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product';

@Component({
  selector: 'app-product-details',
  standalone: false,
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails implements OnInit {

  product: Product | undefined;   //  ممكن ما نلاقي المنتج
  showFullDescription = false;    //  للـ "Read more"

  constructor(
    private route: ActivatedRoute,          
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.product = this.productService.getProductById(id);
  }
  get finalPrice(): number {
    if (!this.product) return 0;
    return this.product.price * (1 - this.product.discount);
  }
  get savedAmount(): number {
    if (!this.product) return 0;
    return this.product.price * this.product.discount;
  }
  toggleDescription(): void {
    this.showFullDescription = !this.showFullDescription;
  }
}