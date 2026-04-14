"use client";

import { GetProductsDto } from "@/app/Models/GetProductsDto";
import { useEffect, useState } from "react";
import * as ProductService from "@/app/services/ProductService";

export default function ProductsPage() {

  const [products, setProducts] = useState<GetProductsDto[]>([]);

  useEffect(() => {
    ProductService.getProducts().then(response => {
      if (response.IsSuccess) {
        setProducts(response.Data);
      } else {
        console.error('Failed to fetch products:', response.Message);
      }
    });
    console.log(products);
    console.log('ProductsPage mounted, fetching products...');
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Products</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => (
          <div key={p.id} className="bg-white shadow-md rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">{p.name}</h2>
            <p className="text-gray-600 mb-2">{p.description}</p>
            <p className="text-gray-800 font-bold">${p.price}</p>
            
          </div>
        ))}
      </div>
    </div>
  );
}
