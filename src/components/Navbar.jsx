import React from 'react'
import { Link } from "react-router-dom";

function Navbar() {
  return (
      <div>
          <nav>
            <ul style={{ display: 'flex',flexDirection: "column", listStyleType: 'none',hover:"cursor", padding: 0 }}>
          <li><Link to = "/About">About us</Link></li>
          <li><Link to = "/Contact">Contact us</Link></li>
          <li><Link to = "/">Home</Link></li>
          {/* Add more links as needed */}
            </ul>
          </nav>
    </div>
  )
}

export default Navbar
