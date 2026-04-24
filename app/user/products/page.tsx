"use client";

import { useEffect, useState } from "react";
import * as ProductService from "@/app/services/ProductService";
import Image from "next/image";
import { useDispatch } from "react-redux";
import { updateCartlocal } from "../../store/cart/cartSlice";
import { CartItemDto } from "../../Models/CartItemDto";
import { GetProductsDto } from "../../Models/GetProductsDto";
import { syncUpdateCart } from "../../store/cart/CartThunks";
import { toast } from "react-hot-toast";
import { AppDispatch } from "@/app/store/store";

export default function ProductsPage() {

  const [products, setProducts] = useState<GetProductsDto[]>([]);
  const dispatch = useDispatch<AppDispatch>();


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

  const handleAddToCart = (product: GetProductsDto) => {
    // Dispatch an action to add the product to the cart
    // You can create a cart item object based on the product details and dispatch it to the Redux store
    console.log('Add to Cart clicked for product:', product);
    const item: CartItemDto[] = [{ productId: product.id, quantity: 1, price: product.price }]; // Example cart item structure

    dispatch(updateCartlocal(item));   // instant UI
    dispatch(syncUpdateCart(item));    // backend sync
    toast.success("Added to cart!", {
      duration: 3000,
    });
  };
    // showToast("Item added!", { type: "success", timeout: 2000 })
    // Example: dispatch(addToCart({ productId: product.productId, quantity: 1 }));

return (
  <div className="container mx-auto px-4 py-8">
    <h1 className="text-3xl font-bold mb-6">Products</h1>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((p) => (
        <div
          key={p.id}
          className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition"
        >
          <div className="flex">
            {/* LEFT: IMAGE */}
            <div className="w-1/2 h-32 relative bg-gray-100">
  <Image
    src="/images/Test_image.jpg"
    alt={p.imageUrl}
    fill
    className="object-contain"
  />
</div>


            {/* RIGHT: DETAILS */}
            <div className="w-1/2 p-4 flex flex-col justify-between">
              <div>
                <h2 className="text-xl font-semibold mb-2">{p.name}</h2>
                <p className="text-gray-600 mb-3">{p.description}</p>
              </div>

              <div>
                <p className="text-gray-800 font-bold text-lg mb-4">
                  ${p.price}
                </p>

                <div className="flex justify-end">
  <button className="bg-blue-600 text-white text-sm px-3 py-1.5 rounded hover:bg-blue-700 transition" onClick={() => handleAddToCart(p)}>
    Add to Cart
  </button>
</div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);
}
