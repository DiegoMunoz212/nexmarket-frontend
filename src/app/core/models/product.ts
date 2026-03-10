export interface Product {
  id: number;
  user_id: number;
  category_id: number;
  name: string;
  slug: string;
  description: string;
  price: number;
  discount_price?: number;
  stock: number;
  sku: string;
  status: 'active' | 'inactive' | 'draft';
  is_featured: boolean;
  tags: string;
  views: number;
  images?: ProductImage[];
  category?: any;
  seller?: any;
  reviews?: any[];
  created_at: string;
}

export interface ProductImage {
  id: number;
  product_id: number;
  image_url: string;
  is_primary: boolean;
  order: number;
}

export interface ProductFilters {
  category?: number;
  search?: string;
  min_price?: number;
  max_price?: number;
  sort?: 'price_asc' | 'price_desc' | 'newest' | 'popular';
  page?: number;
}