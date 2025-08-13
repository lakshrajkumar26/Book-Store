import React from 'react'
import { Link } from 'react-router-dom'
const Navbar = () => {
  return (
    <nav className='flex justify-between items-center px-6 py-4 bg-red'> 
    <h1 className='text-xl font-bold text-black'>My BookStore</h1>
    <ul className='flex gap-6 text-black'></ul>
    <Link to="/">Home</Link>
    <Link to="/register"> register</Link>
    <Link to="/login"> Login</Link>
    <Link to="/about"> About</Link>
    </nav>
  
)
}

export default Navbar