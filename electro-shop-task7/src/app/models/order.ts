import { CartItem } from './cart-item';

// معلومات الزبون من الفورم
export interface Customer {
  name: string;
  email: string;
  phone: string;
  address: string;
}

// اللي بيرجعه الـ API بعد الـ POST
export interface CartResponse {
  id: number;
  total: number;
  totalProducts: number;
  totalQuantity: number;
}

// اللي بنعرضه بصفحة التأكيد
export interface OrderInfo {
  orderId: number;
  customer: Customer;
  items: CartItem[];
  total: number;
}