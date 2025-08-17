import { useLoaderData } from 'react-router-dom';
import type { PizzaType } from './type';
import MenuItem from './MenuItem';

function Menu() {
  const menu: PizzaType[] = useLoaderData();
  return (
    <ul className="divide-y divide-stone-200 px-2">
      {menu.map((pizza: PizzaType) => (
        <MenuItem pizza={pizza} key={pizza.id} />
      ))}
    </ul>
  );
}

export default Menu;
