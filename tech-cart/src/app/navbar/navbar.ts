import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
  @Input() count = 0;
}


// شو عملنا: @Input() count معناها
//  الـ Navbar بيستقبل عدد السلة من الأب (App)