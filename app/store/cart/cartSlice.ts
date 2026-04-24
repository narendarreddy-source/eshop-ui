import { CartItemDto } from "@/app/Models/CartItemDto";
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { loadCart, syncClearCart, syncUpdateCart } from "./CartThunks";

interface CartState {
  cart: CartItemDto[];
  loading: boolean;
  initialized: boolean; 
}

const initialState: CartState = {
  cart: [],
  loading: false,
  initialized: false
};

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    //optimistic update of cart, will be synced with server using thunks
    updateCartlocal: (state, action: PayloadAction<CartItemDto[]>) => {

      action.payload.forEach((item) => {
        console.log('Updating cart locally with item:', item);
        const existingItem = state.cart.find((cartItem) => cartItem.productId === item.productId);      
        if (existingItem) {
          existingItem.quantity += item.quantity;
           if(existingItem.quantity <= 0){
            state.cart = state.cart.filter((cartItem) => cartItem.productId !== item.productId);   
           }
        } else {
          state.cart.push(item);
        } 
      });
    },
  },
  extraReducers: (builder) => {
    //load cart from server and replace local cart
    builder.addCase(loadCart.fulfilled, (state, action) => {
       state.loading = false;
       state.cart = action.payload.Data;
       state.initialized = true;
    });
      builder.addCase(loadCart.pending, (state) => {  
      state.loading = true;
    });

    //update cart
    builder.addCase(syncUpdateCart.fulfilled, (state, action) => {
      state.cart = action.payload.Data;
    });

    //clear cart    
    builder.addCase(syncClearCart.fulfilled, (state) => {
      state.cart = [];
    });
  }
});

export const { updateCartlocal} = cartSlice.actions;
export default cartSlice.reducer;