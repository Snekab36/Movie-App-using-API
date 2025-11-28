import { createContext, useEffect, useState } from "react";

export const WatchListContext = createContext();

export const WatchListProvider = ({ children }) => {
  const [Watchlist, setWatchlist] = useState([]);
  const [genreList, setGenreList] = useState([]);

  useEffect(() => {
    let url = `https://api.themoviedb.org/3/genre/movie/list?api_key=9eaca748007e1684565c605a5582c903`;

    fetch(url)
      .then((response) => response.json())
      .then((data) => setGenreList(data.genres || []));
  }, []);

  const toggleWatchlist = (movie) => {
    const index = Watchlist.findIndex((m) => m.id === movie.id);

    if (index === -1) {
      setWatchlist([...Watchlist, movie]);
    } else {
      setWatchlist([
        ...Watchlist.slice(0, index),
        ...Watchlist.slice(index + 1),
      ]);
    }
  };

  return (
    <WatchListContext.Provider value={{ Watchlist, toggleWatchlist, genreList }}>
      {children}
    </WatchListContext.Provider>
  );
};
