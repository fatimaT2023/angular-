import { Injectable ,signal} from '@angular/core';
import { Product } from '../models/product';
import { CartItem } from '../models/cart-item';

@Injectable({ providedIn: 'root' })
export class CartService {

  items: CartItem[] = [];
count=signal(0);

private updateCount(): void {
  this.count.set(this.getCount());
}
  // ➕ إضافة منتج
  addToCart(product: Product): void {
    const existing = this.items.find(item => item.product.id === product.id);

    if (existing) {
      existing.quantity++;          // موجود؟ زيد الكمية
    } else {
      this.items.push({ product: product, quantity: 1 });   // جديد؟ ضيفه
    }
    this.updateCount();
  }

  // 🔼 زيادة الكمية
  increase(item: CartItem): void {
    item.quantity++;
    this.updateCount();
  }

  // 🔽 تقليل الكمية (وإذا صارت 0 بنشيله)
  decrease(item: CartItem): void {
    item.quantity--;
   
    if (item.quantity === 0) {
      this.remove(item);
       this.updateCount();
    }
  }

  // ❌ حذف منتج
  remove(item: CartItem): void {
    this.items = this.items.filter(i => i.product.id !== item.product.id);
    this.updateCount();
  }

  // 💰 المجموع لمنتج واحد
  getSubtotal(item: CartItem): number {
    return item.product.price * item.quantity;
  }

  // 💰 المجموع الكلي
  getTotal(): number {
    let total = 0;
    for (let item of this.items) {
      total += this.getSubtotal(item);
    }
    return total;
  }

  // 🔢 عدد القطع (للـ Navbar)
  getCount(): number {
    let count = 0;
    for (let item of this.items) {
      count += item.quantity;
    }
    return count;
  }

  // 🧹 تفريغ السلة (بعد الطلب)
  clear(): void {
    this.items = [];
    this.updateCount();
  }
}