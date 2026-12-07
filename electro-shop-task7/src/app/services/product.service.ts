import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DeletedProduct, Product, ProductUpdate, ProductsResponse } from '../models/product';
import { Injectable, signal } from '@angular/core';
@Injectable({
  providedIn: 'root',
})
export class ProductService {

  apiUrl = 'https://dummyjson.com/products';

  electronicCategories = ['smartphones', 'laptops', 'tablets', 'mobile-accessories'];

  constructor(private http: HttpClient) {}

  getProducts(): Observable<ProductsResponse> {
    return this.http.get<ProductsResponse>(this.apiUrl + '?limit=0');
  }

  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(this.apiUrl + '/' + id);
  }

  getProductsByCategory(category: string): Observable<ProductsResponse> {
    return this.http.get<ProductsResponse>(this.apiUrl + '/category/' + category);
  }

  // ===================== Task 9 =====================

  // PUT /products/{id} ← تعديل منتج
  updateProduct(id: number, data: ProductUpdate): Observable<Product> {
    return this.http.put<Product>(this.apiUrl + '/' + id, data);
  }

  // DELETE /products/{id} ← حذف منتج
  deleteProduct(id: number): Observable<DeletedProduct> {
    return this.http.delete<DeletedProduct>(this.apiUrl + '/' + id);
  }

  // DummyJSON ما بيحفظ التعديل والحذف فعلياً،
  // فبنحفظ نسخة من منتجات صفحة الإدارة هون، وبنحدّثها من رد الـ API.
  // هيك صفحة الإدارة وصفحة التعديل بيشوفوا نفس البيانات.
  managedProducts = signal<Product[]>([]);

  findManaged(id: number): Product | undefined {
    return this.managedProducts().find((p) => p.id === id);
  }

  replaceManaged(updated: Product): void {
    this.managedProducts.update((list) =>
      list.map((p) => (p.id === updated.id ? { ...p, ...updated } : p))
    );
  }

  removeManaged(id: number): void {
    this.managedProducts.update((list) => list.filter((p) => p.id !== id));
  }
}
