import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import SearchPage from './pages/SearchPage';
import WatchlistPage from './pages/WatchlistPage';
import './App.css';
import './index.css';

function App() {
  return (
    <BrowserRouter>
    <header>
    <nav>
      <h1>Movie Watchlist</h1>
        <ul>
          <li>
            <Link to="/search">Search</Link>
          </li>
          <li>
            <Link to="/watchlist">Watchlist</Link>
          </li>
        </ul>
      </nav>
  </header>


    <Routes>
      <Route path ="/search" element={<SearchPage/>}/>
      <Route path ="/watchlist" element={<WatchlistPage/>}/>
    </Routes>
    </BrowserRouter>
  );

}

export default App
