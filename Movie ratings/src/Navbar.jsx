import React from 'react'
import Logo from "./assets/logo.png";
import { Link } from 'react-router-dom';
import { FaUserCircle } from 'react-icons/fa';

function Navbar() {
  return (
    <nav className='bg-gray-900 text-white shadow-lg'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex items-center justify-between h-16'>
          <div className='flex items-center'>
            <Link to="/" className='flex-shrink-0'>
              <img className="h-12 w-auto" src={Logo} alt="Logo" />
            </Link>
            <div className='ml-10 flex items-baseline space-x-4'>
            
              <Link 
                to="/movies" 
                className='text-gray-300  hover:bg-black  hover:text-red-600 px-3 py-2 rounded-md text-sm font-medium transition duration-150 ease-in-out'
              >
                Movies
              </Link>
                <Link 
                to="/watchlist" 
                className='text-white  hover:bg-black  hover:text-red-600 px-3 py-2 rounded-md text-sm font-medium transition duration-150 ease-in-out'
              >
                Watchlist
              </Link>
              <Link 
                to="/tvshows" 
                className='text-gray-300  hover:bg-black  hover:text-red-600 px-3 py-2 rounded-md text-sm font-medium transition duration-150 ease-in-out'
              >
                TV Shows
              </Link>
            </div>
          </div>
          <div className='ml-4 flex items-center md:ml-6'>
            <Link to="/signin" className='flex items-center text-gray-300 hover:bg-gray-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium'>
              <FaUserCircle className='mr-2 text-xl' />
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar