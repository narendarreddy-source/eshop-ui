import { RootState } from "../store";

export const SelectCartTotalQuantity = (state: RootState): number => {
  return state.cart.cart.reduce((total, item) => total + item.quantity, 0);
};

export const SelectCartItems = (state: RootState) => {
  return state.cart.cart;
};

export const selectCartLoading = (state: RootState) => state.cart.loading;
export const selectCartInitialized = (state: RootState) => state.cart.initialized;