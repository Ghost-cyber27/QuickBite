import { RootNavigation } from "./src/navigation/rootnavigator";
import { AuthProvider } from "./src/service/AuthContext";
import { CartProvider } from "./src/service/CartContext";

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <RootNavigation />
      </CartProvider>
    </AuthProvider>
  );
}
