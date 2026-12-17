import React, { useEffect, useState } from "react";
import axios from 'axios';

//77879732
const MovieCard = () => {
  const [movies, setMovies] = useState([])


  async function fetchMovies(imdb) {
    const response = await axios.get(`https://www.omdbapi.com/?s=avengers&apikey=77879732`) 
    setMovies(response.data.Search)
  }

  useEffect(() => {
    fetchMovies()
  }, [])

  return (
    movies.map(movie => (<div className="movie-card" key={movie.imdbID}>
      <a href="variable">
        <img src={movie.Poster} alt="" className="movie-card__img" />
        <h2 className="movie-card__title">{movie.Title}</h2>
        <p className="movie-card__year">{movie.Year}</p>
      </a>
    </div>))

  );
};

export default MovieCard;
