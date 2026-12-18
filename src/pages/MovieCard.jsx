import React, { useEffect, useState } from "react";
import axios from "axios";
import { useOutletContext } from "react-router-dom";
import blur from "../assets/bg-movie-blur.png";

//77879732
const MovieCard = () => {
  const { searchedMovies, isLoading } = useOutletContext();
  const [movies, setMovies] = useState([]);
  const [skeleton, setSkeleton] = useState([]);
  const moviesToDisplay = searchedMovies.length > 0 ? searchedMovies : movies;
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

  return skeleton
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
      : moviesToDisplay.map((movie) => (
          <div className="movie-card" key={movie.imdbID}>
            <a href={`/${movie.imdbID}`}>
              <MoviePoster movie={movie}/>
              <h2 className="movie-card__title">{movie.Title}</h2>
              <p className="movie-card__year">{movie.Year}</p>
            </a>
          </div>
        ));
};

export default MovieCard;
