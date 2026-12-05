export interface Product {

id:number;
name:string;
description:string;
price:number;
category: 'laptops' | 'smartphones' | 'accessories' | 'gaming' | 'home appliances';
image:string;
isAvailable:boolean;
discount:number;
}
