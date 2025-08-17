import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CartItemType, CartStateType } from './type';
import type { AppRootState } from '../../store';

const initialState: CartStateType = {
  cart: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<CartItemType>) {
      state.cart.push(action.payload);
    },
    deleteItem(state, action: PayloadAction<number>) {
      state.cart = state.cart.filter(
        (item) => item.pizzaId !== +action.payload,
      );
    },
    increaseItemQuantity(state, action: PayloadAction<number>) {
      const item = state.cart.find((item) => item.pizzaId === +action.payload);
      if (item) {
        item.quantity++;
        item.totalPrice = item.quantity * item.unitPrice;
      }
    },
    decreaseItemQuantity(state, action: PayloadAction<number>) {
      const item = state.cart.find((item) => item.pizzaId === +action.payload);
      if (item) {
        item.quantity--;
        item.totalPrice = item.quantity * item.unitPrice;
      }

      if (item?.quantity === 0)
        cartSlice.caseReducers.deleteItem(state, action);
    },
    clearCart(state) {
      state.cart = [];
    },
  },
});

export const {
  addItem,
  deleteItem,
  increaseItemQuantity,
  decreaseItemQuantity,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;

export const getCart = (state: AppRootState): CartItemType[] => state.cart.cart;

export const getTotalCartQuantity = (state: AppRootState): number =>
  state.cart.cart.reduce((acc, item) => acc + item.quantity, 0);

export const getTotalCartPrice = (state: AppRootState): number =>
  state.cart.cart.reduce((acc, item) => acc + item.totalPrice, 0);

export const getItemQuantity =
  (id: number) =>
  (state: AppRootState): number =>
    state.cart.cart.find((item) => item.pizzaId === id)?.quantity ?? 0;
