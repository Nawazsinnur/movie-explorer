import React, { useEffect, useState } from "react";
import axios from "axios";
import MovieList from "../components/MovieList";
import SearchBar from "../components/SearchBar";

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const API_KEY = "518e230d";

  const defaultMovies = ["Avengers", "Batman", "Harry Potter", "Inception", "Spider-Man"];

  useEffect(() => {
    const fetchDefaultMovies = async () => {
      try {
        let allMovies = [];
        for (const name of defaultMovies) {
          const res = await axios.get(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${name}`);
          if (res.data.Search) allMovies = [...allMovies, ...res.data.Search];
        }
        // ✅ Remove duplicates
        const unique = Array.from(new Map(allMovies.map((m) => [m.imdbID, m])).values());
        setMovies(unique);
      } catch (error) {
        console.error("Error fetching default movies:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDefaultMovies();
  }, []);

  const handleSearch = async (query) => {
    if (!query) return;
    setLoading(true);
    try {
      const res = await axios.get(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`);
      setMovies(res.data.Search || []);
    } catch (error) {
      console.error("Error searching movies:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home-page">
      <SearchBar onSearch={handleSearch} />

      {loading ? (
        <p className="text-center text-gray-400 mt-6">Loading movies...</p>
      ) : movies.length > 0 ? (
        <MovieList movies={movies} />
      ) : (
        <p className="text-center text-gray-500 mt-6 animate-pulse">
          🚫 No movies found. Try searching something else!
        </p>
      )}
    </div>
  );
}
