import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Navbar'
import Movies from './Components/Movies'
import Watchlist from './Components/Watchlist'
import { BrowserRouter, Route, Routes} from "react-router-dom"
import Banner from './Components/Banner'

function App() {
  let [watchlist, setWatchlist] = useState([]);

  let handleAddwatchlist = (movie) => {
    // Check if the movie is already in the watchlist
    if (!watchlist.some(m => m.id === movie.id)) {
      let newwatchlist = [...watchlist, movie];
      localStorage.setItem('movieApp', JSON.stringify(newwatchlist))
      setWatchlist(newwatchlist);
      console.log("added", movie);
    } else {
      console.log("Movie already in watchlist", movie);
    }
  };

  let handleRemovewatchlist = (movie) => {
    let filteredwatchlist = watchlist.filter((m) => m.id !== movie.id);
    setWatchlist(filteredwatchlist);
    localStorage.setItem('movieApp', JSON.stringify(filteredwatchlist));
    console.log("removed", movie);
  };

  let handleSortAscending = () => {
    let sortedWatchlist = [...watchlist].sort((a, b) => a.vote_average - b.vote_average);
    setWatchlist(sortedWatchlist);
  };

  let handleSortDescending = () => {
    let sortedWatchlist = [...watchlist].sort((a, b) => b.vote_average - a.vote_average);
    setWatchlist(sortedWatchlist);
  };

  useEffect(() => {
    let moviefromLocalStorage = localStorage.getItem('movieApp')
    if (moviefromLocalStorage) {
      setWatchlist(JSON.parse(moviefromLocalStorage))
    }
  }, [])

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route
          path="/movies"
          element={
            <>
              <Banner />
              <Movies
                handleAddwatchlist={handleAddwatchlist}
                watchlist={watchlist}
                handleRemovewatchlist={handleRemovewatchlist}
              />
            </>
          }
        />
        <Route
          path="/watchlist"
          element={
            <Watchlist
              watchlist={watchlist}
              handleRemovewatchlist={handleRemovewatchlist}
              handleSortAscending={handleSortAscending}
              handleSortDescending={handleSortDescending}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App