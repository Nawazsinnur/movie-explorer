import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";
import MovieCard from "../components/MovieCard";

export default function Favorites() {
  const { favorites } = useContext(AppContext);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">❤️ Your Favorite Movies</h2>
      {favorites.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {favorites.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      ) : (
        <p className="text-gray-500">No favorites yet. Add some movies ❤️</p>
      )}
    </div>
  );
}
