import {productapi} from '../utils/apiClients';
import {ApiResponse} from '../Models/ApiResponse';
import { GetProductsDto } from '../Models/GetProductsDto';

export const getProducts = async (): Promise<ApiResponse<GetProductsDto[]>> => {
  const response = await productapi.get<ApiResponse<GetProductsDto[]>>('/GetProducts');
  console.log('API Response:', response.data); // Log the entire response data for debugging
  return response.data;
};

export const getProductById = async (id: string): Promise<ApiResponse<GetProductsDto>> => {
  const response = await productapi.get<ApiResponse<GetProductsDto>>(`/GetProduct/${id}`);
  return response.data; 
};

