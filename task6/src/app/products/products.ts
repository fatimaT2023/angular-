import { Component } from '@angular/core';


export class Product {
  constructor(
    public id: number,
    public name: string,
    public price: number,
    public category: string,
    public image: string,
    public inStock: boolean,
    public discount: number
  ) {}
}

export const PRODUCTS: Product[] = [
  new Product(1, 'Laptop', 1200, 'Laptops', 'https://placehold.co/300x200?text=Laptop', true, 20),
  new Product(2, 'Phone', 900, 'Phones', 'https://placehold.co/300x200?text=Phone', true, 0),
  new Product(3, 'Headphones', 150, 'Accessories', 'https://placehold.co/300x200?text=Headphones', false, 10),
  new Product(4, 'Smart Watch', 250, 'Accessories', 'https://placehold.co/300x200?text=Watch', true, 0)
];

@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {
  products = PRODUCTS;
}