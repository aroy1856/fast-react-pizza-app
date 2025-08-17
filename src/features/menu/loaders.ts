import { getMenu } from '../../services/apiRestaurant';
import type { PizzaType } from './type';

export async function menuLoader() {
  const menu = await getMenu() as PizzaType[];
  return menu;
}
