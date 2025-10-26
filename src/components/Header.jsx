
// src/components/Header.jsx
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function Header({ setActiveSection }) {
  const { darkMode, setDarkMode } = useContext(ThemeContext);
  const sections = ["Super", "Comidas", "Heladeria"];

  return (
    <header className={`fixed top-0 left-0 w-full flex justify-between items-center p-4 shadow-md z-50
      ${darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"}
    `}>
      {/* Logo */}
      <div className="flex items-center gap-3">
        <img src="/image/comprasjpg.png" alt="Logo Mr Compras" className="h-15 w-auto" />
      </div>

      {/* Secciones y botón modo */}
      <nav className="flex items-center gap-6">
        {sections.map((section) => (
          <button
            key={section}
            onMouseEnter={() => setActiveSection(section)}
            className={`hover:underline transition-colors ${darkMode ? "hover:text-yellow-400" : "hover:text-blue-600"}`}
          >
            {section}
          </button>
        ))}

        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`ml-4 px-3 py-1 rounded-md font-semibold
            ${darkMode ? "bg-yellow-400 hover:bg-yellow-500 text-black" : "bg-gray-800 hover:bg-gray-900 text-white"}
          `}
        >
          {darkMode ? "Light" : "Dark"}
        </button>
      </nav>
    </header>
  );
}

