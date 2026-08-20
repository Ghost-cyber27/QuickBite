import { RootNavigation } from "./src/navigation/rootnavigator";
import { AuthProvider } from "./src/service/AuthContext";
import { CartProvider } from "./src/service/CartContext";
import { PaystackProvider } from "react-native-paystack-webview";

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <PaystackProvider publicKey="pk_test_1e530f3d3f6097cb4a1061cdce96e10a5d49f2fd">
          <RootNavigation />
        </PaystackProvider>
      </CartProvider>
    </AuthProvider>
  );
}
