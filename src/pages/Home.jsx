import React from 'react';
import MovieCard from './MovieCard';



const Home = () => {
  return ( 
    <div className='main'>
      <div className="controls">
        <p id="resultsInfo" className="resultsInfo">Showing: Avengers</p>
        <div className="sort__container">
          <label htmlFor="sortSelect">Sort:</label>
          <select id="sortSelect">
            <option value="default">Default</option>
            <option value="a-z">A-Z</option>
            <option value="z-a">Z-A</option>
            <option value="newest">Newest</option>
            <option value="ldest">Oldest</option>
          </select>
        </div>
      </div>
      <div className="movies-grid">

      <MovieCard />
      </div>
    </div>
   );
}
 
export default Home;
