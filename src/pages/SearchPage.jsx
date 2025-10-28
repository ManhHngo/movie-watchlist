import React from 'react';
import { useState } from 'react';
import { useEffect } from 'react';
import MovieCard from '../components/MovieCard';


function SearchPage() {
  //state to hold the user input as they type in search bar
  const [searchInput, setSearchInput] = useState('');

  //state to hold movie that user wants to search to query api
  const [searchQuery, setSearchQuery] = useState('');

  //state movie retrieval from api loading message -> set movies or error meessage
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  //keep track of selected movies added to watchlist to display approp. checkmark
  const [watchlistIds, setWatchlistIds] = useState(new Set());

  /* Modify actual key in env. file DO NOT EVER POST IT*/
  const apiKey = process.env.REACT_APP_OMDB_API_KEY;

  //using useEffect to run load watchlist logic only once when the component mounts.
  useEffect(() => {

    const watchlist = JSON.parse(localStorage.getItem('watchlist')) || [];
    const ids = new Set(watchlist.map(movie => movie.imdbID));

    setWatchlistIds(ids);
  }, []);

  useEffect(() => {

    if (!searchQuery) {
      setMovies([]);
      return;
    }//case searchbar is empty, null, or undefined

    const queryMoviesDetails = async () => {

      //set loading message while movies rendering
      setLoading(true);
      setError(null);

      try {
        //fetch movie data from api to create movie cards to add to list
        const apiUrl = `http://www.omdbapi.com/?s=${searchQuery}&apikey=${apiKey}`;
        const response = await fetch(apiUrl);
        const data = await response.json();

        if (data.Response === "True") {
          const detailedQuery = data.Search.map(movie => {
            const detailURL = `http://www.omdbapi.com/?i=${movie.imdbID}&apikey=${apiKey}`;
            return fetch(detailURL).then(res => res.json());
          });

          const detailedMovies = await Promise.all(detailedQuery);
          setMovies(detailedMovies);
        }
        else {
          setError(data.Error);
          setMovies([]);
        }
      }
      catch (err) {
        setError(err.message);
      }
      setLoading(false);
    };
    queryMoviesDetails();
  }, [searchQuery]);


  const addToWatchlist = (movieToAdd) => {

    if (watchlistIds.has(movieToAdd.imdbID)) {
      console.log("Movie is already in the watchlist.");
    }//case movie already in watchlist don't add
    else {
      const watchlist = JSON.parse(localStorage.getItem('watchlist')) || [];

      watchlist.push(movieToAdd);
      localStorage.setItem('watchlist', JSON.stringify(watchlist));

      setWatchlistIds(prevIDs => new Set(prevIDs).add(movieToAdd.imdbID));
    }//movie unique add to local storage
  };

  const handleSearch = () => {

    setSearchQuery(searchInput);
  };

  const handleInputChange = (event) => {

    setSearchInput(event.target.value);
  };

  return (

    <div>
      <section className="search">
        <input type="text"
          id="searchInput"
          placeholder="Enter movie title..."
          value={searchInput}
          onChange={handleInputChange} />
        <button id="searchBtn" onClick={handleSearch}>Search</button>
      </section>

      <section className='movie-list'>
        {loading && <p>Loading...</p>}
        {error && <p>Error: {error}</p>}
        {!loading && !error && movies.map(movie => {
          const isAdded = watchlistIds.has(movie.imdbID);

          return (
            <MovieCard key={movie.imdbID}
              movie={movie}
              cardType="search"
              onButtonClick={addToWatchlist}
              isAdded={isAdded}
            >
            </MovieCard>
          );
        })}
      </section>
    </div>
  );
}

export default SearchPage;