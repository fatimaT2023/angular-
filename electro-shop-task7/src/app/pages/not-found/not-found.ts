import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: false,
  templateUrl: './not-found.html',
  styleUrl: './not-found.css',
})
export class NotFound {

  wrongUrl = '';

  constructor(private router: Router) {
    this.wrongUrl = this.router.url;   // 👈 مثلاً: "/blabla"
  }
}