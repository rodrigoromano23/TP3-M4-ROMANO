
// src/components/ProductList.jsx
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const products = [
  { id: 1, name: "Carne", price: 500, img: "/image/carne.jpg" },
  { id: 2, name: "Pollo", price: 300, img: "/image/pollo.jpg" },
  { id: 3, name: "Lechuga", price: 50, img: "/image/lechuga.jpg" },
  // agregá más productos hasta llegar a 20
];

export default function ProductList() {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="grid grid-cols-4 gap-4 p-4">
      {products.map((p) => (
        <div key={p.id} className="border p-2 rounded-md shadow-md">
          <img src={p.img} alt={p.name} className="w-full h-32 object-cover rounded" />
          <h3 className="font-semibold mt-2">{p.name}</h3>
          <p>${p.price}</p>
          <button
            onClick={() => addToCart(p)}
            className="mt-2 w-full bg-blue-600 text-white py-1 rounded hover:bg-blue-700"
          >
            Agregar
          </button>
        </div>
      ))}
    </div>
  );
}




