import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-product-card',
  imports: [],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css'
})
export class ProductCard {
  @Input() name = '';
  @Input() price = 0;
//   the card resive the name  and price from app(parent)
  @Output() buy = new EventEmitter<number>();
// : حدث اسمه buy بيبعث رقم (السعر) للأب

  onBuy() {
    this.buy.emit(this.price);
  }
  // لما تنضغط، بتعمل emit للسعر، يعني بتبعثه للأب
}