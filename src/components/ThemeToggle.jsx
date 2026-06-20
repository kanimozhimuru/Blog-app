import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function ThemeToggle() {
  const { darkMode, setDarkMode } =
    useContext(ThemeContext);

  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="
        bg-white
        dark:bg-gray-700
        dark:text-white
        text-black
        px-4
        py-2
        rounded-lg
        shadow
      "
    >
      {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
    </button>
  );
}