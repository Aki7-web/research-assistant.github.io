import { useTheme } from "../context/ThemeContext";

export default function ThemeToggle() {
  const { toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="px-3 py-1 rounded border"
    >
      🌙 / ☀️
    </button>
  );
}
