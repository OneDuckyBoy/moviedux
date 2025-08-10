import React from "react";
import MovieCard from "./MovieCard";
import "../styles.css";

export default function Watchlist({ movies, watchlist, toggleWatchlist }) {
  return (
    <>
      <div>
        <h1 className="title">Your watchlist</h1>
        <div className="watchlist">
          {watchlist.map((id) => {
            const movie = movies.find((m) => m.id === id);
            return (
              <MovieCard
                key={id}
                movie={movie}
                toggleWatchlist={toggleWatchlist}
                isWatchlisted={true}
              />
            );
          })}
        </div>
      </div>
    </>
  );
}
