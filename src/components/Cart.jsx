import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, totalPrice } = useContext(CartContext);

  if (cart.length === 0) return <p className="p-4">El carrito está vacío.</p>;

  return (
    <div className="p-4">
      {cart.map((item) => (
        <div key={item.id} className="flex items-center justify-between mb-2">
          <span>{item.name}</span>
          <div className="flex items-center gap-2">
            <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
            <span>${item.price * item.quantity}</span>
            <button onClick={() => removeFromCart(item.id)} className="text-red-600">X</button>
          </div>
        </div>
      ))}
      <h3 className="mt-4 font-bold">Total: ${totalPrice}</h3>
    </div>
  );
}





