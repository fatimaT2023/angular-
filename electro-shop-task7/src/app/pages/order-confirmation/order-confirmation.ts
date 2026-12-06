import { Component } from '@angular/core';
import { OrderService } from '../../services/order';
import { OrderInfo } from '../../models/order';

@Component({
  selector: 'app-order-confirmation',
  standalone: false,
  templateUrl: './order-confirmation.html',
  styleUrl: './order-confirmation.css',
})
export class OrderConfirmation {

  order: OrderInfo | null;

  constructor(private orderService: OrderService) {
    this.order = this.orderService.lastOrder;
  }
}