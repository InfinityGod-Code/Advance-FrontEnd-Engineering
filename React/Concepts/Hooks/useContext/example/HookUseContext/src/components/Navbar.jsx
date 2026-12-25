import { useState } from 'react';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <nav className="navbar">
        <a href="/" className="logo">
          MyBrand
        </a>

        {/* Mobile Hamburger Button */}
        <button 
          className="menu-toggle" 
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          ☰
        </button>

        {/* Navigation Links */}
        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <li><a href="/">Simple</a></li>
          <li><a href="/c1">Object with useContext</a></li>
          <li><a href="/c2">Multiple Contexts</a></li>
          <li><a href="/c3" >Context as Component</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
