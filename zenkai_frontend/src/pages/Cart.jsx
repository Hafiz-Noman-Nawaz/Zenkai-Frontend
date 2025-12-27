import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import PageWrapper from "../components/layout/PageWrapper";
import Button from "../components/ui/Button";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { cartItems, removeFromCart, cartTotal } = useContext(CartContext);
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <PageWrapper className="flex flex-col items-center justify-center min-h-[60vh]">
        <h2 className="mb-4 text-2xl text-white font-heading">
          Your Inventory is Empty
        </h2>
        <Link to="/shop">
          <Button>Explore Artifacts</Button>
        </Link>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper className="max-w-6xl px-6 py-12 mx-auto">
      <h1 className="mb-8 text-3xl font-bold text-white font-heading">
        Your Cart
      </h1>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
        {/* Cart Items List */}
        <div className="space-y-6 lg:col-span-2">
          {cartItems.map((item, index) => (
            <div
              key={`${item._id}-${index}`}
              className="flex items-center gap-4 p-4 border bg-zenkai-primary rounded-xl border-zenkai-border"
            >
              <div className="flex-shrink-0 w-20 h-20 overflow-hidden rounded-lg bg-zenkai-dark">
                {item.images && item.images[0] ? (
                  <img
                    src={`http://localhost:5000${item.images[0]}`}
                    alt={item.name}
                    className="object-cover w-full h-full"
                  />
                ) : (
                  <div className="w-full h-full bg-slate-800" />
                )}
              </div>
              <div className="flex-grow">
                <h3 className="font-bold text-white">{item.name}</h3>
                <p className="text-sm text-zenkai-muted">{item.category}</p>
                <p className="mt-1 text-zenkai-highlight">${item.price}</p>
              </div>
              <button
                onClick={() => removeFromCart(item._id)}
                className="px-3 text-sm text-red-400 hover:text-red-300"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="p-6 border bg-zenkai-primary rounded-xl border-zenkai-border h-fit">
          <h2 className="mb-6 text-xl font-bold text-white">Order Summary</h2>
          <div className="flex justify-between mb-4 text-zenkai-muted">
            <span>Subtotal</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between mb-6 text-zenkai-muted">
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <div className="flex justify-between pt-4 mb-8 border-t border-zenkai-border">
            <span className="text-lg font-bold text-white">Total</span>
            <span className="text-lg font-bold text-zenkai-highlight">
              ${cartTotal.toFixed(2)}
            </span>
          </div>
          <Button className="w-full" onClick={() => navigate("/checkout")}>
            Proceed to Checkout
          </Button>
        </div>
      </div>
    </PageWrapper>
  );
};

export default Cart;
