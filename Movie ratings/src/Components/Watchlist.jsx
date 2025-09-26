import React, { useEffect, useState } from 'react'
import genreids from '../utility/generid'

function Watchlist({ watchlist, handleRemovewatchlist, handleSortAscending, handleSortDescending }) {
  const [search, setSearch] = useState('')
  const [genreList, setGenreList] = useState(['All Genre'])
  const [currGenre, setCurrGenre] = useState("All Genre")
   
  let handleFilter = (genre) => {
    setCurrGenre(genre)
  }

  useEffect(() => {
    let temp = watchlist.map((movie) => genreids[movie.genre_ids[0]])
    setGenreList(['All Genre', ...new Set(temp)])
  }, [watchlist])

  let handleSearch = (e) => {
    setSearch(e.target.value)
  }

  return (
    <div className="bg-gray-100 min-h-screen p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-6">
        <div className="flex flex-col items-center justify-center mb-8">
          <h1 className="text-4xl font-bold text-black mb-4">Watchlist</h1>
          <div className="flex flex-wrap justify-center gap-2 mb-4">
            {genreList.map((genre) => (
              <button
                key={genre}
                onClick={() => handleFilter(genre)}
                className={`px-4 py-2 rounded ${
                  currGenre === genre
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                {genre}
              </button>
            ))}
          </div>
          <div className="relative">
            <input
              onChange={handleSearch}
              value={search}
              className="w-[20rem] h-[3rem] border-2 border-black bg-white rounded-full px-4 py-2 pr-10 focus:outline-none shadow-md"
              type="text"
              placeholder="Search Movies"
            />
            <svg
              className="h-6 w-6 text-gray-400 absolute right-3 top-1/2 transform -translate-y-1/2"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </div>
        
        <div className="border border-gray-200 rounded-lg overflow-hidden shadow-lg">
          <table className="w-full">
            <thead className="bg-amber-300">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-red-500 text-5xl uppercase tracking-wider">
                  Title
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-indigo-700 uppercase tracking-wider">
                  Release Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-indigo-700 uppercase tracking-wider">
                  Rating
                  <button onClick={handleSortAscending} className="ml-2">&#9650;</button>
                  <button onClick={handleSortDescending} className="ml-1">&#9660;</button>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-indigo-700 uppercase tracking-wider">
                  Genre
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-indigo-700 uppercase tracking-wider">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {watchlist
                .filter((movie) => {
                  let movie_name = movie.title || movie.name || "";
                  return movie_name.toLowerCase().includes(search.toLowerCase());
                })
                .filter((movie) => {
                  if (currGenre === "All Genre") return true;
                  return genreids[movie.genre_ids[0]] === currGenre;
                })
                .map((movie, index) => (
                  <tr key={movie.id} className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-4">
                        <img
                          className="h-24 w-16 object-cover rounded shadow"
                          src={`https://image.tmdb.org/t/p/w200/${movie.poster_path}`}
                          alt={movie.title}
                        />
                        <div className="text-xl font-medium text-gray-900">{movie.title}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-700">{movie.release_date || "N/A"} </td>
                    <td className="px-6 py-4 text-gray-700">{movie.vote_average || "N/A"}</td>
                    <td className="px-6 py-4 text-gray-700">{genreids[movie.genre_ids[0]]}</td>
                    <td className="px-6 py-4 text-gray-700">
                      <button onClick={() => handleRemovewatchlist(movie)}
                        className="text-red-600 cursor pointer hover:text-red-900">
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Watchlist