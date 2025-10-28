import React from 'react';

function MovieCard({ movie, cardType, onButtonClick, isAdded }) {
    return (
        <div className='movie-card'>
            <img src={movie.Poster} alt={`${movie.Title} Poster`} />

            <div className='movie-info'>
                <h3>{movie.Title}</h3>
                <p>Year: {movie.Year}</p>
                {cardType === 'search' && (
                    isAdded ? (
                        <>
                            <button className="add-btn" disabled>✓</button>
                            <label>Added!</label>
                        </>
                    ) : (
                        <>
                            <button className="add-btn"
                                onClick={() => onButtonClick(movie)}
                            >+</button>
                            <label>Add to watchlist</label>
                        </>
                    )//if movie has already been added rerender with checkmark
                )}

                {cardType === 'watchlist' && (
                    <>
                        <button className="remove-btn"
                            onClick={() => onButtonClick(movie)}
                        >+</button>
                        <label>Remove movie</label>
                    </>
                )}
            </div>
        </div>
    );
}

export default MovieCard;