import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function FloatingCart({ visible, toggleCart }) {
  const {
    cart,
    removeFromCart,
    clearCart,
    totalItems,
    totalPrice,
    updateQuantity,
  } = useContext(CartContext);

  return (
    <>
      {/* Botón flotante del carrito */}
      <div className="fixed bottom-16 right-6 z-50 flex flex-col items-end gap-2">
        <button
          onClick={toggleCart}
          className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg relative transition-transform duration-300 hover:scale-105"
        >
          🛒
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-xs font-bold px-1.5 py-0.5 rounded-full">
              {totalItems}
            </span>
          )}
        </button>

        {/* Panel del carrito */}
        {visible && (
          <div className="bg-white dark:bg-gray-900 w-80 rounded-lg shadow-xl p-4 overflow-y-auto max-h-96 mt-2 transition-all duration-300">
            <h2 className="text-lg font-semibold mb-3 text-gray-800 dark:text-white">
              Tu carrito
            </h2>

            {cart.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                No hay productos en el carrito.
              </p>
            ) : (
              <ul className="space-y-2">
                {cart.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between bg-gray-100 dark:bg-gray-800 p-2 rounded-lg"
                  >
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {item.name}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        ${item.price} x {item.quantity} = $
                        {(item.price * item.quantity).toFixed(2)}
                      </p>

                      {/* Controles de cantidad */}
                      <div className="flex items-center gap-2 mt-1">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          disabled={item.quantity <= 1}
                          className={`px-2 rounded ${
                            item.quantity <= 1
                              ? "bg-gray-300 dark:bg-gray-700 opacity-50 cursor-not-allowed"
                              : "bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 dark:hover:bg-gray-600"
                          }`}
                        >
                          -
                        </button>
                        <span className="min-w-[20px] text-center text-sm font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="bg-gray-300 dark:bg-gray-700 px-2 rounded hover:bg-gray-400 dark:hover:bg-gray-600"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Botón eliminar */}
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 hover:text-red-700 transition text-lg font-bold ml-2"
                      title="Eliminar producto"
                    >
                      ×
                    </button>
                  </li>
                ))}
              </ul>
            )}

            {/* Total y limpiar */}
            {cart.length > 0 && (
              <div className="mt-3 flex justify-between items-center border-t border-gray-300 dark:border-gray-700 pt-3">
                <p className="text-lg font-semibold text-gray-800 dark:text-white">
                  Total: ${totalPrice.toFixed(2)}
                </p>
                <button
                  onClick={clearCart}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded transition text-sm"
                >
                  Vaciar
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}





