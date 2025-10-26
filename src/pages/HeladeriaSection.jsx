import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import productsData from "../data/products.json";

export default function HeladeriaSection() {
  const { addToCart } = useContext(CartContext);

  // Obtenemos todos los helados
  const helados = productsData.helados;

  // Divisiones sin tocar el JSON
  const sabores = helados.slice(0, 20); // 20 sabores
  const conos = [
    { id: 201, name: "Cono simple", price: 800, img: "/image/helados/cono_simple.webp" },
    { id: 202, name: "Cono doble", price: 1200, img: "/image/helados/cono_doble.jpg" },
    { id: 203, name: "Cono bañado", price: 1400, img: "/image/helados/cono_banado.jpg" },
    { id: 204, name: "Cono con chips", price: 1300, img: "/image/helados/cono_chips.jpg" },
    { id: 205, name: "Cono relleno", price: 1500, img: "/image/helados/cono_relleno.jpg" },
  ];
  const tachos = [
    { id: 301, name: "Tacho 1kg", price: 4500, img: "/image/helados/tacho_1kg.jpg" },
    { id: 302, name: "Tacho 2kg", price: 8500, img: "/image/helados/tacho_2kg.jpg" },
    { id: 303, name: "Tacho familiar", price: 12000, img: "/image/helados/tacho_familiar.webp" },
    { id: 304, name: "Tacho fiesta", price: 16000, img: "/image/helados/tacho_fiesta.jpg" },
  ];

  return (
    <div className="p-8 space-y-16">

      {/* SABORES */}
      <section>
        <h2 className="text-2xl font-bold mb-6 text-center text-pink-600 uppercase tracking-wide">
          Sabores
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-4">
          {sabores.map((product) => (
            <div
              key={product.id}
              className="relative rounded-lg overflow-hidden shadow-md group hover:shadow-lg transition-all duration-300"
            >
              <img
                src={product.img}
                alt={product.name}
                className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <h3 className="font-semibold text-sm">{product.name}</h3>
                <p className="text-xs">${product.price}</p>
                <button
                  onClick={() => addToCart(product)}
                  className="mt-2 bg-pink-500 hover:bg-pink-600 text-white text-xs px-2 py-1 rounded"
                >
                  Agregar
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONOS */}
      <section>
        <h2 className="text-2xl font-bold mb-6 text-center text-yellow-600 uppercase tracking-wide">
          Conos
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-5 gap-6">
          {conos.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              <img
                src={product.img}
                alt={product.name}
                className="w-full h-40 object-cover"
              />
              <div className="p-3 text-center">
                <h3 className="font-semibold">{product.name}</h3>
                <p className="text-gray-700">${product.price}</p>
                <button
                  onClick={() => addToCart(product)}
                  className="mt-2 bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
                >
                  Agregar
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TACHOS */}
      <section>
        <h2 className="text-2xl font-bold mb-6 text-center text-green-600 uppercase tracking-wide">
          Tachos o Baldes
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {tachos.map((product) => (
            <div
              key={product.id}
              className="relative bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              <img
                src={product.img}
                alt={product.name}
                className="w-full h-60 object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-60 text-white p-4 text-center">
                <h3 className="font-semibold text-lg">{product.name}</h3>
                <p className="text-sm">${product.price}</p>
                <button
                  onClick={() => addToCart(product)}
                  className="mt-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
                >
                  Agregar
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

