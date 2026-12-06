import { ChangeDetectorRef, Component } from '@angular/core';
import { Router } from '@angular/router';
import { NgForm } from '@angular/forms';
import { CartService } from '../../services/cart';
import { OrderService } from '../../services/order';
import { Customer } from '../../models/order';

@Component({
  selector: 'app-checkout',
  standalone: false,
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class Checkout {

  customer: Customer = { name: '', email: '', phone: '', address: '' };
  isSubmitting = false;
  errorMessage = '';

  constructor(
    public cartService: CartService,
    private orderService: OrderService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  placeOrder(form: NgForm): void {
    if (form.invalid || this.cartService.items.length === 0) return;

    this.isSubmitting = true;
    this.errorMessage = '';

    this.orderService.placeOrder(this.cartService.items).subscribe({
      next: (res) => {
        this.orderService.lastOrder = {
          orderId: res.id,
          customer: this.customer,
          items: this.cartService.items,
          total: this.cartService.getTotal()
        };

        this.cartService.clear();

        
        this.router.navigate(['/order-confirmation']);
      },
      error: () => {
        this.errorMessage = 'Something went wrong. Please try again.';
        this.isSubmitting = false;
        this.cdr.detectChanges();
      }
    });
  }
}