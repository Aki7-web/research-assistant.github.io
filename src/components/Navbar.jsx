import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-4 border-b">
      <h1 className="font-bold text-xl">Research Assistant</h1>

      <div className="flex gap-4 items-center">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/settings">Settings</Link>
        <ThemeToggle />
      </div>
    </nav>
  );
}
