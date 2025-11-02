import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function Details() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const API_KEY = "518e230d";

  useEffect(() => {
    axios
      .get(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`)
      .then((res) => setMovie(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!movie) return <p className="text-center mt-6 text-gray-400">Loading...</p>;

  return (
    <div className="details-page">
      <h1 className="text-center text-3xl font-bold mb-4">{movie.Title}</h1>
      <div className="flex flex-col md:flex-row gap-6 p-6 items-center justify-center">
        <img
          src={movie.Poster !== "N/A" ? movie.Poster : "/no-image.png"}
          alt={movie.Title}
          className="w-60 rounded-lg shadow-lg"
        />
        <div className="max-w-md text-gray-200">
          <p><strong>🎭 Genre:</strong> {movie.Genre}</p>
          <p><strong>⭐ Rating:</strong> {movie.imdbRating}</p>
          <p><strong>🕒 Released:</strong> {movie.Released}</p>
          <p><strong>🧑‍🎤 Actors:</strong> {movie.Actors}</p>
          <p className="mt-3"><strong>📝 Plot:</strong> {movie.Plot}</p>
        </div>
      </div>
    </div>
  );
}
