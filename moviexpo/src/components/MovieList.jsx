import React from "react";
import MovieCard from "./MovieCard";

export default function MovieList({ movies }) {
  const uniqueMovies = Array.from(
    new Map(movies.map((m) => [m.imdbID, m])).values()
  );

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 p-6">
      {uniqueMovies.map((movie) => (
        <MovieCard key={movie.imdbID} movie={movie} />
      ))}
    </div>
  );
}
