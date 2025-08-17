import Button from '../../ui/Button';
import { deleteItem } from './cartSlice';
import { useAppDispatch } from '../../store';

export default function DeleteItem({ pizzaId }: { pizzaId: number }) {
  const dispatch = useAppDispatch();

  function handleDelete() {
    dispatch(deleteItem(pizzaId));
  }

  return (
    <Button onClick={handleDelete} type="small">
      Delete
    </Button>
  );
}
