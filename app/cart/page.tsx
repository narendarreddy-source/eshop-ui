"use client";

import { useSelector, useDispatch } from "react-redux";
import { SelectCartItems } from "../store/cart/cartSelectors";
import { updateCartlocal } from "../store/cart/cartSlice";
import { syncUpdateCart, syncClearCart } from "../store/cart/CartThunks";
import { AppDispatch } from "../store/store";
import Image from "next/image";
import { toast } from "react-hot-toast";

export default function CartPage() {
  const cartItems = useSelector(SelectCartItems);
  const dispatch = useDispatch<AppDispatch>();

  const handleQuantityChange = (productId: string, quantity: number) => {
    const item = cartItems.find((i) => i.productId === productId);
    if (!item) return;

    const updated = [{ productId, quantity: quantity, price: item.price }];

    dispatch(updateCartlocal(updated)); // instant UI
    dispatch(syncUpdateCart(updated));  // backend sync
  };

  const handleRemove = (productId: string) => {
    const item = cartItems.find((i) => i.productId === productId);
    if (!item) return;

    const updated = [{ productId, quantity: -item.quantity, price: item.price }];

    dispatch(updateCartlocal(updated));
    dispatch(syncUpdateCart(updated));
    toast.success("Item removed");
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8">Your Cart</h1>

      {cartItems.length === 0 ? (
        <p className="text-gray-600 text-lg">Your cart is empty.</p>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* LEFT: Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map((item) => (
              <div
                key={item.productId}
                className="flex items-center bg-white shadow rounded-lg p-4"
              >
                {/* Image */}
                <div className="w-24 h-24 relative bg-gray-100 rounded">
                  <Image
                    src="/images/Test_image.jpg"
                    alt="Product"
                    fill
                    className="object-contain"
                  />
                </div>

                {/* Details */}
                <div className="ml-4 flex-1">
                  <h2 className="text-lg font-semibold">Product #{item.productId}</h2>
                  <p className="text-gray-600">${item.price}</p>

                  {/* Quantity Controls */}
                  <div className="flex items-center mt-3 space-x-3">
                    <button
                      onClick={() => handleQuantityChange(item.productId, -1)}
                      className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                    >
                      –
                    </button>

                    <span className="text-lg font-semibold">{item.quantity}</span>

                    <button
                      onClick={() => handleQuantityChange(item.productId, 1)}
                      className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                    >
                      +
                    </button>

                    <button
                      onClick={() => handleRemove(item.productId)}
                      className="ml-4 text-red-600 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT: Summary */}
          <div className="bg-white shadow rounded-lg p-6 h-fit">
            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

            <div className="space-y-2 text-gray-700">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between">
                <span>Tax (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>

              <div className="border-t pt-3 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              className="w-full mt-6 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
              onClick={() => toast.success("Checkout coming soon!")}
            >
              Checkout
            </button>

            <button
              className="w-full mt-3 bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition"
              onClick={() => dispatch(syncClearCart())}
            >
              Clear Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
