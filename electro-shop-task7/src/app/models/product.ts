export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  brand?: string;              // 👈 ? يعني اختيارية
  rating: number;
  stock: number;
  discountPercentage: number;
  thumbnail: string;
  images: string[];

  // 🔧 المواصفات التقنية (للـ Details)
  weight?: number;
  warrantyInformation?: string;
  shippingInformation?: string;
  availabilityStatus?: string;
  dimensions?: {
    width: number;
    height: number;
    depth: number;
  };
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}