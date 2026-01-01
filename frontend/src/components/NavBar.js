import React from 'react'
import { Link } from 'react-router-dom';
import '../styles/styles.css';
function NavBar() {
  return (
    <header>
      <div class="header-container">
        <div class="logo">
          <h1>SimpleWheels</h1>
        </div>
        <nav>
          <Link to="/Home" > Home </Link>
          <Link to="/inventory" > Inventory </Link>
          <Link to="/ContactUs"> Contact Us</Link>
          <Link to="/signup">Sign Up</Link>
        </nav>
      </div>
    </header>
  )
}

export default NavBar
