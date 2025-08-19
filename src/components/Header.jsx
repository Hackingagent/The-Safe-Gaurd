import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaBars, FaTimes, FaSearch } from 'react-icons/fa';
import logo from '../assets/logo.jpeg';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Searching for:', searchQuery);
  };

  return (
    <header className="header fade-in">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <Link to="/" className="pulse">
              <img src={logo} />
            </Link>
          </div>
          
          <button className="menu-toggle" onClick={toggleMenu}>
            <FaBars />
          </button>
          
          <nav className={`header-nav ${isMenuOpen ? 'active' : ''}`}>
            <ul>
              <li><Link to="/" onClick={toggleMenu}>Home</Link></li>
              <li><Link to="/about" onClick={toggleMenu}>About</Link></li>
              <li><Link to="/blog" onClick={toggleMenu}>Blog</Link></li>
              <li><Link to="/contact" onClick={toggleMenu}>Contact</Link></li>
            </ul>
            
            <form onSubmit={handleSearch} className="search-form">
              <input
                type="text"
                placeholder="Search news..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit"><FaSearch /></button>
            </form>
            
            <button className="close-menu" onClick={toggleMenu}>
              <FaTimes />
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;