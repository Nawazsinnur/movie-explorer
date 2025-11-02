import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

export default function MovieCard({ movie }) {
  const { favorites, addFavorite, removeFavorite } = useContext(AppContext);
  const isFav = favorites.some((m) => m.imdbID === movie.imdbID);
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden">
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "/placeholder.jpg"}
        alt={movie.Title}
        className="w-full h-80 object-cover"
      />
      <div className="p-4 text-center">
        <h3 className="font-semibold text-lg">{movie.Title}</h3>
        <p className="text-gray-500">{movie.Year}</p>
        <div className="flex justify-center gap-3 mt-3">
          <button
            onClick={() => navigate(`/details/${movie.imdbID}`)}
            className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
          >
            Details
          </button>
          <button
            onClick={() =>
              isFav ? removeFavorite(movie.imdbID) : addFavorite(movie)
            }
            className={`px-3 py-1 rounded text-white ${
              isFav ? "bg-red-500 hover:bg-red-600" : "bg-pink-500 hover:bg-pink-600"
            }`}
          >
            {isFav ? "💔 Remove" : "❤️ Favorite"}
          </button>
        </div>
      </div>
    </div>
  );
}
