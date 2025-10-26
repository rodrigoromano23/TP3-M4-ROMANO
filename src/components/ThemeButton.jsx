// src/components/ThemeButton.jsx
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function ThemeButton() {
  const { darkMode, setDarkMode } = useContext(ThemeContext);

  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="ml-4 bg-gray-300 dark:bg-gray-700 text-black dark:text-white px-3 py-2 rounded transition"
    >
      {darkMode ? "☀️ Claro" : "🌙 Oscuro"}
    </button>
  );
}





