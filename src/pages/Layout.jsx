import React, { useState } from 'react';
import Nav from './Nav';
import Footer from './Footer';
import { Outlet } from 'react-router-dom';


const Layout = () => {
  const [searchedMovies, setSearchedMovies] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [missingImage, setMissingImage] = useState(false)
  const [error, setError] = useState();
  const [search, setSearch] = useState("")

return (
    <div>
      <Nav onMoviesFound={setSearchedMovies} onLoadingChange={setIsLoading} onNoImage={setMissingImage} onError={setError} onSearch={setSearch}/>
      <Outlet context={{ searchedMovies, isLoading, missingImage, error, search }} />
      <Footer />
    </div>
  )

   
}
 
export default Layout;