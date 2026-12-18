import React, { useState } from 'react';
import Nav from './Nav';
import { Route, Routes } from 'react-router-dom';
import Home from './Home';
import MovieDetails from './MovieDetails';
import Footer from './Footer';
import { Outlet } from 'react-router-dom';


const Layout = () => {
  const [searchedMovies, setSearchedMovies] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [missingImage, setMissingImage] = useState(false)
  const [error, setError] = useState();
  const [search, setSearch] = useState("")
//   return ( 
//     <div>

// <Nav onMoviesFound={setSearchedMovies}/>
// <Outlet context={{searchedMovies}} />

//       <Routes>
//         <Route path="/" element={<Home/>}></Route>  
//         <Route path=":imdb" element={<MovieDetails />}> </Route>  
//       </Routes>  
      
//       <Footer />
//     </div>
// );
return (
    <div>
      <Nav onMoviesFound={setSearchedMovies} onLoadingChange={setIsLoading} onNoImage={setMissingImage} onError={setError} onSearch={setSearch}/>
      <Outlet context={{ searchedMovies, isLoading, missingImage, error, search }} />
      <Footer />
    </div>
  )

   
}
 
export default Layout;