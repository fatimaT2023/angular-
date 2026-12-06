import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CartItem } from '../models/cart-item';
import { CartResponse, OrderInfo } from '../models/order';

@Injectable({ providedIn: 'root' })
export class OrderService {

  apiUrl = 'https://dummyjson.com/carts/add';

  lastOrder: OrderInfo | null = null;   // 👈 بنخزن فيه الطلب عشان صفحة التأكيد

  constructor(private http: HttpClient) {}

  // 📤 POST: إرسال الطلب
  placeOrder(items: CartItem[]): Observable<CartResponse> {
    const body = {
      userId: 1,
      products: items.map(item => ({
        id: item.product.id,
        quantity: item.quantity
      }))
    };

    return this.http.post<CartResponse>(this.apiUrl, body);
  }
}