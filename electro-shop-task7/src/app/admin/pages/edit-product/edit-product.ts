import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../../services/product.service';
import { Product, ProductUpdate } from '../../../models/product';

@Component({
  selector: 'app-edit-product',
  standalone: false,
  styleUrl: './edit-product.css',
  templateUrl: './edit-product.html',
})
export class EditProduct implements OnInit {
  productId = 0;

  // بيانات الفورم (مربوطة بـ ngModel)
  form: ProductUpdate = {
    title: '',
    description: '',
    price: 0,
    brand: '',
    category: '',
    stock: 0,
    discountPercentage: 0,
    thumbnail: '',
  };

  loading = signal(true);
  saving = signal(false);
  error = signal('');
  successMessage = signal('');
  updatedProduct = signal<Product | null>(null);

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    // نجيب الـ id من الرابط: /admin/products/edit/5
    this.productId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadProduct();
  }

  // ===================== GET (Part 5) =====================
  loadProduct(): void {
    this.loading.set(true);

    this.productService.getProductById(this.productId).subscribe({
      next: (product) => {
        // إذا عدّلنا المنتج قبل، بنعرض آخر نسخة عنا
        // (لأنه DummyJSON ما بيحفظ التعديل)
        const latest = this.productService.findManaged(this.productId) ?? product;
        this.fillForm(latest);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Product not found.');
        this.loading.set(false);
      },
    });
  }

  fillForm(p: Product): void {
    this.form = {
      title: p.title,
      description: p.description,
      price: p.price,
      brand: p.brand ?? '',
      category: p.category,
      stock: p.stock,
      discountPercentage: p.discountPercentage,
      thumbnail: p.thumbnail,
    };
  }

  // ===================== PUT (Part 3) =====================
  updateProduct(): void {
    if (!this.form.title.trim() || this.form.price <= 0 || this.form.stock < 0) {
      this.error.set('Please enter a valid name, price and stock.');
      return;
    }

    this.error.set('');
    this.successMessage.set('');
    this.saving.set(true);

    // PUT مع الـ id والبيانات الجديدة
    this.productService.updateProduct(this.productId, this.form).subscribe({
      next: (res) => {
        this.successMessage.set('Product updated successfully ✅');
        this.updatedProduct.set(res);              // نعرض المعلومات الجديدة
        this.productService.replaceManaged(res);   // نحدّث جدول صفحة الإدارة
        this.saving.set(false);
      },
      error: () => {
        this.error.set('Update failed. Please try again.');
        this.saving.set(false);
      },
    });
  }
}
