import React, { useEffect, useState } from "react";
import axios from "axios";
import { useOutletContext } from "react-router-dom";

//77879732
const MovieCard = ({sort}) => {
  const { searchedMovies, isLoading, error} = useOutletContext();
  const [movies, setMovies] = useState([]);
  const [skeleton, setSkeleton] = useState([]);
  const moviesToDisplay = searchedMovies.length > 0 ? searchedMovies : movies;
  const sortedMovies = [...moviesToDisplay];
  
  //  const skeletonForSearch = searchedMovies.length > 0

  async function fetchMovies() {
    setSkeleton(true);
    const response = await axios.get(
      `https://www.omdbapi.com/?s=avengers&apikey=77879732`,
    );
    setMovies(response.data.Search);
    setSkeleton(false);
  }

  useEffect(() => {
    fetchMovies();
  }, []);
  if (sort === "a-z") {
    sortedMovies.sort((a, b) => a.Title.localeCompare(b.Title));
  } else if (sort === "z-a") {
    sortedMovies.sort((a, b) => b.Title.localeCompare(a.Title));
  } else if (sort === "oldest") {
    sortedMovies.sort((a, b) => parseInt(a.Year, 10) - parseInt(b.Year, 10));
  } else if (sort === "newest") {
    sortedMovies.sort((a, b) => parseInt(b.Year, 10) - parseInt(a.Year, 10));
  }

  function MoviePoster({ movie }) {
    const [hasError, setHasError] = useState(false);
    const hasPoster = movie.Poster && movie.Poster !== "N/A" && !hasError;

    return hasPoster ? (
      <img
        src={movie.Poster}
        alt={`${movie.Title} poster`}
        className="movie-card__img"
        onError={() => setHasError(true)}
      />
    ) : (
      <div className="movie-card__poster-placeholder">
        Movie Poster <br />
        Not Available
      </div>
    );
  }

  return error ? (<div></div>) : (skeleton
    ? new Array(10).fill(0).map((_, index) => (
        <div className="movie-card movie-card--skeleton" key={index}>
          <div className="movie-card__img--skeleton"></div>
          <div className="movie-card__title--skeleton"></div>
          <div className="movie-card__year--skeleton"></div>
        </div>
      ))
    : isLoading
      ? new Array(10).fill(0).map((_, index) => (
          <div className="movie-card movie-card--skeleton" key={index}>
            <div className="movie-card__img--skeleton"></div>
            <div className="movie-card__title--skeleton"></div>
            <div className="movie-card__year--skeleton"></div>
          </div>
        ))
      : 
      sortedMovies.map((movie) => (
          <div className="movie-card" key={movie.imdbID}>
            <a href={`/${movie.imdbID}`}>
              <MoviePoster movie={movie}/>
              <h2 className="movie-card__title">{movie.Title}</h2>
              <p className="movie-card__year">{movie.Year}</p>
            </a>
          </div>
        )))
};

export default MovieCard;
