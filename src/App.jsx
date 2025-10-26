import { useState, useEffect, useContext } from "react";
import Header from "./components/Header";
import SuperSection from "./pages/SuperSection";
import ComidasSection from "./pages/ComidasSection";
import HeladeriaSection from "./pages/HeladeriaSection";
import FloatingCart from "./components/FlotingCart";
import { CartContext } from "./context/CartContext";
import { ThemeContext } from "./context/ThemeContext"; // 👈 para tomar darkMode del contexto

export default function App() {
  const [activeSection, setActiveSection] = useState("Super");
  const [cartVisible, setCartVisible] = useState(false);

  const { darkMode } = useContext(ThemeContext);
  const { cart } = useContext(CartContext);

  // Mostrar el carrito automáticamente cuando se agrega algo
  useEffect(() => {
    if (cart.length > 0) setCartVisible(true);
  }, [cart]);

  // Función para abrir/cerrar carrito
  const toggleCart = () => setCartVisible(prev => !prev);

  // Renderiza la sección activa
  const renderSection = () => {
    switch (activeSection) {
      case "Super":
        return <SuperSection />;
      case "Comidas":
        return <ComidasSection />;
      case "Heladeria":
        return <HeladeriaSection />;
      default:
        return null;
    }
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${
        darkMode
          ? "bg-gray-900 text-white"
          : "bg-[url('/image/fondo-claro.jpg')] bg-cover bg-center text-gray-900"
      }`}
    >
      <Header darkMode={darkMode} setActiveSection={setActiveSection} />

      <main className="pt-20">{renderSection()}</main>

      {/* Carrito flotante */}
      <FloatingCart visible={cartVisible} toggleCart={toggleCart} />
    </div>
  );
}








