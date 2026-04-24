import { AppRoutes } from "@/routes/AppRoutes";
import { CartProvider } from "./context/CartContext"; // Adicione esta linha

function App() {
  return (
    <CartProvider> {/* Adicione esta tag abraçando as rotas */}
      <AppRoutes />
    </CartProvider>
  );
}

export default App;