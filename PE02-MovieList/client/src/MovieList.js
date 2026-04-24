import React, { useState } from "react";

function MovieList() {
  const movies = [
    { title: "Inception", genre: "Sci-Fi", releaseYear: 2010 },
    { title: "The Dark Knight", genre: "Action", releaseYear: 2008 },
    { title: "Titanic", genre: "Romance", releaseYear: 1997 },
    { title: "Interstellar", genre: "Sci-Fi", releaseYear: 2014 },
    { title: "The Notebook", genre: "Romance", releaseYear: 2004 },
    { title: "Avengers: Endgame", genre: "Action", releaseYear: 2019 }
  ];

  const [selectedGenre, setSelectedGenre] = useState("All Genres");

  const genres = ["All Genres", ...new Set(movies.map((movie) => movie.genre))];

  const filteredMovies =
    selectedGenre === "All Genres"
      ? movies
      : movies.filter((movie) => movie.genre === selectedGenre);

  const handleMovieClick = (title) => {
    alert(`You clicked on ${title}`);
  };

  return (
    <div className="container">
      <h1>Movie List</h1>

      <label>Select Genre: </label>
      <select
        value={selectedGenre}
        onChange={(e) => setSelectedGenre(e.target.value)}
      >
        {genres.map((genre) => (
          <option key={genre} value={genre}>
            {genre}
          </option>
        ))}
      </select>

      <div className="movie-list">
        {filteredMovies.map((movie) => (
          <div
            className="movie-card"
            key={movie.title}
            onClick={() => handleMovieClick(movie.title)}
          >
            <h2>{movie.title}</h2>
            <p>Genre: {movie.genre}</p>
            <p>Release Year: {movie.releaseYear}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MovieList;