import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [randomMovie, setRandomMovie] = useState(null);
  const [watchlist, setWatchList] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("horrorWatchlist");
    if (saved) {
      setWatchList(JSON.parse(saved));
    }
  }, []);

  //runction that triggers when fetching movies
  const searchMovies = async () => {
    setLoading(true);
    const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

    // If user typed something, search all movies then filter horror
    // If empty, show popular horror
    const url = query
      ? `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${query}`
      : `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=27&sort_by=popularity.desc`;

    try {
      const response = await axios.get(url);

      // If searching, filter only horror movies
      const results = query
        ? response.data.results.filter((m) => m.genre_ids?.includes(27))
        : response.data.results;

      setMovies(results.slice(0, 20));
      console.log(results);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  //second function for random movie
  const getRandomHorror = async () => {
    setLoading(true);
    const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
    const randomPage = Math.floor(Math.random() * 10) + 1;
    const url = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=27&page=${randomPage}`;
    try {
      const response = await axios.get(url);
      const randomIndex = Math.floor(
        Math.random() * response.data.results.length,
      );
      setRandomMovie(response.data.results[randomIndex]);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  //functions for local storage (watchlist)
  const addToWatchlist = (movie) => {
    const newWatchlist = [...watchlist, movie];
    setWatchList(newWatchlist);
    localStorage.setItem("horrorWatchlist", JSON.stringify(newWatchlist));
  };
  const removeFromWatchlist = (movieId) => {
    const newWatchlist = watchlist.filter((m) => m.id !== movieId);
    setWatchList(newWatchlist);
    localStorage.setItem("horrorWatchlist", JSON.stringify(newWatchlist));
  };

  const isInWatchlist = (movieId) => {
    return watchlist.some((m) => m.id === movieId);
  };
  return (
    <div className="app"> 
      <h1>🎬 Horror Movie Vault 💀</h1>
      <div className="search-section">
        <input
          type="text"
          placeholder="Search horror movies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && searchMovies()}
        />
        <button onClick={searchMovies}>Search</button>
        <button onClick={getRandomHorror}>🎲 Random Horror</button>
      </div>
      {loading && <p>Loading...</p>}
      {randomMovie && (
        <div
          style={{
            marginBottom: "2rem",
            padding: "2rem",
            background: "#1a1a1a",
            borderRadius: "8px",
          }}
        >
          <h2>🎲 Random Pick:</h2>
          <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
            <img
              src={`https://image.tmdb.org/t/p/w500${randomMovie.poster_path}`}
              style={{ width: "200px", borderRadius: "8px" }}
            />
            <div>
              <h3>{randomMovie.title}</h3>
              <p>⭐ {randomMovie.vote_average}/10</p>
              <p>{randomMovie.overview}</p>
            </div>
          </div>
        </div>
      )}
      {/*movies grid*/}
      <div className="movie-grid">
        {movies.map((movie) => (
          <div key={movie.id} className="movie-card">
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              style={{ width: "100%", borderRadius: "4px" }}
            />
            <h3 style={{ fontSize: "1rem", margin: "0.5rem 0" }}>
              {movie.title}
            </h3>
            <p style={{ fontSize: "0.9rem", color: "#888" }}>
              ⭐ {movie.vote_average}/10
            </p>
            <button
              onClick={() =>
                isInWatchlist(movie.id)
                  ? removeFromWatchlist(movie.id)
                  : addToWatchlist(movie)
              }
              style={{
                padding: "8px",
                width: "100%",
                marginTop: "10px",
                background: isInWatchlist(movie.id) ? "#dc2626" : "#16a34a",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              {isInWatchlist(movie.id) ? "❌ Remove" : "❤️ Add to Watchlist"}
            </button>
          </div>
        ))}
      </div>
      {/* My Watchlist Section */}
      {watchlist.length > 0 && (
         <div className="watchlist-section">
          <h2>💀 My Watchlist ({watchlist.length})</h2>
          <div className="movie-grid">
            {watchlist.map((movie) => (
              <div key={movie.id} className="movie-card watchlist-card">
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={movie.title}
                  style={{ width: "100%", borderRadius: "4px" }}
                />
                <h3 style={{ fontSize: "1rem", margin: "0.5rem 0" }}>
                  {movie.title}
                </h3>
                <p style={{ fontSize: "0.9rem", color: "#888" }}>
                  ⭐ {movie.vote_average}/10
                </p>
                <button
                  onClick={() => removeFromWatchlist(movie.id)}
                  style={{
                    padding: "8px",
                    width: "100%",
                    marginTop: "10px",
                    background: "#dc2626",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                >
                  ❌ Remove
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
