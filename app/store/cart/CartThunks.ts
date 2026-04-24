import { createAsyncThunk } from "@reduxjs/toolkit";
import { CartItemDto } from "../../Models/CartItemDto";
import{ClearCart, getorCreateProduct, UpdateCart} from "../../services/CartService";

export const loadCart = createAsyncThunk("cart/load", async () => {
  return await getorCreateProduct();
});

export const syncUpdateCart = createAsyncThunk("cart/syncupdate", async (cartItems: CartItemDto[]) => {
  return await UpdateCart(cartItems);
});

export const syncClearCart = createAsyncThunk("cart/clear", async () => {
  return await ClearCart();
});