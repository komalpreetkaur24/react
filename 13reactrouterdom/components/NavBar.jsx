import React from 'react'
import { Link } from 'react-router-dom'
const NavBar = () => {
    return (
        <div className='nav'>
            <h3>Sheryians</h3>
            <Link to="/">Home</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/about">About</Link>
        </div>
    )
}

export default NavBar