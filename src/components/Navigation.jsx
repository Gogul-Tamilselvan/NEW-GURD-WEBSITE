import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => {
    setIsMenuOpen(false);
    setOpenDropdown(null);
  };

  const toggleDropdown = (name) => {
    if (openDropdown === name) setOpenDropdown(null);
    else setOpenDropdown(name);
  };

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <button className="mobile-menu-toggle" onClick={toggleMenu}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        <ul className={`nav-list ${isMenuOpen ? 'show-menu' : ''}`}>
          <li><NavLink to="/" onClick={closeMenu}>Home</NavLink></li>
          
          <li className={`dropdown ${openDropdown === 'gurdwara' ? 'dropdown-open' : ''}`}>
            <span onClick={() => toggleDropdown('gurdwara')}>
              The Gurdwara <ChevronDown size={14} />
            </span>
            <ul className="dropdown-menu">
              <li><NavLink to="/the-gurdwara" onClick={closeMenu}>About Us</NavLink></li>
              <li><NavLink to="/mission-vision" onClick={closeMenu}>Mission & Vision</NavLink></li>
              <li><NavLink to="/langar-heritage" onClick={closeMenu}>Langar & Heritage</NavLink></li>
              <li><NavLink to="/visitor-guide" onClick={closeMenu}>Visitor Guide</NavLink></li>
            </ul>
          </li>

          <li><NavLink to="/sikhism" onClick={closeMenu}>Sikhism</NavLink></li>
          
          <li className={`dropdown ${openDropdown === 'services' ? 'dropdown-open' : ''}`}>
            <span onClick={() => toggleDropdown('services')}>
              Services <ChevronDown size={14} />
            </span>
            <ul className="dropdown-menu">
              <li><NavLink to="/services" onClick={closeMenu}>Daily Services</NavLink></li>
              <li><NavLink to="/gurpurb-calendar" onClick={closeMenu}>Gurpurb Calendar</NavLink></li>
              <li><NavLink to="/faq" onClick={closeMenu}>FAQ</NavLink></li>
            </ul>
          </li>

          <li><NavLink to="/education" onClick={closeMenu}>Education</NavLink></li>
          <li><NavLink to="/donations" onClick={closeMenu}>Donations</NavLink></li>
          <li><NavLink to="/contact-us" onClick={closeMenu}>Contact Us</NavLink></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;
