import React, { useState } from 'react';
import MovieCard from './MovieCard';
import { Outlet, useOutletContext } from 'react-router-dom';



const Home = () => {
  const {error, search} = useOutletContext()
  const [sort, setSort] = useState('default')
const searchTerm = search.trim() || "Avengers";
const resultsInfo = `Showing: ${searchTerm}`;

 function handleSort(event){
    setSort(event.target.value)
  }

  return ( 
    <div className='main'>
      <div className="controls">
        <p id="resultsInfo" className="resultsInfo">{error ? "No Movies Found." : resultsInfo }</p>
        <div className="sort__container">
          <label htmlFor="sortSelect">Sort:</label>
          <select id="sortSelect" value={sort} onChange={handleSort}>
            <option value="default">Default</option>
            <option value="a-z">A-Z</option>
            <option value="z-a">Z-A</option>
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
          </select>
        </div>
      </div>
      <div className="movies-grid">

      <MovieCard sort={sort}/>
      <Outlet context={{sort}} /> 

      </div>
    </div>
   );
}
 
export default Home;
