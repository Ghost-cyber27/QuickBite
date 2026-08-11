// user, login(), signup(), signout(), forgotPassword
import {
  useState,
  createContext,
  ReactNode,
  useEffect,
  useContext,
} from "react";

interface AuthType {
  user: any[];
  loading: boolean;
  login: () => void;
  signupUser: () => void;
  signupRestuarant: () => void;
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
  const [user, setUser] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const login = async () => {};

  const signupUser = async () => {};

  const signupRestuarant = async () => {};

  const forgotPassword = async () => {};

  const signout = () => {};

  return (
    <AuthContext.Provider
      value={{
        user,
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
