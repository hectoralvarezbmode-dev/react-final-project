import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const MovieDetails = () => {
  const {imdb} = useParams()
  const [movie, setMovie] = useState([])
  const [skeleton, setSkeleton] = useState()

  

  useEffect(() => {
    async function getMovie() {
    setSkeleton(true)
    const response = await axios.get(`https://www.omdbapi.com/?i=${imdb}&apikey=77879732`)
    setMovie(response.data)
    setSkeleton(false)
  }
    getMovie()
  }, [imdb])
  return ( 

    skeleton ? (<div className="main">

    <div className='movie-details__container'>
      <div className="movie-details__back">
        <a href="/" className="movie-details__back-link" >← Back</a>
      </div>
        <div className='movie-details__content'>
          <div className="movie-details__poster--wrapper">
          <img src={movie.Poster} className='movie-details__poster--skeleton' alt=''/>
          <div className="movie-details__info--skeleton">
            <h1 className="movie-details__title--skeleton">{movie.Title}</h1>
            <div className="movie-details__info-line--skeleton"></div>
            <div className="movie-details__info-line--skeleton"></div>
            <div className="movie-details__info-line--skeleton"></div>
          </div>
        </div>
        <div className="movie-details__text--wrapper">
          <div className="movie-details__detail--skeleton">
            <div className="movie-details__detail-title--skeleton"></div>
            <div className="movie-details__detail-text--skeleton"></div>
          </div>
          <div className="movie-details__detail--skeleton">
            <div className="movie-details__detail-title--skeleton"></div>
            <div className="movie-details__detail-text--skeleton"></div>
          </div>
          <div className="movie-details__detail--skeleton">
            <div className="movie-details__detail-title--skeleton"></div>
            <div className="movie-details__detail-text--skeleton"></div>
          </div>
          <div className="movie-details__detail--skeleton">
            <div className="movie-details__detail-title--skeleton"></div>
            <div className="movie-details__detail-text--skeleton"></div>
          </div>
          <div className="movie-details__detail--skeleton">
            <div className="movie-details__detail-title--skeleton"></div>
            <div className="movie-details__detail-text--skeleton"></div>
          </div>
          <div className="movie-details__detail--skeleton">
            <div className="movie-details__detail-title--skeleton"></div>
            <div className="movie-details__detail-text--skeleton"></div>
          </div>
        </div>
        </div>
    </div>
    </div>) :
    (<div className="main">

    <div className='movie-details__container'>
      <div className="movie-details__back">
        <a href="/" className="movie-details__back-link" >← Back</a>
      </div>
        <div className='movie-details__content'>
          <div className="movie-details__poster--wrapper">
          <img src={movie.Poster} className='movie-details__poster'alt=''/>
          <div className="movie-details__info">
            <h1 className="movie-details__title">{movie.Title}</h1>
            <p className="movie-details__year">
              <strong>Year: </strong>
              {movie.Year}
            </p>
            <p className="movie-details__rating">
              <strong>Rating: </strong>
              {movie?.Ratings?.[0]?.Value ?? "No rating available"}
            </p>
            <p className="movie-details__released">
              <strong>Released: </strong>
              {movie.Released}
            </p>
          </div>
        </div>
        <div className="movie-details__text--wrapper">
          <div className="movie-details__detail">
            <h3>Genre</h3>
            <p>{movie.Genre}</p>
          </div>
          <div className="movie-details__detail">
            <h3>Writer</h3>
            <p>{movie.Writer}</p>
          </div>
          <div className="movie-details__detail">
            <h3>Actors</h3>
            <p>{movie.Actors}</p>
          </div>
          <div className="movie-details__detail">
            <h3>Plot</h3>
            <p>{movie.Plot}</p>
          </div>
          <div className="movie-details__detail">
            <h3>Language</h3>
            <p>{movie.Language}</p>
          </div>
          <div className="movie-details__detail">
            <h3>Awards</h3>
            <p>{movie.Awards}</p>
          </div>
        </div>
        </div>
    </div>
    </div>)
   );
}
 
export default MovieDetails;