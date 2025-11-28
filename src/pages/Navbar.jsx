import React from 'react'
import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { WatchListContext } from '../context/WatchListContext'

const Navbar = () => {
  const{Watchlist} = useContext(WatchListContext);
  return (
    <nav className="bg-purple-700 p-4 text-white flex justify-between fixed w-full">
        <Link to = "/"className = "text-xl font-bold"> Movie App</Link>
        <Link to = "/Watchlist"className = "text-xl font-bold top-0 z-10">Watchlist({Watchlist.length})
        </Link>
    </nav>
  )
}

export default Navbar