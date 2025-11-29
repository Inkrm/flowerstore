import { useState } from 'react';
import '../css/navbar.css';
import '../css/fonts.css'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="left-side">
          <a className='nav-link' href="">
            <div className="link-text">Shop</div>
            <div className="link-text">Shop</div>
          </a>
          <a className='nav-link' href="">
            <div className="link-text">Contact</div>
            <div className="link-text">Contact</div>
          </a>
        </div>
        <div className="right-side">
          <a className='nav-link' href="">
            <div className="link-text">Sign In</div>
            <div className="link-text">Sign In</div>
          </a>
          <a className='nav-link' href="">
            <div className="link-text">Cart</div>
            <div className="link-text">Cart</div>
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;