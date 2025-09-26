import React, { useState, useEffect } from 'react'
import axios from 'axios'
import MovieCard from './MovieCard'
import Pageinitial from './Pageinitial';

function Movies({ handleAddwatchlist, watchlist, handleRemovewatchlist }) {
  const [movies, setMovies] = useState([]);
  const [page , setPage] = useState(1);

  const handlerPrev = () => { 
    if(page==1){
      setPage(page)
    }
     else {
      setPage(page-1)
    }
  }
  const handlerNext = () => {
    setPage(page+1)
  }
  useEffect(() => {
    axios.get(`https://api.themoviedb.org/3/movie/popular?api_key=650790338fd2494a63b78592b534e0c7&language=en-US&page=${page}`)
      .then(function (res) {
        setMovies(res.data.results)
      })
      .catch(error => console.error('Error fetching movies:', error));
  },[page])
   
  return (
    <div className="container mx-auto px-4 bg-black">
    <h1 className="text-center text-white text-4xl md:text-5xl font-sans font-bold bg-black       border-2 border-gray-700 rounded-xl shadow-2xl py-6 px-4">
        The Latest Trending Movies
      </h1>
        <div className='flex flex-wrap -mx-2'>
    {movies.map((movie) => (
      <MovieCard 
        key={movie.id}
        poster_path={movie.poster_path}
        name={movie.title}
        movie={movie}
        watchlist={watchlist}
        handleAddwatchlist={handleAddwatchlist}
        handleRemovewatchlist={handleRemovewatchlist}
      />
    ))}
  </div>
      <Pageinitial page={page} handlePrev={handlerPrev} handleNext={handlerNext}/>
    </div>
  )
}

export default Movies
