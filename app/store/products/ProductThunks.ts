import { createAsyncThunk } from "@reduxjs/toolkit";
import * as ProductService from "@/app/services/ProductService";

export const fetchProducts = createAsyncThunk(
  "products/fetchAll",
  async () => {
    return await ProductService.getProducts();
  }
);

export const fetchProductById = createAsyncThunk(
  "products/fetchById",
  async (id: string) => {
    return await ProductService.getProductById(id);
  }
);
