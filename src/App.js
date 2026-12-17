import './index.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Nav from './pages/Nav';
import Home from './pages/Home.jsx';
import MovieDetails from './pages/MovieDetails';
import Footer from './pages/Footer.jsx'

function App() {
  return (
    <Router>

    <div className="App">
      <Nav/>

      <Routes>
        <Route path="/" element={<Home/>}></Route>  
        <Route path=":imdb" element={<MovieDetails />}> </Route>  
      </Routes>  
      
      <Footer />
    </div>
    </Router>
  );
}

export default App;
