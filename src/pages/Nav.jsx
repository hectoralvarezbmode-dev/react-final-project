import React, { useState } from 'react';
import logo from '../assets/fes-logo.png'
import axios, { Axios } from 'axios';

const Nav = ({onMoviesFound, onLoadingChange, onError, onSearch}) => {
  
async function handleSearch(event) {
    event.preventDefault();
    onLoadingChange(true)
    const searchTerm = event.currentTarget.elements.searchInput.value.trim();
    onSearch(searchTerm)
    onError("")
    onMoviesFound([])
    if (!searchTerm) return;

    try {const response = await axios.get(
      `https://www.omdbapi.com/?apikey=77879732&s=${encodeURIComponent(searchTerm) }`
    )
    if (response.data.Response === "True") {
      onMoviesFound(Array.isArray(response.data.Search) ? response.data.Search : []); 
      onLoadingChange(false)
    } else {
      onError("No movies found")
      onMoviesFound([])
    }
  } catch (err) {
    onMoviesFound([])
    onError("Something went wrong. Please try again.")
  } finally {
    onLoadingChange(false)
  }
  }
 
  
  return ( 
    <nav className='nav'>
      <div className="logo">
        <img src={logo} alt="" className="logo__img" /> 
        <div className="logo__title"> 
          <span>Simplified</span> Flix
          </div>
      </div>
      <form action="search" className="search-form" id="search-form" onSubmit={handleSearch}>
        <div className="search-form__group">
          <label htmlFor="searchInput"></label>
          <input type="text" placeholder="Search movies..." name='searchInput' className="search-form__input" id="searchInput" />
          <button className="search-form__button" type='submit' aria-label='Search'>
            <svg className="search-form__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          </button>
        </div>
      </form>
    </nav>
   );
}
 
export default Nav;