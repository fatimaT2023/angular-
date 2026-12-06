import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {

  welcomeTitle = 'welcome to electroshop';

  products: Product[] = [];

  totalProducts = 0;
  availableProducts = 0;
  discountedProducts = 0;

  constructor(
    private productService: ProductService,
    private cdr: ChangeDetectorRef          // 👈 جديد
  ) {}

  ngOnInit(): void {
    this.productService.getProducts().subscribe(res => {

      this.products = res.products.filter(p =>
        this.productService.electronicCategories.includes(p.category)
      );

      this.totalProducts = this.products.length;
      this.availableProducts = this.products.filter(p => p.stock > 0).length;
      this.discountedProducts = this.products.filter(p => p.discountPercentage > 0).length;

      this.cdr.detectChanges();             // 👈 جديد: بالآخر بعد ما كلشي تعبّى
    });
  }
}