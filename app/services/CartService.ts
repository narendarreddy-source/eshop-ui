import {cartapi} from '../utils/apiClients';
import {ApiResponse} from '../Models/ApiResponse';
import { CartItemDto } from '../Models/CartItemDto';

export const getorCreateProduct = async (): Promise<ApiResponse<CartItemDto[]>> => {
  const response = await cartapi.get<ApiResponse<CartItemDto[]>>('/GetorCreateCart');
  console.log('API Response:GetOrCreateCart', response.data); // Log the entire response data for debugging
  return response.data;
};

export const UpdateCart = async (cartItem: CartItemDto[]): Promise<ApiResponse<CartItemDto[]>> => {
  const response = await cartapi.post<ApiResponse<CartItemDto[]>>('/UpdateCart', cartItem);
  console.log('API Response:UpdateCart', response.data); // Log the entire response data for debugging
  return response.data;
}

export const ClearCart = async (): Promise<ApiResponse<boolean>> => {  
  const response = await cartapi.delete<ApiResponse<boolean>>('/ClearCart');
  console.log('API Response:ClearCart', response.data); // Log the entire response data for debugging
  return response.data;
}