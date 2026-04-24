"use client";
import { Provider, useDispatch } from "react-redux";
import { store } from "./store/store";
import CartInitializer from "./store/cart/CartInitializer"

export function ReduxProvider({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <CartInitializer/>
      {children}
    </Provider>
  );
}
