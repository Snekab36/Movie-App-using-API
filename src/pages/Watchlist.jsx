import React, { useContext, useState } from 'react'
import GenreFilter from '../components/GenreFilter';
import { WatchListContext } from '../context/WatchListContext';
import Moviecard from '../components/Moviecard';

const Watchlist = () => {
  const { Watchlist, genreList } = useContext(WatchListContext)
  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("");

  const filteredMovies = Watchlist
    .filter((movie) =>
      movie.title.toLowerCase().includes(search.toLowerCase()) ||
      movie.overview.toLowerCase().includes(search.toLowerCase())
    )
    .filter((movie) => {
      return !selectedGenre || movie.genre_ids.includes(Number(selectedGenre));
    });

  return (
    <div className="p-4 t-16">
      <input
        type="text"
        placeholder="Search Movies..."
        className="p-2 w-3/4 md:w-1/2 border rounded border-purple-700 bg-purple-900 bg-opacity-60 backdrop-blur-md text-white fixed top-16 left-1/3 -translate-x-1/2 z-10"
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="mt-20 flex justify-center">
        <GenreFilter genreList={genreList} setSelectedGenre={setSelectedGenre} />
      </div>

      <div className="grid grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-10">
        {filteredMovies.length > 0 ? (
          filteredMovies.map((movie) => (
            <Moviecard key={movie.id} movie={movie} />
          ))
        ) : (
          <p className="text-white">No Movies Found</p>
        )}
      </div>
    </div>
  );
}

export default Watchlist;
