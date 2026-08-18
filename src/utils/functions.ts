import {
  collection,
  addDoc,
  doc,
  setDoc,
  getDocs,
  getDoc,
  where,
  orderBy,
  limit,
  query,
  onSnapshot,
  type Unsubscribe,
} from "firebase/firestore";
import { db } from "../service/firebaseConfig";
import {
  User,
  Menu,
  CreateMenu,
  Carts,
  CustomerOrder,
  Order,
} from "../types/types";

export function shorten(text: string) {
  return text.length > 20 ? text.slice(0, 25) + "..." : text;
}

// create functions involving database
export const getUser = async (email: string): Promise<User | null> => {
  try {
    const usersQuery = query(
      collection(db, "users"),
      where("email", "==", email),
    );

    const snapshot = await getDocs(usersQuery);

    if (snapshot.empty) {
      return null;
    }

    const userDoc = snapshot.docs[0];

    return {
      id: userDoc.id,
      ...userDoc.data(),
    } as User;
  } catch (error) {
    console.error("Error getting user: ", error);
    throw error;
  }
};

export const createUser = async (
  name: string,
  role: User["role"],
  email: string,
): Promise<User> => {
  try {
    const docRef = doc(collection(db, "users"));

    const user: User = {
      id: docRef.id,
      name,
      email,
      role,
    };

    await setDoc(docRef, user);

    return user;
  } catch (error) {
    console.error("error creating user: ", error);
    throw error;
  }
};

export const addMenu = async (data: CreateMenu) => {
  try {
    const ref = collection(db, "menu");

    await addDoc(ref, data);
  } catch (error) {
    console.error("Error adding menu: ", error);
    throw error;
  }
};

export const getMenu = (
  onMenusChange: (menus: Menu[]) => void,
): Unsubscribe => {
  try {
    const menusRef = collection(db, "menus");

    const unsubscribe = onSnapshot(menusRef, (snapshot) => {
      const menus: Menu[] = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Menu[];

      onMenusChange(menus);
    });

    return unsubscribe;
  } catch (error) {
    console.log("Error getting menu");
    throw error;
  }
};

export const gettingCart = (
  uid: string,
  onCartChange: (cart: Carts[]) => void,
): Unsubscribe => {
  try {
    const cartRef = collection(db, "users", uid, "cart");

    const unsubscribe = onSnapshot(cartRef, (snapshot) => {
      const cart: Carts[] = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Carts[];

      onCartChange(cart);
    });

    return unsubscribe;
  } catch (error) {
    console.log("Error getting menu");
    throw error;
  }
};

export const updateQuantity = async (
  uid: string,
  id: string,
  quantity: number,
) => {
  try {
    const ref = doc(collection(db, "users", uid, "cart", id));

    if (quantity <= 0) {
      // delete doc
    }

    // update doc
  } catch (error) {
    console.error("Error updating cart quantity: ", error);
    throw error;
  }
};

export const removeCart = async () => {};

export const getUserOrders = async (uid: string): Promise<CustomerOrder[]> => {
  try {
    const ref = query(
      collection(db, "users", uid, "orders", uid),
      where("userId", "==", uid),
      orderBy("createdAt", "asc"),
    );

    const result = await getDocs(ref);

    if (!result) {
      return [];
    }

    return result.docs.map((item) => ({
      id: item.id,
      ...item.data(),
    })) as CustomerOrder[];
  } catch (error) {
    console.error("Error getting orders: ", error);
    throw error;
  }
};

export const getRestaurantOrders = async (uid: string): Promise<Order[]> => {
  try {
    const ref = query(
      collection(db, "orders"),
      where("restaurantId", "==", uid),
      orderBy("createdAt", "asc"),
    );

    const result = await getDocs(ref);

    if (!result) {
      return [];
    }

    return result.docs.map((item) => ({
      id: item.id,
      ...item.data(),
    })) as Order[];
  } catch (error) {
    console.error("Error getting orders: ", error);
    throw error;
  }
};

export const addUserOrders = async (data: CustomerOrder) => {};

export const addRestaurantOrders = async (data: Order) => {};

//--------------- For you students----------------------
const addingUser = async (name: string, role: string, email: string) => {
  try {
    const docRef = collection(db, "users");

    await addDoc(docRef, {
      name: name,
      email: email,
      role: role,
    });
  } catch (error) {
    console.error("Error adding user: ", error);
  }
};

const getUsers = async () => {
  try {
    const docRef = collection(db, "users");

    const snapshot = await getDocs(docRef);

    return snapshot.docs.map((item) => ({
      id: item.id,
      ...item.data(),
    }));
  } catch (error) {
    console.error("Error getting users: ", error);
  }
};

const getSpecificMenu = async (name: string) => {
  try {
    const q = query(
      collection(db, "menu"),
      where("name", "==", name),
      orderBy("name", "asc"),
      limit(5),
    );

    const result = await getDocs(q);

    return result.docs.map((item) => ({
      id: item.id,
      ...item.data(),
    }));
  } catch (error) {
    console.error("Error getting specific menu: ", error);
  }
};
