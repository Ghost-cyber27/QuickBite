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
  updateDoc,
  deleteDoc,
} from "firebase/firestore";
import { db } from "../service/firebaseConfig";
import {
  User,
  Menu,
  CreateMenu,
  Carts,
  CustomerOrder,
  CreateCustomerOrder,
  CreateOrder,
  Order,
} from "../types/types";
import * as ImagePicker from "expo-image-picker";
// install npx expo install expo-file-system
import { File } from "expo-file-system";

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
  id: string,
  name: string,
  role: User["role"],
  email: string,
): Promise<User> => {
  try {
    const docRef = doc(db, "users", id);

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
    alert("Successfully added menu");
  } catch (error) {
    console.error("Error adding menu: ", error);
    throw error;
  }
};

export const getMenu = (
  onMenusChange: (menus: Menu[]) => void,
): Unsubscribe => {
  console.log("getting menu...");
  try {
    const menusRef = collection(db, "menu");

    const unsubscribe = onSnapshot(menusRef, (snapshot) => {
      const menus: Menu[] = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Menu[];

      console.log(menus);

      onMenusChange(menus);
    });

    return unsubscribe;
  } catch (error) {
    console.log("Error getting menu");
    throw error;
  }
};

export const getSpecificMenu = async (id: string): Promise<Menu[]> => {
  console.log("getting specific menu...");
  try {
    const q = query(collection(db, "menu"), where("restaurantId", "==", id));

    const result = await getDocs(q);

    if (result.empty) {
      return [];
    }
    console.log(result.docs);

    return result.docs.map((item) => ({
      id: item.id,
      ...item.data(),
    })) as Menu[];
  } catch (error) {
    console.error("Error getting specific menu: ", error);
    throw error;
  }
};

export const deleteMenu = async (id: string) => {
  try {
    const ref = doc(db, "menu", id); //

    await deleteDoc(ref);

    alert("Menu Deleted...");
  } catch (error) {
    console.error("Error deleting menu: ", error);
    throw error;
  }
}; //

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

// export const updateQuantity = async (
//   uid: string,
//   id: string,
//   quantity: number,
// ) => {
//   try {
//     const ref = doc(collection(db, "users", uid, "cart", id));

//     if (quantity <= 0) {
//       // delete doc
//       await deleteDoc(ref);
//       return;
//     }

//     // update doc
//     await updateDoc(ref, {
//       quantity,
//     });
//   } catch (error) {
//     console.error("Error updating cart quantity: ", error);
//     throw error;
//   }
// };

export const removeCart = async (uid: string) => {
  try {
    const cartRef = collection(db, "users", uid, "cart");
    const snapshot = await getDocs(cartRef);

    await Promise.all(snapshot.docs.map((item) => deleteDoc(item.ref)));
  } catch (error) {
    console.error("Error removing cart:", error);
    throw error;
  }
};

export const getUserOrders = async (uid: string): Promise<Order[]> => {
  try {
    const ref = query(collection(db, "orders"), where("userId", "==", uid)); //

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
}; //

export const getRestaurantOrders = async (uid: string): Promise<Order[]> => {
  console.log("loading");
  try {
    const ref = query(
      collection(db, "orders"),
      where("restaurantId", "==", uid),
    );

    const result = await getDocs(ref);

    if (!result) {
      console.log("no orders");
      return [];
    }
    console.log("order uploading...");

    return result.docs.map((item) => ({
      id: item.id,
      ...item.data(),
    })) as Order[];
  } catch (error) {
    console.error("Error getting orders: ", error);
    throw error;
  }
};

export const addOrders = async (data: CreateOrder) => {
  try {
    const ref = collection(db, "orders");

    const docRef = await addDoc(ref, {
      ...data,
      createdAt: new Date(),
    });

    return {
      id: docRef.id,
      ...data,
    };
  } catch (error) {
    console.error("Error adding restaurant order:", error);
    throw error;
  }
};

export const updateRestaurantOrder = async (id: string, status: string) => {
  try {
    const ref = doc(collection(db, "orders"));

    await updateDoc(ref, {
      status: status,
    });

    alert("Successfully updated order");
  } catch (error) {
    console.error("Error updating restaurant order: ", error);
    throw error;
  }
};

export const updateOrders = async (id: string, status: string) => {
  try {
    const q = doc(db, "orders", id);

    await updateDoc(q, {
      status,
    });

    alert("Successfully updated order");
  } catch (error) {
    console.error("Error updating restaurant order:", error);
    throw error;
  }
};

export const updateUserOrder = async (id: string, status: string) => {
  try {
    const q = query(collection(db, "orders"), where("userId", "==", id));

    const snapshot = await getDocs(q);

    if (snapshot.empty) {
      throw new Error("No order found for this user");
    }

    // Update the first matching order
    const orderDoc = snapshot.docs[0];

    await updateDoc(orderDoc.ref, {
      status,
    });

    alert("Successfully updated order");
  } catch (error) {
    console.error("Error updating restaurant order:", error);
    throw error;
  }
};

export const uploadImg = async (uri: string): Promise<string | undefined> => {
  try {
    console.log("current uri: ", uri);
    const file1 = new File(uri); //

    console.log("file:", file1);
    console.log("file exists:", file1.exists);
    console.log("file type:", file1.type);
    console.log("file size:", file1.size);

    const formData = new FormData();

    formData.append("file", file1); //
    formData.append("upload_preset", "quickbite_preset");

    const response = await fetch(
      "https://api.cloudinary.com/v1_1/duf7jmw1m/image/upload",
      {
        method: "POST",
        body: formData,
      },
    );

    const result = await response.json();

    console.log("Cloudinary response:", result);

    if (!response.ok) {
      console.log("Cloudinary upload failed:", result);
      return undefined;
    }

    return result.secure_url;
  } catch (error) {
    console.log("Upload error:", error);
    return undefined;
  }
}; //

export const pickImage = async (): Promise<string | null> => {
  try {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      return null;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      quality: 1,
      allowsEditing: true,
      aspect: [4, 3],
    });

    if (!result.canceled) {
      console.log(result.assets[0].uri);
      return result.assets[0].uri;
    }

    return null;
  } catch (error) {
    console.error("Error picking Image: ", error);
    throw error;
  }
};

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

// update and delete
const updateUser = async (id: string) => {
  try {
    const ref = doc(collection(db, "users", id));

    await updateDoc(ref, {
      email: "admin@gmail.com",
    });
    console.log("Data updated");
  } catch (error) {
    console.error("Error updating user: ", error);
    throw error;
  }
};

const deleteUser = async (id: string) => {
  try {
    const ref = doc(collection(db, "users", id));

    await deleteDoc(ref);
    console.log("User deleted...");
  } catch (error) {
    console.error("Error deleting user", error);
    throw error;
  }
};

const cameraLauncher = async (): Promise<string | null> => {
  try {
    // get permission
    const permission = await ImagePicker.requestCameraPermissionsAsync();

    if (!permission.granted) {
      return null;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      quality: 1,
      aspect: [4, 3],
    });

    if (!result.canceled) {
      return result.assets[0].uri;
    }

    return null;
  } catch (error) {
    console.error("Error taking a picture: ", error);
    throw error;
  }
};
