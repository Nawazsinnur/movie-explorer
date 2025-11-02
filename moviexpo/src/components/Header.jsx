import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-blue-600 text-white flex justify-between items-center px-6 py-3 shadow-md">
      <h1 className="text-2xl font-bold">🎬 Movie Explorer</h1>
      <nav className="flex gap-4">
        <Link to="/" className="hover:underline">Home</Link>
        <Link to="/favorites" className="hover:underline">Favorites</Link>
      </nav>
    </header>
  );
}
