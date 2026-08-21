// cart, addToCart(), removeFromCart(), increaseQuantity(), decreaseQuantity()
import {
  useState,
  createContext,
  ReactNode,
  useEffect,
  useContext,
  useMemo, // update
} from "react";
import { Carts, Menu } from "../types/types"; // update
import { gettingCart } from "../utils/functions"; // update
import { useAuth } from "./AuthContext"; // update
import {
  setDoc,
  updateDoc,
  doc,
  collection,
  deleteDoc,
} from "firebase/firestore"; // update
import { db } from "./firebaseConfig"; // update

interface CartType {
  cart: Carts[];
  loading: boolean;
  addToCart: (menu: Menu) => void;
  totalPrice: number;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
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
  const [cart, setCart] = useState<Carts[]>([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    if (!user) {
      setCart([]);
      return;
    }
    const unsubscribe = gettingCart(user.uid, (item) => {
      setLoading(true);
      setCart(item);
      setLoading(false);
    });

    return unsubscribe;
  }, [user]); // update

  const totalPrice = useMemo(() => {
    return cart.reduce((sum, item) => {
      return sum + (item.price || 0) * (item.quantity || 0);
    }, 0);
  }, [cart]); // update

  const addToCart = async (menu: Menu) => {
    if (!user) {
      return;
    }
    console.log("Adding to cart:", menu);
    console.log("cart id:", menu.restaurantId);
    console.log("User ID:", user.uid);

    try {
      if (!user.uid || !menu.id) {
        console.error("Missing User UID or Product ID");
        return;
      }

      const itemRef = doc(db, "users", user.uid, "cart", menu.id);

      const existingItem = cart.find((item: Carts) => item.id === menu.id);

      if (existingItem) {
        await updateDoc(itemRef, {
          quantity: existingItem.quantity + 1,
        });
      } else {
        await setDoc(itemRef, {
          id: menu.id,
          name: menu.name,
          price: menu.price,
          description: menu.description,
          image: menu.image,
          restaurantId: menu.restaurantId,
          restaurantName: menu.restaurantName,
          quantity: 1,
        });
      }
      alert("Successfully added to cart");
      console.log("cart id:", cart[0].restaurantId);
    } catch (error) {
      console.error("Error adding to cart: ", error);
      alert("Item did not add in your cart");
      throw error;
    }
  }; // update

  const removeFromCart = async (id: string) => {
    console.log("Deleting now...");
    if (!user) {
      return;
    }
    try {
      if (user?.uid) {
        const ref = doc(db, "users", user?.uid, "cart", id);
        console.log(`Deleting ${id}...`);

        await deleteDoc(ref);
        alert("Cart Deleted");
      }
    } catch (error) {
      console.error("Error deleting cart");
    }
  };

  const updateQuantity = async (
    id: string,
    quantity: number,
  ): Promise<void> => {
    if (!user) {
      return;
    }

    try {
      const itemRef = doc(db, "users", user.uid, "cart", id);

      if (quantity <= 0) {
        await deleteDoc(itemRef);
        return;
      }

      await updateDoc(itemRef, {
        quantity,
      });
    } catch (error) {
      console.error("Error updating cart quantity:", error);
      throw error;
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        totalPrice,
        addToCart,
        removeFromCart,
        updateQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
