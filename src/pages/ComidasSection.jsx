import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import productsData from "../data/products.json";

const comidasProducts = productsData.comidas;

const products = comidasProducts.map((item, i) => ({
  id: i + 1,
  name: item.name,
  price: item.price,
  img: item.img,
}));

export default function ComidasSection() {
  const { addToCart } = useContext(CartContext);
  const [hoveredProduct, setHoveredProduct] = useState(null);

  return (
    <div className="flex flex-col md:flex-row w-full h-[80vh] p-8 gap-6">
      {/* Columna izquierda: lista de comidas */}
      <div className="flex-1 overflow-y-auto pr-4">
        {products.map((product) => (
          <div
            key={product.id}
            onMouseEnter={() => setHoveredProduct(product)}
            onMouseLeave={() => setHoveredProduct(null)}
            className="flex items-center justify-between bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-4 mb-3 cursor-pointer"
          >
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
                {product.name}
              </h3>
              <p className="text-green-600 dark:text-green-400 font-bold">
                
              </p>
            </div>
            <button
              onClick={() => addToCart(product)}
              className="bg-green-500 hover:bg-green-600 text-white px-3 py-1.5 rounded-md transition"
            >
              ➕ Agregar
            </button>
          </div>
        ))}
      </div>

      {/* Columna derecha: vista previa de la imagen */}
      <div className="hidden md:flex flex-1 items-center justify-center bg-gray-100 dark:bg-gray-900 rounded-xl shadow-inner transition-all duration-500">
        {hoveredProduct ? (
          <div className="flex flex-col items-center">
            <img
              src={hoveredProduct.img}
              
              className="w-120 h-80 object-cover rounded-2xl shadow-lg mb-4 transition-transform duration-500 hover:scale-105"
            />
            <div className="bg-white dark:bg-gray-800 px-4 py-2 rounded-lg shadow-md text-center">
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white">
                {hoveredProduct.name}
              </h3>
              <p className="text-green-600 dark:text-green-400 text-lg font-bold mt-1">
                ${hoveredProduct.price}
              </p>
            </div>
          </div>
        ) : (
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            🥗 Pasa el cursor sobre una comida para verla aquí
          </p>
        )}
      </div>
    </div>
  );
}
