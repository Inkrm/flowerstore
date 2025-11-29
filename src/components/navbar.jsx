import { useState } from 'react';
import '../css/navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav className="navbar">
      <div className="nav-content-grid">
        {/* Left Side */}
        <div className="nav-link-left">
          {/* Burger Menu Button */}
          <button 
            className="menu-button-desktop"
            onClick={toggleMenu}
            aria-label="menu"
            aria-expanded={menuOpen}
          >
            <div className="burger-icon">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </button>

          {/* Desktop Links */}
          <div className="nav-link-wrap">
            <div className="link-block-wrap border-r">
              <a href="/all-categories-products" className="links">
                <div className="link-text">Shop</div>
                <div className="link-text">Shop</div>
              </a>
            </div>
            <div className="link-block-wrap">
              <a href="#contacts-SECTION" className="links">
                <div className="link-text">Contact</div>
                <div className="link-text">Contact</div>
              </a>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="nav-link-right">
          {/* Cart Button */}
          <button className="cart-button-desktop">
            <img 
              src="https://cdn.prod.website-files.com/6400d82951450021c2d1eb7b/649c824defd18fb4cfaba780_svg.svg" 
              alt="Cart"
              className="icon24"
            />
          </button>

          {/* Desktop Right Links */}
          <div className="nav-link-wrap">
            <div className="link-block-wrap">
              <a href="#" className="links">
                <div className="link-text">Sign in</div>
                <div className="link-text">Sign in</div>
              </a>
            </div>
            <div className="link-block-wrap border-l">
              <a href="#" className="links">
                <div className="link-text">Cart</div>
                <div className="link-text">Cart</div>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <>
          <div className="nav-overlay" onClick={toggleMenu}></div>
          <div className="mobile-menu">
            <a href="#" className="nav-link-mobile">Sign in</a>
            <a href="/all-categories-products" className="nav-link-mobile">Shop</a>
            <a href="/subscriptions" className="nav-link-mobile">Service</a>
            <a href="#contacts-SECTION" className="nav-link-mobile">Contact</a>
            <a href="/about-us" className="nav-link-mobile">About us</a>
            
            <div className="mobile-menu-footer">
              <a href="#" className="caption">Shipping & returns</a>
              <a href="#" className="caption">Terms & conditions</a>
              <a href="#" className="caption">Privacy policy</a>
              
              <div className="social-icons">
                <img src="https://cdn.prod.website-files.com/6400d82951450021c2d1eb7b/6433f820e186e144ecf86c56_Instagram.svg" alt="Instagram" className="icon24" />
                <img src="https://cdn.prod.website-files.com/6400d82951450021c2d1eb7b/6433f820e186e1d70bf86c58_Pinterest.svg" alt="Pinterest" className="icon24" />
                <img src="https://cdn.prod.website-files.com/6400d82951450021c2d1eb7b/6433f820e186e16d07f86c59_Facebook.svg" alt="Facebook" className="icon24" />
                <img src="https://cdn.prod.website-files.com/6400d82951450021c2d1eb7b/6433f820e186e1cb4ef86c57_Twitter.svg" alt="Twitter" className="icon24" />
                <img src="https://cdn.prod.website-files.com/6400d82951450021c2d1eb7b/6433f820e186e17d93f86c5a_Telegram.svg" alt="Telegram" className="icon24" />
              </div>
            </div>
          </div>
        </>
      )}
    </nav>
  );
}

export default Navbar;