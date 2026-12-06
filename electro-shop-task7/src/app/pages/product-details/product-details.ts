import { Component, OnInit,ChangeDetectorRef} from '@angular/core';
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

  product: Product | undefined;
  showFullDescription = false;
  isLoading = true;
  notFound = false;

constructor(
  private route: ActivatedRoute,
  private productService: ProductService,
  private cdr: ChangeDetectorRef        // 👈
) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.productService.getProductById(id).subscribe({
      next: (data) => {            // ✅ لما الطلب ينجح
        this.product = data;
        this.isLoading = false;
        this.cdr.detectChanges();  // 👈 جديد: بالآخر بعد ما كلشي تعبّى
      },
      error: () => {               // ❌ لما الطلب يفشل (مثلاً 404)
        this.notFound = true;
        this.isLoading = false;
        this.cdr.detectChanges();  // 👈 جديد: بالآخر بعد ما كلشي تعبّى
      }
    });
  }

  get finalPrice(): number {
    if (!this.product) return 0;
    return this.product.price * (1 - this.product.discountPercentage / 100);
  }

  get savedAmount(): number {
    if (!this.product) return 0;
    return this.product.price * this.product.discountPercentage / 100;
  }

  toggleDescription(): void {
    this.showFullDescription = !this.showFullDescription;
  }
}