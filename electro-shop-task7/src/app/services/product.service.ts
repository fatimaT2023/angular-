import { Service } from '@angular/core';
import { Product } from '../models/product';



@Service()
export class ProductService {
    products: Product[] = [
       {
        id: 1,
        name: 'Laptop',
        description: 'A high-performance laptop for gaming and productivity.',
        price: 1200,
        category: 'laptops',
        image: 'https://example.com/laptop.jpg',
        isAvailable: true,
        discount: 0.1
       },
       {
        id: 2,
        name: 'ultrabook pro 14',
        description: 'A lightweight ultrabook with a long-lasting battery, perfect for students and business users.',
        price: 950,
        category: 'laptops',
        image: 'https://placehold.co/300x200?text=Ultrabook',
        isAvailable: true,
        discount: 0
      },
        {
        id: 3,
        name: 'galaxy phone x',
        description: 'A flagship smartphone with a 6.7 inch AMOLED display and a triple camera system.',
        price: 899,
        category: 'smartphones',
        image: 'https://placehold.co/300x200?text=Phone+X',
        isAvailable: true,
        discount: 0.15
      },
      {
        id: 4,
        name: 'pixel lite',
        description: 'An affordable smartphone with a clean Android experience and great night photography.',
        price: 450,
        category: 'smartphones',
        image: 'https://placehold.co/300x200?text=Pixel+Lite',
        isAvailable: false,
        discount: 0
      },
       {
        id: 5,
        name: 'iphone mini',
        description: 'A compact smartphone with a powerful chip and all-day battery life.',
        price: 699,
        category: 'smartphones',
        image: 'https://placehold.co/300x200?text=iPhone+Mini',
        isAvailable: true,
        discount: 0.05
      },
      {
        id: 6,
        name: 'wireless earbuds',
        description: 'Noise-cancelling wireless earbuds with a charging case and 24 hours of playback.',
        price: 120,
        category: 'accessories',
        image: 'https://placehold.co/300x200?text=Earbuds',
        isAvailable: true,
        discount: 0.25
      },
        {
        id: 7,
        name: 'usb-c charger 65w',
        description: 'A fast charger that supports laptops, tablets and smartphones.',
        price: 35,
        category: 'accessories',
        image: 'https://placehold.co/300x200?text=Charger',
        isAvailable: true,
        discount: 0
      },
      {
        id: 8,
        name: 'mechanical keyboard',
        description: 'An RGB mechanical keyboard with hot-swappable switches.',
        price: 85,
        category: 'accessories',
        image: 'https://placehold.co/300x200?text=Keyboard',
        isAvailable: false,
        discount: 0.1
      },
      {
        id: 9,
        name: 'gaming console 5',
        description: 'A next-gen gaming console with 4K gaming and an ultra-fast SSD.',
        price: 550,
        category: 'gaming',
        image: 'https://placehold.co/300x200?text=Console',
        isAvailable: true,
        discount: 0.2
      },
      {
        id: 10,
        name: 'gaming headset',
        description: 'A surround sound gaming headset with a detachable microphone.',
        price: 70,
        category: 'gaming',
        image: 'https://placehold.co/300x200?text=Headset',
        isAvailable: true,
        discount: 0.3
      },
      {
        id: 11,
        name: 'smart air fryer',
        description: 'A 5.5 liter air fryer with app control and 8 cooking presets.',
        price: 140,
        category: 'home appliances',
        image: 'https://placehold.co/300x200?text=Air+Fryer',
        isAvailable: true,
        discount: 0.4
      },
      {
        id: 12,
        name: 'robot vacuum',
        description: 'A smart robot vacuum with automatic mapping and self-charging.',
        price: 320,
        category: 'home appliances',
        image: 'https://placehold.co/300x200?text=Robot+Vacuum',
        isAvailable: false,
        discount: 0
      }

    ]

    getProducts(): Product[] {
        return this.products;
    }   

    getProductById(id: number): Product | undefined {
        return this.products.find(product => product.id === id);
    }   

}
