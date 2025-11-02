import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    async function fetchMovie() {
      const res = await fetch(`https://www.omdbapi.com/?apikey=518e230d&i=${id}&plot=full`);
      const data = await res.json();
      setMovie(data);
    }
    fetchMovie();
  }, [id]);

  if (!movie) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="p-6 flex flex-col md:flex-row gap-6 justify-center items-center">
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "/no-image.png"}
        alt={movie.Title}
        className="w-64 h-auto rounded shadow-lg"
      />
      <div className="max-w-md">
        <h1 className="text-3xl font-bold mb-2">{movie.Title}</h1>
        <p><b>🎭 Genre:</b> {movie.Genre}</p>
        <p><b>🧑‍🎤 Actors:</b> {movie.Actors}</p>
        <p><b>🎬 Director:</b> {movie.Director}</p>
        <p><b>🕒 Released:</b> {movie.Released}</p>
        <p><b>⭐ Rating:</b> {movie.imdbRating}</p>
        <p className="mt-3 text-gray-700"><b>📝 Plot:</b> {movie.Plot}</p>
      </div>
    </div>
  );
}
