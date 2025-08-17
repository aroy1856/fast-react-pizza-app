import type { CartItemType } from '../cart/type';

export interface OrderType {
  id: string;
  customer: string;
  phone: string;
  address: string;
  priority: boolean;
  status: 'preparing' | 'out-for-delivery' | 'delivered';
  estimatedDelivery: string;
  cart: CartItemType[];
  position: string;
  orderPrice: number;
  priorityPrice: number;
}

export interface NewOrderType {
  customer: string;
  phone: string;
  address: string;
  priority: boolean;
  cart: CartItemType[];
}
