// cart, addToCart(), removeFromCart(), increaseQuantity(), decreaseQuantity()
import {
  useState,
  createContext,
  ReactNode,
  useEffect,
  useContext,
} from "react";
import { Carts } from "../types/types";

interface CartType {
  cart: Carts[];
  loading: boolean;
  addToCart: () => void;
  removeFromCart: () => void;
  increaseQuantity: () => void;
  decreaseQuantity: () => void;
}

interface CartProviderType {
  children: ReactNode;
}

// creating context
const CartContext = createContext<CartType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("Context is undefined");
  }

  return context;
};

// creating component
export function CartProvider({ children }: CartProviderType) {
  const [cart, setCart] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const addToCart = async () => {};

  const removeFromCart = async () => {};

  const increaseQuantity = async () => {};

  const decreaseQuantity = async () => {};

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
