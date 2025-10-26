import { useContext } from "react";
import { CartContext } from "../context/CartContext";
//importacion de json
import productsData from "../data/products.json";

const superProducts = productsData.super;




const products = superProducts.map((item, i) => ({
  id: i + 1,
  name: item.name,
  price: item.price,
  img: item.img,
}));

export default function SuperSection() {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        <div
          key={product.id}
          className="flex bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg transition p-3 items-center"
        >
          {/* Imagen a la izquierda */}
          <img
            src={product.img}
            alt={product.name}
            className="w-24 h-24 object-cover rounded-md"
          />

          {/* Contenido a la derecha */}
          <div className="ml-4 flex flex-col justify-between">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              {product.name}
            </h3>
            <p className="text-gray-700 dark:text-gray-300 mt-1">${product.price}</p>
            <button
              onClick={() => addToCart(product)}
              className="mt-2 bg-blue-600 hover:bg-blue-700 dark:bg-orange-500 dark:hover:bg-orange-600 text-white px-3 py-1 rounded-md transition"
            >
              Agregar 
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}



