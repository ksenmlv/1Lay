import React, { useState } from 'react';
import { GiHamburgerMenu } from 'react-icons/gi';
import '../styles/main.css';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <nav className="nav">
        <div className="logo">1LAY</div>
        <ul className={`nav-menu ${menuOpen ? 'open' : ''}`}>
          <li><a href="#about">О проекте</a></li>
          <li><a href="#features">Преимущества</a></li>
          <li><a href="#use-cases">Применение</a></li>
          <li><a href="#contacts">Контакты</a></li>
        </ul>
        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <GiHamburgerMenu />
        </div>
      </nav>
    </header>
  );
}

export default Header;
