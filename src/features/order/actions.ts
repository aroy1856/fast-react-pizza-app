import { redirect, type ActionFunctionArgs } from 'react-router-dom';
import type { NewOrderType, OrderType } from './type';
import type { CartItemType } from '../cart/type';
import { createOrder, updateOrder } from '../../services/apiRestaurant';
import store from '../../store';
import { clearCart } from '../cart/cartSlice';

// https://uibakery.io/regex-library/phone-number
const isValidPhone = (str: string) =>
  /^\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/.test(
    str,
  );

export async function createOrderAction({ request }: ActionFunctionArgs) {
  const formData = await request.formData();

  const data = Object.fromEntries(formData);

  const newOrder: NewOrderType = {
    ...data,
    cart: JSON.parse(data.cart as string) as CartItemType[],
    priority: data.priority === 'true',
  } as NewOrderType;

  const errors: Record<string, unknown> = {};

  if (!isValidPhone(newOrder.phone.toString())) {
    errors.phone =
      'Please give us your correct phone number. We might need it to contact you.';
  }

  if (Object.keys(errors).length > 0) return errors;

  const order = (await createOrder(newOrder)) as OrderType;

  store.dispatch(clearCart());

  return redirect(`/order/${order.id}`);
}

export async function updateOrderAction({ params }: ActionFunctionArgs) {
  const data = { priority: true };
  if (params?.orderId) await updateOrder(params.orderId, data);
  return null;
}
