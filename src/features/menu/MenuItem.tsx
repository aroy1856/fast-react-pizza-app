import { useAppDispatch, useAppSelector } from '../../store';
import Button from '../../ui/Button';
import { formatCurrency } from '../../utils/helpers';
import { addItem, getItemQuantity } from '../cart/cartSlice';
import DeleteItem from '../cart/DeleteItem';
import type { CartItemType } from '../cart/type';
import UpdateItemQuantity from '../cart/UpdateItemQuantity';
import type { PizzaType } from './type';

function MenuItem({ pizza }: { pizza: PizzaType }) {
  const dispatch = useAppDispatch();

  const { id, name, unitPrice, ingredients, soldOut, imageUrl } = pizza;
  const quantity = useAppSelector(getItemQuantity(id));

  function handleAddToCart() {
    const newCartItem: CartItemType = {
      pizzaId: id,
      name,
      unitPrice,
      quantity: 1,
      totalPrice: unitPrice * 1,
    };
    dispatch(addItem(newCartItem));
  }

  return (
    <li className="flex gap-4 py-2">
      <img
        src={imageUrl}
        alt={name}
        className={`h-24 ${soldOut ? 'opacity-70 grayscale' : ''}`}
      />
      <div className="flex grow flex-col">
        <p className="font-semibold">{name}</p>
        <p className="text-sm capitalize italic text-stone-500">
          {ingredients.join(', ')}
        </p>
        <div className="mt-auto flex items-center justify-between">
          {!soldOut ? (
            <p className="text-sm">{formatCurrency(unitPrice)}</p>
          ) : (
            <p className="text-sm font-medium uppercase text-stone-500">
              Sold out
            </p>
          )}

          {soldOut ? null : quantity > 0 ? (
            <div className="flex items-center gap-3">
              <UpdateItemQuantity id={id}>{quantity}</UpdateItemQuantity>
              <DeleteItem pizzaId={id} />
            </div>
          ) : (
            <Button type="small" onClick={handleAddToCart}>
              Add to cart
            </Button>
          )}
        </div>
      </div>
    </li>
  );
}

export default MenuItem;
