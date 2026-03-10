export interface Order {
  id: number;
  user_id: number;
  discount_id?: number;
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  subtotal: number;
  discount_amount: number;
  shipping_cost: number;
  total: number;
  shipping_address: string;
  payment_method: 'card' | 'paypal' | 'cash' | 'transfer';
  payment_status: 'pending' | 'completed' | 'failed' | 'refunded';
  notes?: string;
  items?: OrderItem[];
  created_at: string;
}

export interface OrderItem {
  id: number;
  order_id: number;
  product_id: number;
  quantity: number;
  unit_price: number;
  subtotal: number;
  product?: any;
}

export interface CartItem {
  product: any;
  quantity: number;
}