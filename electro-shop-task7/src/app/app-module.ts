import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Home } from './pages/home/home';
import { Products } from './pages/products/products';
import { Categories } from './pages/categories/categories';
import { ProductDetails } from './pages/product-details/product-details';
import { SpecialOffers } from './pages/special-offers/special-offers';
import { NotFound } from './pages/not-found/not-found';
import { Navbar } from './components/navbar/navbar';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { Cart } from './pages/cart/cart';
import { Checkout } from './pages/checkout/checkout';
import { OrderConfirmation } from './pages/order-confirmation/order-confirmation';
import { FormsModule } from '@angular/forms';
import { ProductManagement } from './admin/pages/product-management/product-management';
import { EditProduct } from './admin/pages/edit-product/edit-product';

@NgModule({
  declarations: [
    App,
    Home,
    Products,
    Categories,
    ProductDetails,
    SpecialOffers,
    NotFound,
    Navbar,
    Cart,
    Checkout,
    OrderConfirmation,
    ProductManagement,
    EditProduct,
  ],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(),
    provideHttpClient(withFetch()),
  ],
  bootstrap: [App],
})
export class AppModule {}
