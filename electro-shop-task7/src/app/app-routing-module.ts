import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Products } from './pages/products/products';
import { Categories } from './pages/categories/categories';
import { ProductDetails } from './pages/product-details/product-details';
import { SpecialOffers } from './pages/special-offers/special-offers';
import { NotFound } from './pages/not-found/not-found';
import { Cart } from './pages/cart/cart';
import { Checkout } from './pages/checkout/checkout';
import { OrderConfirmation } from './pages/order-confirmation/order-confirmation';
import { ProductManagement } from './admin/pages/product-management/product-management';
import { EditProduct } from './admin/pages/edit-product/edit-product';

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'products', component: Products },
  { path: 'categories', component: Categories },
  { path: 'product-details/:id', component: ProductDetails },
  { path: 'special-offers', component: SpecialOffers },
  { path: 'cart', component: Cart },   
 { path: 'checkout', component:   Checkout },
{ path: 'order-confirmation', component: OrderConfirmation },   
  { path: 'admin/products', component: ProductManagement },          // Task 9
  { path: 'admin/products/edit/:id', component: EditProduct },       // Task 9
  { path: '**', component: NotFound }       
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
