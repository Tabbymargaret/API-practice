import React from 'react'
import { Link } from "react-router-dom";
import './Navbar.css'; 
function Navbar() {
  return (
      <div>
          <nav>
            <ul className="navbar">
          <li><Link to = "/About">About us</Link></li>
          <li><Link to = "/Contact">Contact us</Link></li>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/search">Search GitHub users</Link></li>
          {/* Add more links as needed */}
            </ul>
          </nav>
    </div>
  )
}

export default Navbar
