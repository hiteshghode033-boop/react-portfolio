
import  { useState } from "react";

function MovieSearch() {

  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

  // Search Movie
  const searchMovie = async (e) => {
    e.preventDefault();

    if (!search.trim()) {
      setError("Please enter movie name!");
      setMovies([]);
      return;
    }

    setLoading(true);
    setError("");
    setMovies([]);

    try {
      const response = await fetch(
        `https://www.omdbapi.com/?s=${encodeURIComponent(search)}&apikey=${API_KEY}`
      );

      const data = await response.json();

      if (data.Response === "True") {
        setMovies(data.Search);
      } else {
        setError(data.Error || "Movie not found!");
      }

    } catch (error) {
  console.log(error);
  setError("Something went wrong. Please try again!");
}

    setLoading(false);
  };

  return (
    <div style={styles.container}>

      <h1 style={styles.heading}>🎬 Movie Search App</h1>

      <form onSubmit={searchMovie} style={styles.form}>

        <input
          type="text"
          placeholder="Enter Movie Name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.input}
        />

        <button type="submit" style={styles.button}>
          Search Movie
        </button>

      </form>

      {loading && <h3 style={styles.message}>Loading Movies...</h3>}

      {error && <h3 style={styles.error}>{error}</h3>}

      <h2 style={styles.subheading}>Movie Details</h2>

      <div style={styles.movieContainer}>

        {movies.map((movie) => (

          <div key={movie.imdbID} style={styles.card}>

            <img
              src={
                movie.Poster !== "N/A"
                  ? movie.Poster
                  : "https://placehold.co/200x280?text=No+Poster"
              }
              alt={movie.Title}
              style={styles.poster}
            />

            <h3>{movie.Title}</h3>

            <p><b>Year:</b> {movie.Year}</p>

            <p><b>Type:</b> {movie.Type}</p>

            <p><b>IMDB ID:</b> {movie.imdbID}</p>

          </div>

        ))}

      </div>

    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#101820",
    color: "white",
    padding: "30px",
    textAlign: "center"
  },

  heading: {
    color: "#00d4ff",
    fontSize: "35px"
  },

  form: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    margin: "30px auto",
    flexWrap: "wrap"
  },

  input: {
    padding: "12px",
    width: "280px",
    borderRadius: "8px",
    border: "none",
    fontSize: "16px"
  },

  button: {
    padding: "12px 20px",
    backgroundColor: "#00d4ff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold"
  },

  subheading: {
    color: "#00d4ff",
    marginTop: "30px"
  },

  movieContainer: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "25px"
  },

  card: {
    width: "220px",
    backgroundColor: "#1c2b36",
    padding: "15px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.4)"
  },

  poster: {
    width: "180px",
    height: "250px",
    objectFit: "cover",
    borderRadius: "8px"
  },

  message: {
    color: "yellow"
  },

  error: {
    color: "#ff6b6b"
  }
};

export default MovieSearch;
