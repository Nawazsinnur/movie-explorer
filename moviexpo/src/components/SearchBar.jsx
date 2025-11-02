import React, { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit} className="flex justify-center mt-5">
      <input
        type="text"
        placeholder="Search movies..."
        className="border border-gray-400 p-2 rounded-l-lg w-1/2 focus:outline-none"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button
        type="submit"
        className="bg-blue-500 hover:bg-blue-600 text-white px-4 rounded-r-lg transition"
      >
        Search
      </button>
    </form>
  );
}
