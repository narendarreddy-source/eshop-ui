import { RootState } from "../store";

export const selectAllProducts = (state: RootState) => state.products.products;
export const selectProductLoading = (state: RootState) => state.products.loading;
export const selectProductError = (state: RootState) => state.products.error;
export const selectProductById = (state: RootState, id: string) => {
  return state.products.products.find((product) => product.id === id) || null;
};

