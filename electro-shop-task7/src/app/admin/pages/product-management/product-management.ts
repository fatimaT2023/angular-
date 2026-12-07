import { Component, OnInit, computed, signal } from '@angular/core';
import { ProductService } from '../../../services/product.service';
import { Product } from '../../../models/product';

@Component({
  selector: 'app-product-management',
  standalone: false,
  styleUrl: './product-management.css',
  templateUrl: './product-management.html',
})
export class ProductManagement implements OnInit {
  loading = signal(false);
  error = signal('');
  successMessage = signal('');
  search = signal('');

  constructor(private productService: ProductService) {}

  // القائمة محفوظة بالـ Service (مشتركة مع صفحة التعديل)
  get products() {
    return this.productService.managedProducts;
  }

  // بحث بالاسم
  filteredProducts = computed(() => {
    const term = this.search().toLowerCase().trim();
    return this.productService
      .managedProducts()
      .filter((p) => p.title.toLowerCase().includes(term));
  });

  ngOnInit(): void {
    // إذا المنتجات محمّلة من قبل ما بنجيبها من جديد،
    // عشان ما نخسر التعديلات والحذف اللي عملناهم
    if (this.productService.managedProducts().length === 0) {
      this.loadProducts();
    }
  }

  // ===================== GET (Part 1) =====================
  loadProducts(): void {
    this.loading.set(true);
    this.error.set('');

    this.productService.getProducts().subscribe({
      next: (res) => {
        const electronics = res.products.filter((p) =>
          this.productService.electronicCategories.includes(p.category)
        );
        this.productService.managedProducts.set(electronics);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Failed to load products. Please try again.');
        this.loading.set(false);
      },
    });
  }

  // ===================== DELETE (Part 4) =====================
  deleteProduct(product: Product): void {
    // 1) رسالة تأكيد قبل الحذف
    const ok = confirm(`Are you sure you want to delete "${product.title}"?`);
    if (!ok) return;

    this.error.set('');
    this.successMessage.set('');

    // 2) طلب DELETE مع الـ id
    this.productService.deleteProduct(product.id).subscribe({
      next: (res) => {
        // 3) رسالة نجاح + شيل المنتج من القائمة
        this.successMessage.set(`"${res.title}" was deleted successfully.`);
        this.productService.removeManaged(product.id);
      },
      error: () => this.error.set('Delete failed. Please try again.'),
    });
  }

  onSearch(value: string): void {
    this.search.set(value);
  }
}
