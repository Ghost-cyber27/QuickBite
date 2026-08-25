// user, login(), signup(), signout(), forgotPassword
import {
  useState,
  createContext,
  ReactNode,
  useEffect,
  useContext,
} from "react";
import {
  User,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  updateProfile,
  onAuthStateChanged,
  updateEmail,
  updatePassword,
} from "firebase/auth";
import { auth } from "./firebaseConfig";
import { createUser, getUser } from "../utils/functions";

interface AuthType {
  user: User | null;
  role: string;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signupUser: (
    fullname: string,
    email: string,
    password: string,
  ) => Promise<void>;
  signupRestuarant: (
    restuarantName: string,
    email: string,
    password: string,
  ) => Promise<void>;
  forgotPassword: () => void;
  signout: () => void;
}

interface AuthProviderType {
  children: ReactNode;
}

// creating context
const AuthContext = createContext<AuthType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("Context is undefined");
  }

  return context;
};

// creating component
export function AuthProvider({ children }: AuthProviderType) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState<string>("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      try {
        // add role
        const userRole = await getUser(firebaseUser?.email ?? "");
        setRole(userRole?.role ?? "");
        setUser(firebaseUser);
      } catch (error) {
        console.error("Error in auth state change:", error);
      }
    });

    return unsubscribe;
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      const result = await signInWithEmailAndPassword(auth, email, password);

      const userRole = await getUser(email);

      if (!userRole) {
        console.log("User not found");
        return;
      }

      setRole(userRole.role);
      setUser(result.user);
      console.log(result.user);
      setLoading(false);
    } catch (error) {
      console.error("Error logging: ", error);
      alert(error);
      setLoading(false);
    }
  };

  const signupUser = async (
    fullname: string,
    email: string,
    password: string,
  ) => {
    setLoading(true);
    try {
      const result = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );

      if (!result) {
        console.log("User not created");
      }
      await updateProfile(result.user, {
        displayName: fullname,
      });

      await createUser(result.user.uid, fullname, "user", email);

      setRole("user");
      setUser(result.user);
      console.log(result.user);
      setLoading(false);
    } catch (error) {
      console.error("Error in sign up: ", error);
      alert(error);
      setLoading(false);
    }
  };

  const signupRestuarant = async (
    restuarantName: string,
    email: string,
    password: string,
  ) => {
    setLoading(true);
    try {
      const result = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );

      if (!result) {
        console.log("Restuarant not created");
      }

      await updateProfile(result.user, {
        displayName: restuarantName,
      });

      await createUser(result.user.uid, restuarantName, "restaurant", email);

      setRole("restaurant");
      setUser(result.user);
      setLoading(false);
    } catch (error) {
      console.error("Error in sign up: ", error);
      alert(error);
      setLoading(false);
    }
  };

  const forgotPassword = async () => {};

  const updatingEmail = async () => {
    try {
      if (user) {
        await updateEmail(user, "admin@gmail.com");
      }
    } catch (error) {
      console.error("Error updating email");
    }
  };

  const updatingPassword = async () => {
    try {
      if (user) {
        await updatePassword(user, "Admin123");
      }
    } catch (error) {
      console.error("Error updating password");
    }
  };

  const signout = () => {
    signOut(auth);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        loading,
        login,
        signupUser,
        signupRestuarant,
        forgotPassword,
        signout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
