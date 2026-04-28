import React from 'react'
import'./Navbar.css'
const Navbar = () => {
  return (
    <div className="navbar">
        <h2 className="logo">ShopEasy</h2>
        <ul className="nav-links">
            <li>Home</li>
            <li>Products</li>
            <li>Cart</li>
            <li>Contact</li>
        </ul>
      
    </div>
  );
}

export default Navbar
