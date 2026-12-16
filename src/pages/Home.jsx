import React from 'react';
import Layout from './Layout';


const Home = () => {
  return ( 
    <div>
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
      <Layout></Layout>
    </div>
   );
}
 
export default Home;
