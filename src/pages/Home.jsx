import React, { useEffect, useState } from 'react';
import Moviecard from '../components/Moviecard';

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  useEffect(() => {
    let url = "";

    // If user types in search box → search API
    if (search.length > 0) {
      url = `https://api.themoviedb.org/3/search/movie?query=${search}&api_key=9eaca748007e1684565c605a5582c903&page=${page}`;
    } 
    // Else show popular movies
    else {
      url = `https://api.themoviedb.org/3/movie/popular?api_key=9eaca748007e1684565c605a5582c903&page=${page}`;
    }

    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        setMovies(data.results || []);
      })
      .catch((err) => console.log(err));

  }, [page, search]);   // correct dependency array

  return (
    <div className="p-4 t-16">
      <input
        type="text"
        placeholder="Search Movies..."
        className="p-2 w-3/4 md:w-1/2 border rounded border-purple-700 bg-purple-900 bg-opacity-60 backdrop-blur-md text-white fixed top-16 left-1/3-translate-x-1/2 z-10"
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);   // reset page when searching
        }}
      />

      <div className="grid grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-16">
        {movies.length > 0 ? (
          movies.map((movie) => <Moviecard key={movie.id} movie={movie} />)
        ) : (
          <p className="text-white">No Movies Found</p>
        )}
      </div>

      <div className="Pagination-container flex justify-between mt-5">
        <button
          disabled={page === 1}
          className="p-2 bg-purple-700 text-white rounded"
          onClick={() => setPage((prev) => prev - 1)}
        >
          PREV
        </button>

        <button
          className="p-2 bg-purple-700 text-white rounded"
          onClick={() => setPage((prev) => prev + 1)}
        >
          NEXT
        </button>
      </div>
    </div>
  );
};

export default Home;
