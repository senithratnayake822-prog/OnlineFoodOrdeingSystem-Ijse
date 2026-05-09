/* ── Admin Panel Types ── */

export type OrderStatus = 'Pending' | 'Preparing' | 'On the Way' | 'Delivered' | 'Cancelled';

export interface OrderItem {
  id: string;
  foodId: string;
  foodName: string;
  quantity: number;
  price: number;
}

export interface Order {
  orderId: string;
  userId: string;
  deliveryAddress: string;
  items: OrderItem[];
  totalAmount: number;
  status: string;
  createdAt: string;
}

export interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  rating: number;
  category?: string;
  categoryName?: string;
  available: boolean;
}

export interface Category {
  id: string;
  name: string;
  emoji: string;
}

export interface DashboardStats {
  totalOrders: number;
  revenue: number;
  customers: number;
  pending: number;
}
