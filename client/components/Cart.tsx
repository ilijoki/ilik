import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { X, ShoppingCart, Trash2 } from "lucide-react";

export default function Cart() {
  const { cartItem, removeFromCart, isCartOpen, setIsCartOpen } = useCart();
  const navigate = useNavigate();

  // Prevent body scroll when cart is open
  useEffect(() => {
    if (isCartOpen) {
      try {
        const originalStyle = window.getComputedStyle(document.body).overflow;
        document.body.style.overflow = "hidden";
        return () => {
          try {
            document.body.style.overflow = originalStyle;
          } catch (error) {
            console.warn("Error restoring body overflow:", error);
          }
        };
      } catch (error) {
        console.warn("Error setting body overflow:", error);
      }
    }
  }, [isCartOpen]);

  if (!isCartOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Cart Panel */}
      <div className="fixed top-0 right-0 h-full w-96 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-koffee-dark-blue" />
            <h2 className="text-xl font-bold text-koffee-dark-blue">
              Your Cart
            </h2>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-2 hover:bg-koffee-gray rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-koffee-text-gray" />
          </button>
        </div>

        {/* Cart Content */}
        <div className="flex-1 p-6">
          {cartItem ? (
            <div className="space-y-6">
              {/* Cart Item */}
              <div className="bg-koffee-gray rounded-2xl p-4">
                <div className="flex gap-4">
                  <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                    <img
                      src={cartItem.product.image}
                      alt={cartItem.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-koffee-dark-blue mb-1">
                      {cartItem.product.name}
                    </h3>
                    <p className="text-sm text-koffee-text-gray mb-2">
                      {cartItem.product.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-koffee-green bg-koffee-green/20 px-3 py-1 rounded-full">
                        Free Sample • 250g
                      </span>
                      <button
                        onClick={removeFromCart}
                        className="p-2 hover:bg-red-100 rounded-full transition-colors group"
                      >
                        <Trash2 className="w-4 h-4 text-red-500 group-hover:text-red-600" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tasting Notes */}
              <div className="bg-white border rounded-xl p-4">
                <h4 className="font-semibold text-koffee-dark-blue mb-3">
                  Tasting Notes
                </h4>
                <div className="flex flex-wrap gap-2">
                  {cartItem.product.tastingNotes
                    .slice(0, 3)
                    .map((note, index) => (
                      <span
                        key={index}
                        className="text-xs bg-koffee-green/20 text-koffee-dark-blue px-2 py-1 rounded-full"
                      >
                        {note}
                      </span>
                    ))}
                </div>
              </div>

              {/* Total */}
              <div className="bg-koffee-dark-blue rounded-2xl p-4 text-white">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg">Total</span>
                  <span className="text-2xl font-bold text-koffee-green">
                    FREE
                  </span>
                </div>
                <Button
                  onClick={() => {
                    setIsCartOpen(false);
                    navigate("/checkout");
                  }}
                  className="w-full bg-koffee-green text-koffee-dark-blue hover:bg-koffee-green/90 font-semibold"
                  size="lg"
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Request Free Sample
                </Button>
              </div>

              {/* Cart Limit Notice */}
              <div className="bg-koffee-orange/10 border border-koffee-orange/20 rounded-xl p-4">
                <p className="text-sm text-koffee-orange font-medium">
                  Free Sample Limit: 1 item maximum
                </p>
                <p className="text-xs text-koffee-text-gray mt-1">
                  You already have 1 free product. Adding a new item will
                  replace the current one.
                </p>
              </div>
            </div>
          ) : (
            /* Empty Cart */
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-koffee-gray rounded-full flex items-center justify-center mx-auto mb-4">
                <ShoppingCart className="w-12 h-12 text-koffee-text-gray" />
              </div>
              <h3 className="text-xl font-semibold text-koffee-dark-blue mb-2">
                Your cart is empty
              </h3>
              <p className="text-koffee-text-gray mb-6">
                Add some delicious coffee to get started!
              </p>
              <Button
                onClick={() => setIsCartOpen(false)}
                className="bg-koffee-purple text-white hover:bg-koffee-purple/90"
              >
                Continue Shopping
              </Button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
