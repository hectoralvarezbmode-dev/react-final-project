import './index.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Nav from './pages/Nav';
import Home from './pages/Home.jsx';
import MovieDetails from './pages/MovieDetails';
import Footer from './pages/Footer.jsx'
import Layout from './pages/Layout.jsx';

function App() {
  return (
    <Router>

    <div className="App">
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path=":imdb" element={<MovieDetails />} />
        </Route>
      </Routes>
    </div>
    </Router>
  );
}

export default App;
