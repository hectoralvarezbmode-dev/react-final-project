import logo from './logo.svg';
import './index.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Router>

    <div className="App">
      <Nav>

      <Routes>
        <Route path="/"> </Route>  
        <Route path=":imdb"> </Route>  
      </Routes>  
      </Nav>
    </div>
    </Router>
  );
}

export default App;
