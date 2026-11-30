import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // 🆕 ChangeDetectorRef

export class Category {
  constructor(
    public id: number,
    public name: string,
    public icon: string,
    public description: string
  ) {}
}

@Component({
  selector: 'app-categories',
  standalone: false,
  templateUrl: './categories.html',
  styleUrl: './categories.css'
})
export class Categories implements OnInit {
  categories: Category[] = [];
  isLoading = true;

  constructor(private cdr: ChangeDetectorRef) {} // 🆕

  ngOnInit() {
    this.loadCategories();
  }

  loadCategories() {
    setTimeout(() => {
      this.categories = [
        new Category(1, 'Laptops', '💻', 'Gaming and work laptops'),
        new Category(2, 'Phones', '📱', 'Latest smartphones'),
        new Category(3, 'Accessories', '🎧', 'Headphones, watches and more')
      ];
      this.isLoading = false;
      this.cdr.detectChanges(); // 🆕 tell Angular to update the screen
    }, 2000);
  }
}