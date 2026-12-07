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
// ===== Task 9 =====

// البيانات اللي بنبعتها بالـ PUT لما نعدّل منتج
export interface ProductUpdate {
  title: string;
  description: string;
  price: number;
  brand: string;
  category: string;
  stock: number;
  discountPercentage: number;
  thumbnail: string;
}

// الرد اللي بيرجع من DELETE
export interface DeletedProduct extends Product {
  isDeleted: boolean;
  deletedOn: string;
}
