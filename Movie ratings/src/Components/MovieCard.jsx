import React from 'react';
import Watchlist from './Watchlist';

function MovieCard({  watchlist ,poster_path, name, handleAddwatchlist,movie, handleRemovewatchlist }) {
  const backgroundImage = poster_path
    ? `url(https://image.tmdb.org/t/p/original/${poster_path})`
    : 'none';
   function doesnotcontain(id) {
  return watchlist.some((movie) => movie.id === id);
}

  return (
    <div className="w-full sm:w-1/2 md:w-1/4 p-2 ">
      <div className="h-[360px] rounded-lg shadow-lg bg-center bg-cover relative cursor-pointer"
        style={{ backgroundImage }}>
      
          {!doesnotcontain(movie.id) ?(
            <div onClick={() => handleAddwatchlist(movie)}className=" bg-black/60 bg-opacity-50 cursor-pointer absolute top-2 right-2 text-2xl bg-black">
            &#128525;
            </div>):
            (<div  onClick={() => handleRemovewatchlist(movie)}className=' bg-black/60 bg-opacity-10 pointer cursor-pointer absolute top-2 right-2 text-2xl bg-black"'  
           >&#10006;
            </div>
        
          )}
       <div className="absolute bottom-0 w-full bg-transparent bg-opacity-70 p-4 rounded-b-lg">
          <h2 className="text-white text-center  text-2xl font-semibold tracking-wide bg-black/60 bg-opacity-500">
            {name || 'No title'}
          </h2>
        </div>  
       
      </div>
    </div>
  );
}

export default MovieCard;