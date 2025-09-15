import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { Product } from "@shared/products";
import { toast } from "@/hooks/use-toast";

interface CartItem {
  product: Product;
  quantity: number;
}

interface CartContextType {
  cartItem: CartItem | null;
  addToCart: (product: Product) => void;
  removeFromCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  cartCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItem, setCartItem] = useState<CartItem | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("koffee-cart");
    if (savedCart) {
      try {
        const parsed = JSON.parse(savedCart);
        setCartItem(parsed);
      } catch (error) {
        console.error("Error loading cart from localStorage:", error);
        localStorage.removeItem("koffee-cart");
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (cartItem) {
      localStorage.setItem("koffee-cart", JSON.stringify(cartItem));
    } else {
      localStorage.removeItem("koffee-cart");
    }
  }, [cartItem]);

  const addToCart = (product: Product) => {
    try {
      // If there's already an item and it's different, show replacement warning
      if (cartItem && cartItem.product.id !== product.id) {
        toast({
          title: "Item Replaced",
          description: `You already have 1 free product. ${cartItem.product.name} was replaced with ${product.name}`,
          duration: 4000,
        });
      } else if (cartItem && cartItem.product.id === product.id) {
        toast({
          title: "Already Added",
          description: `${product.name} is already in your cart`,
          duration: 2000,
        });
        return; // Don't add duplicate
      } else if (!cartItem) {
        toast({
          title: "Free Sample Added",
          description: `${product.name} added to your cart`,
          duration: 2000,
        });
      }

      // Since limit is 1, replace any existing item
      setCartItem({
        product,
        quantity: 1,
      });
    } catch (error) {
      console.error("Error adding to cart:", error);
      // Fallback: still add to cart but without toast
      setCartItem({
        product,
        quantity: 1,
      });
    }
  };

  const removeFromCart = () => {
    setCartItem(null);
  };

  const cartCount = cartItem ? 1 : 0;

  return (
    <CartContext.Provider
      value={{
        cartItem,
        addToCart,
        removeFromCart,
        isCartOpen,
        setIsCartOpen,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
