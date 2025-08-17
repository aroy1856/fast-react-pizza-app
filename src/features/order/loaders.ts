import type { LoaderFunctionArgs } from 'react-router-dom';
import { getOrder } from '../../services/apiRestaurant';
import type { OrderType } from './type';

export async function orderLoader({ params }: LoaderFunctionArgs) {
  if (!params.orderId) throw new Error('Order id is not defined');

  const menu = (await getOrder(params.orderId)) as OrderType;
  return menu;
}
