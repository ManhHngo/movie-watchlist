import React from 'react';
import { useState } from 'react';
import { useEffect } from 'react';
import MovieCard from '../components/MovieCard';


function WatchListPage() {
  //state manage what is in watchlist
  const [watchlist, setWatchlist] = useState([]);

  //using useEffect to run that logic only once when the component mounts.
  useEffect(() => {
    const storedWatchlist = JSON.parse(localStorage.getItem('watchlist')) || [];
    setWatchlist(storedWatchlist);
  }, []);

  //clicking - button remove from list and update local storage
  const removeFromWatchlist = (movieToRemove) => {
    const updatedWatchlist = watchlist.filter(movie => movie.imdbID !== movieToRemove.imdbID);
    setWatchlist(updatedWatchlist);
    localStorage.setItem('watchlist', JSON.stringify(updatedWatchlist));
  }

  return (
    <div>
      <h2>My Watchlist</h2>
      {watchlist.length > 0 ? (
        <div className="movie-list">
          {watchlist.map(movie => (
            <MovieCard key={movie.imdbID}
              movie={movie}
              cardType="watchlist"
              onButtonClick={removeFromWatchlist}>
            </MovieCard>
          ))}
        </div>
      ) : (
        <p>Your watchlist is empty.</p>
      )}
    </div>
  );
}

export default WatchListPage;